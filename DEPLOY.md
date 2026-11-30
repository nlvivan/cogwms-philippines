# Deploying the website live (free) — Vercel + Turso

This guide takes your site live on the internet for **$0/month** using two free
services:

- **Turso** — stores your data (members, events, posts, prayer requests) in the cloud
- **Vercel** — runs the website and gives it a web address

You only need to do this once. Later updates go live automatically when code is
pushed to GitHub. Each part takes a few minutes.

> You'll need: the project on your computer (you have it), a free **Turso**
> account, and a free **Vercel** account. Both can sign in with your GitHub.

---

## Part A — Create the Turso database

1. Go to **https://turso.tech** and sign up (you can use your GitHub account).
2. Create a new **database** (any name, e.g. `cogwms`). Pick the location closest
   to the Philippines (e.g. Singapore) when asked.
3. Open the database and find:
   - its **URL** — looks like `libsql://cogwms-yourname.turso.io`
   - a **token** — click **Create Token** (or "Generate token") and copy it.
4. Keep these two values handy for the next steps. (The token is a password —
   don't share it publicly.)

---

## Part B — Set up and seed the database (on your computer)

1. In the project folder, open the file **`.env.local`** (create it from
   `.env.example` if it doesn't exist) and make sure it has these four lines,
   with your real values:

   ```
   SESSION_SECRET=<a long random string>
   ADMIN_USERNAME=admin
   TURSO_DATABASE_URL=<the URL from Part A>
   TURSO_AUTH_TOKEN=<the token from Part A>
   ```

   To generate a `SESSION_SECRET`, run this and copy the output:
   ```powershell
   node -e "console.log(require('crypto').randomBytes(48).toString('base64url'))"
   ```

2. Seed the Turso database — this creates your admin login and sample content,
   and prints a **one-time password** (save it!):

   ```powershell
   npm run db:seed
   ```

   You'll see something like:
   ```
   Username:  admin
   Password:  xxxxxxxxxxxxxxxx   <-- save this
   ```

---

## Part C — Deploy on Vercel

1. Go to **https://vercel.com** and sign in with your GitHub account.
2. Click **Add New… → Project**, and **Import** the `cogwms-philippines` repo.
3. Before clicking Deploy, open **Environment Variables** and add the same four
   values from Part B:

   | Name                 | Value                                |
   | -------------------- | ------------------------------------ |
   | `SESSION_SECRET`     | the same long random string          |
   | `ADMIN_USERNAME`     | `admin`                              |
   | `TURSO_DATABASE_URL` | your Turso URL                       |
   | `TURSO_AUTH_TOKEN`   | your Turso token                     |

4. Click **Deploy**. After a minute or two you'll get a live link like
   `https://cogwms-philippines.vercel.app`.

---

## Part D — Log in and you're live

- Your site: `https://<your-project>.vercel.app`
- Admin panel: `https://<your-project>.vercel.app/admin/login`
  - Username: `admin`
  - Password: the one printed by `npm run db:seed` in Part B
- Change your password anytime under **Admin → Settings**.

---

## Optional — Use your own domain

In Vercel, open your project → **Settings → Domains** and add a domain you own
(e.g. `newcamilingcog.org`). Vercel shows the DNS records to set at your domain
registrar. HTTPS is set up automatically.

---

## Updating the site later

Just push changes to GitHub — Vercel redeploys automatically:

```powershell
git add -A
git commit -m "Update content"
git push
```

Day-to-day content (posts, events, members, prayer requests) is managed in the
**admin panel** and saves to Turso instantly — no deploy needed.

---

## Notes & safety

- Your secrets live only in `.env.local` (on your computer) and in Vercel's
  Environment Variables — never in the code/GitHub.
- The admin password is stored only as a secure hash. If you forget it, run
  `npm run db:reset-password` (with the Turso values in `.env.local`) to set a
  new one.
- Turso's free tier is generous for a church-sized site. Keep an eye on your
  Turso and Vercel dashboards occasionally.
