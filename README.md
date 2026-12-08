# The Fuller Center for Housing · Gladwin-Ogemaw, MI

Single-page website built on the MERN stack (MongoDB, Express, React, Node), with each piece in its own Docker container.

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
