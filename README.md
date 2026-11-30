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

- **Database:** SQLite via `better-sqlite3`, stored at `data/church.db` (gitignored). The schema is created automatically on first run.
- **Auth:** password hashing with `bcryptjs`; session is a signed, HTTP-only JWT cookie (`jose`); all `/admin` routes are protected by middleware.
- **Secrets:** live only in `.env.local` (gitignored). Never commit real secrets.
- Member information is private and is never shown on the public website.

## Deployment

For production, set a fresh `SESSION_SECRET`, serve over HTTPS (the session cookie becomes `Secure` automatically), and ensure the `data/` directory is writable and persisted.
