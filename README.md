# Dove Cottage – Complete Website

A responsive, premium promotional website for Dove Cottage, Cherai Beach, Kerala. Built with React, Vite and plain CSS. It is designed for direct WhatsApp booking enquiries; it does not create reservations, collect payments or use a database.

## Run locally

1. Install Node.js (LTS).
2. Extract this ZIP.
3. Open a terminal in the `dove-cottage-complete` folder.
4. Run `npm install`.
5. Run `npm run dev` and open the local URL printed in the terminal.
6. Run `npm run build` to create the production website in `dist/`.
7. Run `npm run preview` to preview the production build.

## What's included

- Premium coastal brand styling and responsive layout.
- Sticky navigation and mobile menu.
- Hero, property introduction, room section and facilities-to-confirm.
- Supplied room price reference clearly marked as historical/listing reference, not a live price.
- Breakfast note that does not claim complimentary breakfast.
- All 13 requested attractions, with Google Maps search links and no invented distances or opening hours.
- Suggested one-day itinerary, clearly marked as an independent suggestion.
- Image gallery with lightbox.
- Location section that uses a Maps search rather than an invented exact pin.
- Validated booking enquiry form that opens a pre-filled WhatsApp message.
- Dynamic footer year, SEO metadata, favicon, accessibility and reduced-motion support.
- Central owner settings in `src/config/siteConfig.js`.

## Owner checklist before publishing

1. **Confirm WhatsApp number.** `917025643003` was surfaced in public listing information during preparation, but the owner must confirm it is the correct booking number. Change `whatsappNumber` in `src/config/siteConfig.js`.
2. **Confirm call number and email.** `phoneNumber` is currently set to the same surfaced number and must be verified. Email is intentionally blank.
3. **Replace illustrative images.** Current Unsplash photos are stock/illustrative and are not verified photographs of Dove Cottage. Replace them in `src/App.jsx`, `src/data/attractions.js` and `src/data/gallery.js` with owner-approved photos. Do not represent stock imagery as the actual property.
4. **Verify the exact address and map pin.** The website currently uses a Google Maps search link, not a verified exact property location.
5. **Confirm room details.** Verify room name, bed configuration, occupancy, check-in/check-out policies and current rates. The ₹2,160 + ₹108 tax / ₹2,268 total is only the supplied listing reference for one night and two adults; it is not presented as a current quote.
6. **Confirm facilities.** The facility list is explicitly labelled “Facilities to confirm”. Remove or update any facility the owner does not currently offer.
7. **Confirm breakfast.** The site does not claim breakfast is complimentary or included. Update only after owner confirmation.
8. **Confirm attractions.** The supplied attraction names are included. Exact identity/access to Municipal Park, school grounds and other local landmarks should be checked. No distances, travel times, entry fees or opening hours are invented.
9. **Reviews and ratings.** No review quotes, awards or star rating are fabricated or displayed.
10. Add a real domain and set `canonicalUrl` in `src/config/siteConfig.js`; add a real social-share image at `public/social-share.jpg`.

## WhatsApp enquiry behaviour

The form validates required name and phone, date order and guest count. On submit it opens WhatsApp with the enquiry details prefilled. The guest must press Send in WhatsApp. The owner must reply to confirm availability and price. No booking is automatically confirmed.

## Deployment

### Vercel
- Push the extracted project to a Git repository and import it into Vercel.
- Framework preset: Vite.
- Build command: `npm run build`.
- Output directory: `dist`.

### Netlify / Cloudflare Pages
- Build command: `npm run build`.
- Publish/output directory: `dist`.

No backend, database, authentication or paid booking service is required for this initial WhatsApp enquiry version.

## Owner-editable files

- `src/config/siteConfig.js` – business name, address, contact, reference pricing and facility confirmation.
- `src/data/attractions.js` – attractions and map search links.
- `src/data/gallery.js` – gallery image set.
- `src/App.jsx` – hero, room, about, itinerary and image placements.
