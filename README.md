# JISAN TRADER REFUND BOT

A black + neon-green Trader ID verification portal with an admin panel, persistent 72-hour approval countdown, and gated bot-file download.

## Stack
- Next.js 15 + TypeScript
- Turso Cloud (SQLite/libSQL) for persistent data on Vercel
- Vercel Blob for the bot file
- Vercel + GitHub deployment

Vercel serverless functions are ephemeral, so a normal local `database.sqlite` file is not suitable for persistent production data. Turso provides SQLite-compatible storage designed for Vercel deployments.

## Local setup
1. Copy `.env.example` to `.env.local`.
2. Put in Turso URL/token and a strong `ADMIN_PASSWORD`.
3. Add `BLOB_READ_WRITE_TOKEN` if you want admin file uploads.
4. `npm install`
5. `npm run dev`
6. Public page: `/`
7. Admin: `/admin`

## Vercel + GitHub
1. Push this folder to a GitHub repository.
2. Import the repo into Vercel.
3. Connect/create a Turso database and add `TURSO_DATABASE_URL` and `TURSO_AUTH_TOKEN`.
4. Create a Vercel Blob store and add `BLOB_READ_WRITE_TOKEN`.
5. Add `ADMIN_PASSWORD` as a Vercel environment variable.
6. Deploy.

## Important behavior
- Only exactly 8 numeric digits are accepted.
- A new ID creates a pending request in the admin panel.
- ACCEPT starts a server-side 72-hour countdown.
- REJECT #1: “এই Trader ID-টি Jisan Trader-এর লিংকে নয়।”
- REJECT #2: “আপনার একাউন্টে ডিপোজিট করেন নি”
- Reopening the same Trader ID reads the original approval expiry from the database.
- Download remains blocked until expiry.
- Admin-uploaded file is available after expiry.

For a real production service, add stronger admin authentication, rate limiting, audit logs, and private file access rather than relying on a single password/public Blob URL.
