# Tuyo Unisex Salon — Static Website

A custom, multi-page, mobile-first website built with HTML5, CSS3 and vanilla JavaScript only.

## Pages

- `index.html` — Home
- `services.html` — Service catalogue and WhatsApp enquiry form
- `gallery.html` — Filterable gallery and accessible lightbox
- `about.html` — Story, salon space and anniversary video
- `reviews.html` — Supplied customer review excerpts
- `contact.html` — Contact details, directions and WhatsApp enquiry form
- `privacy-policy.html` — Website privacy information

## Important media replacement steps

The project contains branded placeholder media so the website works immediately. Replace these before public launch:

1. Replace `assets/images/tuyo-logo.png` with the official black-square Tuyo logo. Keep the same filename. Do not stretch or recolour it.
2. Replace `assets/images/tuyo-storefront.jpg` with the genuine storefront photo. Keep the salon signage visible.
3. Replace `assets/images/tuyo-inauguration.jpg` with the genuine ribbon-cutting photo. Do not identify people or imply endorsement.
4. Replace `assets/videos/tuyo-anniversary.mp4` with the supplied anniversary video.
5. Replace `assets/images/tuyo-video-poster.jpg` with a clear portrait frame from that video.
6. Replace service and gallery placeholders with approved Tuyo media or properly licensed style-reference photography.
7. Never describe stock or generated images as real customer results.

Recommended image dimensions:

- Hero/social: 1800×1200 or larger
- Service/gallery: 1200×900
- Storefront/inauguration/interior: 1600×1050
- Video poster: 900×1600

Compress JPG files to roughly 70–85% quality and consider creating WebP versions. If filenames change, update the relevant HTML references.

## Business configuration

Edit `js/config.js` to update:

- Telephone number
- WhatsApp number
- Instagram details
- Rating and review count
- Address
- Google Maps URL

The telephone, WhatsApp, Instagram, directions, rating and review-count values are read from this object where practical.

## Canonical URL and social metadata

The HTML files use `https://tuyounisexsalon.example/` as a safe placeholder. Before launch, replace that domain in:

- Canonical links
- Open Graph URL/image values
- JSON-LD structured data
- `sitemap.xml`
- `robots.txt`

## Run locally

From the project folder:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000`.

## Deploy to GitHub Pages

1. Create a repository and upload every file while preserving the folder structure.
2. Open repository **Settings → Pages**.
3. Select **Deploy from a branch**.
4. Choose the main branch and root folder.
5. Save, then update canonical and social URLs with the assigned site URL.

## Deploy to Netlify

Drag the entire project folder into Netlify Drop, or connect the repository. No build command is required. The publish directory is the project root.

## Functional behaviour

- Forms validate required fields, create a structured WhatsApp message and open WhatsApp.
- A submitted form does **not** confirm an appointment.
- Gallery filters and lightbox work with keyboard controls and Escape-key close.
- Mobile navigation exposes `aria-expanded` and closes with Escape.
- Mobile quick actions provide Call, WhatsApp and Directions.
- Core text and links remain available when JavaScript is unavailable.

## Launch checklist

- Replace all placeholder media.
- Confirm permission for every photograph, video and review excerpt.
- Confirm current rating and review count.
- Confirm service availability and wording.
- Do not add unverified prices, discounts, opening hours, awards or claims.
- Test at 320, 375, 430, 768, 1024, 1280 and 1440 pixels.
- Test Call, WhatsApp, Instagram and Directions links on a real phone.
- Run Lighthouse after final image compression.
