# Blend & Brews backend (Render)

This repository now includes a Node.js/Express server for the existing static cafe site, menu API, order intake, and reservation intake. It stores submitted records as JSON Lines files in `DATA_DIR` and serves the site and API from one origin.

## Run locally

Requires Node.js 20 or newer.

```sh
npm install
npm start
```

Open `http://localhost:3000`. To keep local submissions outside the repository, set `DATA_DIR` to a writable directory, for example `DATA_DIR=./data npm start`.

## API

- `GET /api/health` — Render health check.
- `GET /api/menu` — current server-side menu and INR prices.
- `POST /api/orders` — accepts `{ "items": [{ "name": "Signature Espresso", "quantity": 2 }] }`. The server validates menu items and computes prices; client-supplied prices are ignored.
- `POST /api/reservations` — accepts `name`, `email`, `phone`, `date` (`YYYY-MM-DD`), `time` (`HH:MM`), `guests` (1–50), `occasion`, and `requests`.

Successful submissions are appended to `orders.jsonl` and `reservations.jsonl` under `DATA_DIR`. Order and reservation endpoints are rate-limited and validate input. Do not collect payment card data through these endpoints.

## Deploy on Render

1. Push this branch to GitHub and open a pull request to `main` (or merge it when ready).
2. In Render, choose **New → Blueprint**, connect the repository, and select the branch containing `render.yaml`.
3. Review the Blueprint and create the service. It runs `npm install` / `npm start`, binds to Render's `PORT`, and checks `/api/health`.
4. The Blueprint provisions a persistent disk mounted at `/var/data`, so submitted records persist across deploys. The disk-backed service uses Render's Starter plan; confirm current Render pricing before creating it.
5. After deploy, test `https://YOUR-SERVICE.onrender.com/api/health`, then test a reservation from the site and an order from the cart.

The site calls the API using same-origin relative URLs. `server.js` injects `backend-client.js` into the existing `index.html` response, so the current frontend files do not need a separate API URL or CORS configuration.

## Storage and operations

The JSONL files contain customer contact details. Restrict access to the Render service and disk, avoid logging request bodies, and define an appropriate retention/deletion policy before using this for real customer data. This starter backend does not include staff authentication, email notifications, payment processing, or an admin dashboard. Add those deliberately before accepting live production orders.
