const fs = require('fs')
const path = require('path')
const css = fs.readFileSync('src/app/(frontend)/styles.css', 'utf8')
const files = []
function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, entry.name)
    if (entry.isDirectory()) walk(p)
    else if (p.endsWith('.tsx')) files.push(p)
  }
}
walk('src')
const classes = new Set()
for (const file of files) {
  const source = fs.readFileSync(file, 'utf8')
  const patterns = [
    /className="([^"]+)"/g,
    /className='([^']+)'/g,
    /className=\{`([^`]+)`\}/g,
  ]
  for (const pattern of patterns) {
    for (const match of source.matchAll(pattern)) {
      for (const word of match[1].split(/[^a-zA-Z0-9_-]+/)) {
        if (word && !word.includes('$') && !/^[A-Z]/.test(word)) classes.add(word)
      }
    }
  }
  for (const match of source.matchAll(/className=\{(?!`)([^}]+)\}/g)) {
    for (const token of match[1].matchAll(/'([a-zA-Z0-9_-]+)'/g)) classes.add(token[1])
  }
}
const missing = [...classes].filter((c) => !css.includes('.' + c)).sort()
console.log(missing.join('\n'))
