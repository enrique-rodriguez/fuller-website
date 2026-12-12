# The Fuller Center for Housing · Gladwin-Ogemaw, MI

Multi-page website (Home, About, Greater Blessings, ReUse Store, Get Involved, Donate, Contact, plus volunteer / apply / pickup forms) built on the MERN stack (MongoDB, Express, React, Node), with each piece in its own Docker container.

## Run it

```bash
docker compose up -d --build
```

Then open http://localhost:8080. Stop it with `docker compose down` (add `-v` to also wipe the database).

## What's inside

| Service  | Folder    | What it does |
|----------|-----------|--------------|
| `mongo`  | (image)   | MongoDB 7. Data persists in the `mongo-data` volume. |
| `api`    | `server/` | Express API on port 5000 (internal only). Seeds the site copy on first start. |
| `client` | `client/` | React (Vite) app built and served by nginx on port 8080; nginx forwards `/api/*` to the API. |

### API

- `GET  /api/health` — API and database status
- `GET  /api/content` — all page sections (mission, Greater Blessings Program, ReUse Store, Get Involved)
- `POST /api/contact` — saves a contact-form message (`name`, `email`, `phone`, `topic`, `message`) to the `messages` collection

### Editing the text

Page copy lives in MongoDB (`sections` collection). Defaults are in `server/src/seed.js` and are only inserted when a section is missing, so edits made in the database are kept across restarts. To reset a section to the default, delete it from the database and restart the `api` container.

To read contact-form messages:

```bash
docker compose exec mongo mongosh fuller_center --eval 'db.messages.find().sort({createdAt:-1})'
```

### Photos

The originals stay untouched in `images/`. Web-sized copies are in `client/public/images/`.

## Local development without Docker

```bash
cd server && npm install && MONGO_URI=mongodb://localhost:27017/fuller_center npm run dev
cd client && npm install && npm run dev   # http://localhost:5173, proxies /api to :5000
```

## Fill-in checklist (v2)

1. **`client/src/config.js`**: PayPal link, Facebook, Marketplace, phone, street address, hours, Google Maps embed URL. Empty links show a dashed outline in the page until filled.
2. **Rainbow photo**: save it as `client/public/images/reuse-store-rainbow.jpg`. Until then the home page falls back to the blue-building photo.
3. **About page**: replace the yellow "add ..." placeholders (local history, team, stats) in `client/src/components/Pages.jsx`.
4. **Google Drive photos**: make each folder "Anyone with the link can view", create a Google API key with the Drive API enabled, then put these in a `.env` file next to `docker-compose.yml`:

```
GOOGLE_API_KEY=...
DRIVE_FOLDER_REUSE=<folder id from the Drive URL>
DRIVE_FOLDER_PROJECTS=<folder id>
```

New photos appear within about 10 minutes. With nothing set, the built-in photos are shown.

Form submissions (contact, volunteer, application, pickup) all land in the `messages` collection; the `topic` field says which form it came from.
