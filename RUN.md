# Running The Next Horizon Website

This guide provides step-by-step instructions for running, building, and managing **The Next Horizon** trekking and tours web application locally.

---

## Quick Start (Run Now)

### 1. Start the Website (Fastest / Production Mode)
Since the project is already built, run this single command in PowerShell / Terminal from the project folder:
```bash
npm start
```
Then open:
- **Website:** [http://localhost:3000](http://localhost:3000)
- **Admin Panel:** [http://localhost:3000/admin](http://localhost:3000/admin)

### 2. If You Edit Code or Rebuild (Safe Rebuild Steps)
> **Important:** Always stop the running server (`Ctrl + C`) before rebuilding, otherwise Next.js will throw missing manifest errors while `.next` is being replaced.

```powershell
# Step 1: Stop any running server on port 3000 (or press Ctrl + C in its terminal)
$conn = Get-NetTCPConnection -LocalPort 3000 -ErrorAction SilentlyContinue | Select-Object -First 1; if ($conn) { Stop-Process -Id $conn.OwningProcess -Force }

# Step 2: Rebuild the production bundle
npm run build

# Step 3: Start the server again
npm start
```

### 3. Alternative: Development Mode (Live Auto-Reload While Coding)
Stop any server on port 3000 first, then run:
```bash
npm run dev
```

---

## 1. Prerequisites

Make sure your machine has Node.js and npm installed:
- **Node.js:** `^22.23.4` or `>= 24.22.1` (recommended: Node.js 22.x LTS or 24.x)
- **Package Manager:** `npm` (included with Node.js)

To check your installed version:
```bash
node -v
npm -v
```

---

## 2. Installation & Initial Setup

If running for the first time or setting up on a new machine:

### Step 1: Install Dependencies
```bash
npm install
```

### Step 2: Environment Configuration
Make sure your [`.env`](.env) file is present in the project root. If you don't have one:
```bash
cp .env.example .env
```
*(Or run `npm run configure:local` to generate a dedicated local configuration with secure random secrets).*

Key variables in `.env`:
- `NEXT_PUBLIC_SERVER_URL="http://localhost:3000"`
- `DATABASE_URI="file:./tnh.db"`
- `PAYLOAD_SECRET="<random-secret-at-least-32-chars>"`

### Step 3: Database Migrations & Seed Content
To apply database migrations and populate the SQLite database (`tnh.db`):
```bash
npm run migrate
```
To load initial trekking packages, tours, photos, and categories (if starting fresh):
```bash
npm run seed
```

---

## 3. Running the Application

### Option A: Development Mode (Recommended for testing and editing)
Starts the Next.js development server with Hot Module Replacement (HMR):
```bash
npm run dev
```

Once started:
- **Website (Frontend):** [http://localhost:3000](http://localhost:3000)
- **CMS Admin Panel:** [http://localhost:3000/admin](http://localhost:3000/admin)

### Option B: Production Build (Fastest performance)
To test the fully optimized, production-ready version:
```bash
# 1. Build the production site
npm run build

# 2. Start the production server
npm start
```
The site will be live at [http://localhost:3000](http://localhost:3000).

---

## 4. Admin Panel & Login Credentials

The website includes a built-in content management system (Payload CMS 3) at `/admin`.

### Local Admin Login Details
Default local administrator credentials are saved in [`.admin-credentials.local.json`](.admin-credentials.local.json):
- **Admin URL:** [http://localhost:3000/admin](http://localhost:3000/admin)
- **Email:** `owner@thenexthorizon.local`
- **Password:** `TFcO0-fgerB2nEPtkcc69Op6Avrff_UO6dTUdDthKG0`

### Creating a New Admin / Owner
To create an admin account with custom credentials from the command line:
```bash
OWNER_EMAIL="your-email@example.com" OWNER_PASSWORD="YourSecurePassword14+" npm run setup:owner
```

---

## 5. Available NPM Commands

| Command | Description |
| :--- | :--- |
| `npm run dev` | Runs migrations and starts the local dev server on port 3000 |
| `npm run build` | Builds the production bundle with Next.js and Payload |
| `npm start` | Starts the production server |
| `npm run typecheck` | Validates TypeScript types across the entire project |
| `npm run migrate` | Runs pending SQLite database migrations |
| `npm run seed` | Seeds initial trips, tours, categories, and downloads photos |
| `npm run setup:owner` | Creates a new administrator account |
| `npm run generate:types` | Regenerates Payload CMS TypeScript definitions |
| `npm run generate:importmap` | Regenerates Payload import map |

---

## 6. Key URLs

| Page | URL |
| :--- | :--- |
| **Homepage** | [http://localhost:3000/](http://localhost:3000/) |
| **Nepal Treks** | [http://localhost:3000/nepal-treks](http://localhost:3000/nepal-treks) |
| **Tours & Safaris** | [http://localhost:3000/tours](http://localhost:3000/tours) |
| **Helicopter Tours** | [http://localhost:3000/helicopter-tours](http://localhost:3000/helicopter-tours) |
| **Explore Journeys** | [http://localhost:3000/journeys](http://localhost:3000/journeys) |
| **Trip Finder** | [http://localhost:3000/find-a-trip](http://localhost:3000/find-a-trip) |
| **Travel Guide & Blog** | [http://localhost:3000/travel-guide](http://localhost:3000/travel-guide) |
| **Contact & Inquiries** | [http://localhost:3000/contact](http://localhost:3000/contact) |
| **CMS Admin Dashboard** | [http://localhost:3000/admin](http://localhost:3000/admin) |
