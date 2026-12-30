# Experiment 10: MedLive 24/7

MedLive helps people find nearby open pharmacies. Pharmacy owners can manage shop hours and closures, and administrators can review pharmacy registrations.

## Features

- Search pharmacies by name or area, use the browser's location, and filter by open status, verified 24/7 status, and distance.
- View pharmacy results alongside a map.
- Register and log in as an owner; update pharmacy details, open/closed status, and temporary closure schedules.
- Use the admin dashboard to review pharmacy registrations and verification status.

## Requirements

- Node.js 20.19 or later
- MongoDB running locally, or a MongoDB Atlas connection string

## Configure and run

From this folder in PowerShell:

```powershell
Copy-Item .env.example .env
```

Edit `.env`: set `MONGO_URI`, and replace the `JWT_SECRET` and `ADMIN_KEY` placeholders with separate random values of at least 32 characters. Keep `.env` private; it is ignored by Git.

Install the dependencies, seed demo records, and start the server:

```powershell
npm install
npm run seed
npm run dev
```

Open `http://localhost:5000`. The seed script creates a demo owner account: `owner@medlive.test` with password `Demo@1234`. Change or remove demo credentials before using real data.

To configure an administrator, run `npm run create-admin` and follow the prompts.

## Tests

```powershell
npm test
```

The status tests run locally. The API flow test is skipped unless `TEST_URL`, `ADMIN_EMAIL`, and `ADMIN_PASSWORD` are set and a server with that administrator is available.

## Security note

The real `.env` file and `node_modules` are intentionally not part of this experiment. Create your own local `.env` from `.env.example`; never commit database credentials, JWT secrets, or administrator keys.
