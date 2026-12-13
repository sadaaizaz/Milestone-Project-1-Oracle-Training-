# ABES EventSphere

Responsive college event portal prototype for ABES Engineering College, Ghaziabad. Built with HTML5, CSS3 and vanilla JavaScript. No backend, no build step.

> Academic project, not an official ABES site. Events, dates, venues, clubs assigned to events and announcements are **sample data**. Verify contact details at https://www.abes.ac.in/ before publishing.

## Run it
Open `index.html` in a browser, or serve the folder: `python3 -m http.server 8000` then visit http://localhost:8000.

## Structure
- `*.html`: seven pages. Header and footer are injected by `js/main.js`.
- `css/style.css` tokens, layout, header, footer. `components.css` cards, forms, gallery, tables. `responsive.css` breakpoints.
- `js/events.js` event and announcement data plus rendering and filters. `registration.js`, `validation.js`, `gallery.js`, `main.js` as named.
- `images/logo.png` logo. Event and gallery art is generated as SVG until real photos are added.

## Features
Homepage with live countdown, event cards, category filter and search, event details (`event-details.html?id=1`), schedule table, validated registration form (saved to `localStorage`), gallery with lightbox, announcements, contact page, light and dark themes, keyboard-friendly controls, mobile menu.

## Customise
- Edit `EVENTS` and `ANNOUNCEMENTS` in `js/events.js`.
- Real event photos: save to `images/events/` and set `image: "images/events/file.jpg"`.
- Real gallery photos: save to `images/gallery/` and add `src: "images/gallery/file.jpg"` in `js/gallery.js`.

## Test checklist (TC-01 to TC-10 from the PDR)
Open each page; open an event; submit an empty form (errors appear); submit a valid form (confirmation appears); open the gallery; resize to mobile width; toggle the theme.

## Limitations
Registrations stay in the visitor's browser. No login, admin dashboard, email or database.

## Deploy
Push to GitHub, then enable GitHub Pages or drag the folder into Netlify.
