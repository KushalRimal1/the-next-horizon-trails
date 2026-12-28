// Temporary public preview. Local .env and the existing server remain unchanged.
import 'dotenv/config'
import { spawn } from 'node:child_process'
import { mkdirSync, readFileSync, writeFileSync, openSync, closeSync } from 'node:fs'
import { createServer } from 'node:net'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const script = fileURLToPath(import.meta.url)
const directory = path.resolve('.public-preview')
const stateFile = path.join(directory, 'state.json')
mkdirSync(directory, { recursive: true })
const pause = (ms) => new Promise((resolve) => setTimeout(resolve, ms))
const readState = () => { try { return JSON.parse(readFileSync(stateFile, 'utf8')) } catch { return null } }
const alive = (pid) => { try { process.kill(pid, 0); return true } catch { return false } }
const save = (state) => writeFileSync(stateFile, JSON.stringify(state, null, 2) + '\n')

if (process.argv.includes('--stop')) {
  const state = readState()
  if (state?.pid && alive(state.pid)) {
    for (const pid of [state.serverPid, state.tunnelPid, state.pid]) {
      try { if (pid) process.kill(pid) } catch {}
    }
  }
  save({ status: 'stopped' })
  console.log('Public preview stopped. The local server was not changed.')
} else if (!process.argv.includes('--serve')) {
  const existing = readState()
  if (existing?.status === 'ready' && alive(existing.pid)) {
    console.log(`Public website: ${existing.url}\nAdmin sign-in: ${existing.url}/admin`)
  } else {
    const binary = process.env.CLOUDFLARED_BIN
    if (!binary) throw new Error('Install Cloudflare cloudflared and set CLOUDFLARED_BIN to its executable path.')
    save({ status: 'starting' })
    const log = openSync(path.join(directory, 'preview.log'), 'a')
    const worker = spawn(process.execPath, [script, '--serve'], {
      detached: true, windowsHide: true, env: process.env, stdio: ['ignore', log, log],
    })
    worker.unref()
    closeSync(log)
    let ready = false
    for (let i = 0; i < 240; i++) {
      const state = readState()
      if (state?.status === 'failed') throw new Error(state.error)
      if (state?.status === 'ready') {
        console.log(`Public website: ${state.url}\nAdmin sign-in: ${state.url}/admin\nTemporary preview: keep this computer online. Stop with npm run share:stop.`)
        ready = true
        break
      }
      await pause(1000)
    }
    if (!ready) throw new Error('Preview is still starting; inspect .public-preview/preview.log or run npm run share again.')
  }
} else {
  let tunnel
  let server
  let state = { pid: process.pid, status: 'starting' }
  const stop = () => { server?.kill(); tunnel?.kill() }
  process.on('SIGTERM', () => { stop(); process.exit(0) })
  process.on('SIGINT', () => { stop(); process.exit(0) })
  try {
    await new Promise((resolve, reject) => {
      const probe = createServer()
      probe.once('error', reject)
      probe.listen(3001, '127.0.0.1', () => probe.close(resolve))
    })
    tunnel = spawn(process.env.CLOUDFLARED_BIN, ['tunnel', '--url', 'http://127.0.0.1:3001', '--no-autoupdate', '--protocol', 'http2'], { windowsHide: true, stdio: ['ignore', 'pipe', 'pipe'] })
    state.tunnelPid = tunnel.pid
    save(state)
    const url = await new Promise((resolve, reject) => {
      const timer = setTimeout(() => reject(new Error('Cloudflare did not provide a public URL within 90 seconds.')), 90_000)
      let output = ''
      const receive = (chunk) => {
        const text = chunk.toString()
        process.stdout.write(text)
        output = (output + text).slice(-16000)
        const match = output.match(/https:\/\/[a-z0-9-]+\.trycloudflare\.com/)
        if (match) { clearTimeout(timer); resolve(match[0]) }
      }
      tunnel.stdout.on('data', receive)
      tunnel.stderr.on('data', receive)
      tunnel.once('error', (error) => { clearTimeout(timer); reject(error) })
      tunnel.once('exit', (code) => { clearTimeout(timer); reject(new Error(`Cloudflare exited with code ${code}.`)) })
    })
    state = { ...state, url, status: 'building' }
    save(state)
    const env = { ...process.env, TNH_PUBLIC_PREVIEW: '1', NEXT_PUBLIC_SERVER_URL: url, NODE_OPTIONS: '--no-deprecation --max-old-space-size=8000' }
    const build = spawn(process.execPath, ['node_modules/next/dist/bin/next', 'build'], { env, stdio: 'inherit', windowsHide: true })
    const code = await new Promise((resolve, reject) => { build.once('error', reject); build.once('exit', resolve) })
    if (code !== 0) throw new Error('Public preview build failed. See .public-preview/preview.log.')
    server = spawn(process.execPath, ['node_modules/next/dist/bin/next', 'start', '-p', '3001', '-H', '127.0.0.1'], { env, stdio: 'inherit', windowsHide: true })
    state.serverPid = server.pid
    server.once('error', (error) => { save({ ...state, status: 'failed', error: error.message }); stop() })
    let reachable = false
    for (let i = 0; i < 60; i++) {
      try {
        const response = await fetch(url, { signal: AbortSignal.timeout(8000) })
        if (response.ok && (await response.text()).includes('The Next Horizon')) { reachable = true; break }
      } catch {}
      await pause(1000)
    }
    if (!reachable) throw new Error('The public preview did not become reachable. See .public-preview/preview.log.')
    state = { ...state, status: 'ready', startedAt: new Date().toISOString() }
    save(state)
    console.log(`Public preview ready at ${url}`)
    server.once('exit', () => { save({ ...state, status: 'stopped' }); tunnel.kill() })
    tunnel.once('exit', () => { save({ ...state, status: 'stopped' }); server.kill() })
  } catch (error) {
    save({ ...state, status: 'failed', error: error.message })
    console.error(error)
    stop()
    process.exitCode = 1
  }
}
