# Church of God — World Mission, Philippines

The official website for **Church of God, World Mission, Philippines** (Purok 2, New Camiling, Carmen, Davao del Norte), with a built-in admin panel for managing content.

Built with [Next.js](https://nextjs.org) (App Router), TypeScript, and Tailwind CSS. Content is stored in SQLite.

## Features

- **Public site** — hero, beliefs, service times, announcements & upcoming events, latest news, location map, and contact.
- **Membership registration** — visitors can apply to become a member at `/membership`; requests land in the admin as *pending* for approval.
- **Admin panel** (`/admin`) — single secure login to manage:
  - **News posts**, **Events**, and **Announcements** (shown on the homepage)
  - **Members** directory (private) with **approve / reject** for new registrations
  - **Website preview** and a **password change** screen

## Getting started

```bash
# 1. Install dependencies
npm install

# 2. Create your environment file
cp .env.example .env.local
#    then set SESSION_SECRET (see the comment in the file) 

# 3. Create the database, admin account, and sample content
#    (prints a one-time random admin password — save it)
npm run db:seed

# 4. Run the dev server
npm run dev
```

Open http://localhost:3000 for the site and http://localhost:3000/admin for the admin panel.

## Admin

- Log in at `/admin/login` with the username from `.env.local` and the password printed by `npm run db:seed`.
- Change your password any time under **Admin → Settings**.
- Forgot the password? Run `npm run db:reset-password` to set a new random one.

## Tech notes

- **Database:** libSQL (`@libsql/client`). Local dev uses a SQLite file at `data/church.db` (gitignored); production uses [Turso](https://turso.tech) via `TURSO_DATABASE_URL` / `TURSO_AUTH_TOKEN`. The schema is created automatically on first run.
- **Auth:** password hashing with `bcryptjs`; session is a signed, HTTP-only JWT cookie (`jose`); all `/admin` routes are protected by middleware.
- **Secrets:** live only in `.env.local` (gitignored). Never commit real secrets.
- Member information is private and is never shown on the public website.

## Deployment (Vercel + Turso)

The app is built to deploy free on **Vercel** with a **Turso** database.

1. **Create a Turso database** (free) and copy its URL + auth token:
   ```bash
   # install the Turso CLI, then:
   turso auth signup
   turso db create cogwms
   turso db show cogwms --url          # -> TURSO_DATABASE_URL
   turso db tokens create cogwms       # -> TURSO_AUTH_TOKEN
   ```
2. **Seed the Turso database** once (creates the admin + sample content, prints a one-time password). Put the two Turso values and `SESSION_SECRET`/`ADMIN_USERNAME` in `.env.local`, then:
   ```bash
   npm run db:seed
   ```
3. **Deploy on Vercel:** import this GitHub repo at [vercel.com](https://vercel.com), and add these Environment Variables:
   - `SESSION_SECRET` — a long random string
   - `ADMIN_USERNAME` — e.g. `admin`
   - `TURSO_DATABASE_URL` — from step 1
   - `TURSO_AUTH_TOKEN` — from step 1
4. Deploy. Over HTTPS the session cookie is automatically `Secure`.

See `DEPLOY.md` for the full step-by-step walkthrough.
