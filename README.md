# Student Attendance Calculator

A responsive attendance percentage calculator built with HTML, CSS and JavaScript.

## Features
- Calculate current attendance percentage.
- Check whether the required attendance target has been reached.
- Calculate how many consecutive classes must be attended to reach the target.
- Estimate how many classes can be missed while remaining at or above the target.
- Save the last entered values in this browser using localStorage.
- Basic offline caching and PWA manifest for later app packaging.

## Files
- `index.html` — page structure
- `style.css` — responsive design
- `app.js` — calculator logic
- `manifest.webmanifest` — installable web app details
- `service-worker.js` — basic offline cache
- `icons/` — app icons

## Run locally
Open `index.html` in a modern browser. For service worker/PWA testing, serve the folder over localhost or HTTPS.

## Publish with GitHub Pages
1. Upload all files and the `icons` folder to the root of a GitHub repository.
2. In the repository, open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select branch `main` and folder `/ (root)`, then Save.
5. Wait for the Pages deployment and open the published URL.

## Important
The calculator stores entered values in local browser storage only. It is not a college database and does not sync data between devices. Avoid entering private student records.
