# Blend & Brews

A responsive single-page website for Blend & Brews, a luxury cafe concept in Bangalore. The site is built with HTML, CSS, and vanilla JavaScript, with hash-based navigation, menu browsing, a client-side cart, gallery, location information, and a reservation form.

## Project files

- `index.html` — page shell and navigation
- `app.js` — page rendering, menu, cart, and interactions
- `style.css` — responsive visual styling
- `images/` — local brand and site images
- `server.ps1` — simple local static-file server for PowerShell

## Run the site locally

You can open `index.html` directly in a browser, or use a local static server. On Windows with PowerShell:

```powershell
./server.ps1
```

The existing PowerShell server is configured for a local development machine. For another static server, serve the repository root and open `index.html`.

## Backend and Render deployment

A Render-ready Node.js backend is being developed on the [`feature/render-backend`](https://github.com/2410305056-tech/blends-brew/tree/feature/render-backend) branch. It adds order and reservation API endpoints and a Render Blueprint (`render.yaml`). To deploy the full-stack version, merge that branch into `main` first, then in Render select **New → Blueprint**, connect this repository, and deploy the Blueprint. Check the backend branch's `README-BACKEND.md` for API details and deployment notes.

Until those backend changes are merged and deployed, the current `main` branch is the frontend-only version; its reservation form does not persist submissions and its cart does not place orders through a server.

## Notes

- Menu prices and cafe contact/location copy are maintained in the frontend source.
- The site uses externally hosted Google Fonts, Unsplash images, Google Maps, and a Voiceflow widget, so those features require network access.
- Review all contact details, menu descriptions, hours, and location information before using the site for a real business.
