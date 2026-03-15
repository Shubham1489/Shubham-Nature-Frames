// ══════════════════════════════════════════════════════════════
// gallery-data.js — SHUBHAM NATURE FRAMES
//
// HOW TO POPULATE WITH YOUR GOOGLE DRIVE PHOTOS:
//
// OPTION A (Recommended — auto): Open drive-extractor.html in
//          your browser, enter your folder ID and a free Google
//          API key, click "Load Photos from Drive", then
//          "Generate gallery-data.js". Copy the output and
//          replace the contents of this file.
//
// OPTION B (Manual): For each photo in your Drive:
//   1. Right-click → Share → Copy link
//   2. Extract the FILE_ID from the URL
//   3. Add an entry below in this format:
//      { src:   'https://lh3.googleusercontent.com/d/FILE_ID',
//        thumb: 'https://drive.google.com/thumbnail?id=FILE_ID&sz=w800',
//        cat:   'landscape',   // landscape | wildlife | nature | night | film
//        title: 'My Title',
//        location: 'Kedarnath, Uttarakhand' }
//
// IMPORTANT: Each photo in Drive must be set to
//   "Anyone with the link" → "Viewer" for the URLs to work.
//
// Your Drive folder:
// https://drive.google.com/drive/folders/1m9xmDWXyVx6EWxXMp6lW61A9yMPYMJak
// ══════════════════════════════════════════════════════════════

// Replace this array with your own photos.
// Folder ID: 1m9xmDWXyVx6EWxXMp6lW61A9yMPYMJak
// Run drive-extractor.html to auto-populate from your Drive.

window.galleryData = [

  // ── PASTE YOUR GENERATED ENTRIES BELOW ──────────────────────
  // Example entries (replace with your actual Drive file IDs):
  //
  // { src: 'https://lh3.googleusercontent.com/d/YOUR_FILE_ID_1',
  //   thumb: 'https://drive.google.com/thumbnail?id=YOUR_FILE_ID_1&sz=w800',
  //   cat: 'landscape', title: 'Mountain Sunrise', location: 'Kedarnath' },
  //
  // { src: 'https://lh3.googleusercontent.com/d/YOUR_FILE_ID_2',
  //   thumb: 'https://drive.google.com/thumbnail?id=YOUR_FILE_ID_2&sz=w800',
  //   cat: 'wildlife', title: 'Tiger at Dusk', location: 'Jim Corbett' },

  // ── UNTIL YOU ADD YOUR OWN, placeholder photos are shown ────
  // (delete this null to keep placeholder behavior)
  null

].filter(Boolean); // removes the null placeholder sentinel

// If no entries were added, fall back to placeholder (handled by main.js)
if (!window.galleryData.length) window.galleryData = null;
