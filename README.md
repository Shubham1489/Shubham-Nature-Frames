# Shubham Nature Frames — Photograph Website

A dark, editorial-style photography & videography portfolio.

---

## File Structure

```
shubham-nature-frames/
├── index.html              ← Home page
├── gallery.html            ← Gallery with filters & lightbox
├── about.html              ← About + gear + timeline
├── blog.html               ← Journal / field notes
├── contact.html            ← Contact form
├── contact.php             ← PHP mail handler
├── .htaccess               ← Apache performance & security rules
├── README.md
└── assets/
    ├── css/
    │   └── style.css       ← All styles (shared)
    ├── js/
    │   └── main.js         ← All JavaScript (shared)
    └── images/
        └── logo.png        ← Your logo (already included)
```

---

## Adding Your Own Photos (from Google Drive)

Download your photos from Drive and place them in `assets/images/`.

### Hero Slideshow (index.html)
Replace these lines in `index.html` — just change the `background-image` URL:
```html
<div class="hero-slide is-active"
     style="background-image:url('assets/images/hero-1.jpg')">
```
Recommended: landscape orientation, minimum 1920×1080px.

### Featured Grid (index.html)
Replace the `src` in each `<img>` tag inside `.feat-item`:
```html
<img src="assets/images/feat-1.jpg" alt="..."/>
```

### Gallery (main.js)
Open `assets/js/main.js` and find the `galleryData` array near the top.
Replace each `src:` with your own image path:
```js
const galleryData = [
  { src:'assets/images/gallery/img-01.jpg', cat:'landscape', title:'My Title', location:'Location' },
  { src:'assets/images/gallery/img-02.jpg', cat:'wildlife',  title:'...',      location:'...' },
  // ... add as many as you want
];
```
Categories available: `landscape`, `wildlife`, `nature`, `night`, `film`
(Add your own by editing the filter buttons in gallery.html too.)

### Blog Post Images (blog.html)
Each `<article>` has a comment showing which file to use:
```html
<!-- Replace: assets/images/blog-1.jpg -->
<img src="assets/images/blog-1.jpg" alt="..."/>
```

### About Portrait (about.html)
```html
<img src="assets/images/about-portrait.jpg" alt="Shubham with camera"/>
```

---

## Personalise the Content

1. **Your email** — update in `contact.php` line: `define('TO_EMAIL', '...');`
2. **Social links** — update `href` values in `contact.html` `.contact-socials`
3. **Stats** — update the numbers in `index.html` `.section-stats`
4. **Gear list** — update the three gear cards in `about.html`
5. **Timeline** — update years and descriptions in `about.html`

---

## Deploy (Shared Hosting / cPanel)

1. Zip the entire folder.
2. Upload to `public_html/` via cPanel File Manager or FTP.
3. Extract in place.
4. Set `contact.php` to **644** permissions.
5. Update `TO_EMAIL` in `contact.php` to your real email.
6. To enable HTTPS redirect, uncomment the block in `.htaccess`.

## Deploy (Netlify — static, no PHP)

1. Push the folder to a GitHub repo.
2. Connect on netlify.com → New site from Git.
3. Build command: (leave blank) · Publish dir: `.`
4. Note: `contact.php` won't work on Netlify. Replace with a
   Netlify Form: add `netlify` attribute to the `<form>` tag,
   remove the `action` attribute, and Netlify handles submissions.

## Deploy (Vercel)

Same as Netlify above. PHP won't run — use Vercel Serverless Functions
or a third-party form service (Formspree, Web3Forms) instead.

---

## Browser Support

Chrome 90+, Firefox 88+, Safari 14+, Edge 90+, iOS Safari 14+.

---

## Credits

- Fonts: Cormorant Garant + DM Sans via Google Fonts
- Placeholder images: Unsplash (replace with your own photos)
- Inspired by: Shutter template (Nunforest)
