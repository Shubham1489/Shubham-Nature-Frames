/**
 * gallery-loader.js — SHUBHAM NATURE FRAMES
 * ═══════════════════════════════════════════════════════════
 * Loads gallery photos from Google Drive via Apps Script.
 *
 * SETUP:
 *  1. Deploy google-apps-script/Code.gs as a Web App
 *     (see Code.gs for full instructions)
 *  2. Paste your Web App URL below as APPS_SCRIPT_URL
 *  3. Done — gallery auto-syncs with your Drive folder forever
 *
 * FALLBACK ORDER:
 *   Apps Script (live Drive) → gallery-data.js → placeholder photos
 * ═══════════════════════════════════════════════════════════
 */

(function () {

  // ── PASTE YOUR APPS SCRIPT WEB APP URL HERE ──────────────
  // After deploying Code.gs, it looks like:
  // https://script.google.com/macros/s/AKfy.../exec
  const APPS_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbyuXO07zdeWJ0vSQrl19o7R2fEOcnNSV6m5dh9umxsHmeVhN6JE4NHeQOQucmhr3h27/exec';   // ← paste URL here
  // ─────────────────────────────────────────────────────────

  const CACHE_KEY  = 'snf_gallery_cache';
  const CACHE_MINS = 30; // re-fetch from Drive every 30 minutes

  /* Show a loading state in the masonry grid */
  function showLoading() {
    const el = document.getElementById('gallery-masonry');
    if (!el) return;
    el.innerHTML = `
      <div style="grid-column:1/-1; text-align:center; padding:80px 0; color:#7a7870;">
        <div style="font-size:11px; letter-spacing:0.28em; text-transform:uppercase; font-weight:500; margin-bottom:12px; color:#89a878;">
          Loading photos from Drive…
        </div>
        <div id="snf-load-bar" style="width:200px; height:1px; background:#1e1e1e; margin:0 auto; overflow:hidden;">
          <div style="height:100%; background:#89a878; width:0%; transition:width 0.8s ease;" id="snf-load-progress"></div>
        </div>
      </div>`;
    setTimeout(() => {
      const bar = document.getElementById('snf-load-progress');
      if (bar) bar.style.width = '70%';
    }, 100);
  }

  /* Called by JSONP response from Apps Script */
  window.snfGalleryCallback = function(data) {
    clearTimeout(window._snfTimeout);
    if (data && data.ok && Array.isArray(data.photos) && data.photos.length) {
      // Cache result
      try {
        localStorage.setItem(CACHE_KEY, JSON.stringify({
          ts: Date.now(),
          photos: data.photos
        }));
      } catch(e) { /* storage full — ignore */ }

      window.galleryData = data.photos;
      if (typeof buildGallery === 'function') buildGallery(data.photos);
      if (typeof filterGallery === 'function') window._pendingFilter && filterGallery(window._pendingFilter, null);
    } else {
      console.warn('SNF: Apps Script returned no photos, using fallback.');
      useFallback();
    }
  };

  function useFallback() {
    // main.js has already built with PLACEHOLDER if galleryData was null
    // Just ensure the masonry grid is built
    if (window.galleryData && typeof buildGallery === 'function') {
      buildGallery(window.galleryData);
    }
  }

  function loadFromAppsScript() {
    if (!APPS_SCRIPT_URL) return false;

    showLoading();

    // JSONP: inject a script tag with callback=snfGalleryCallback
    const script   = document.createElement('script');
    script.src     = `${APPS_SCRIPT_URL}?callback=snfGalleryCallback&t=${Date.now()}`;
    script.onerror = () => { useFallback(); };
    document.head.appendChild(script);

    // Timeout fallback — if no response in 8s, use cached/placeholder
    window._snfTimeout = setTimeout(() => {
      console.warn('SNF: Drive fetch timed out, using fallback.');
      useFallback();
    }, 8000);

    return true;
  }

  function tryCache() {
    try {
      const raw = localStorage.getItem(CACHE_KEY);
      if (!raw) return false;
      const cached = JSON.parse(raw);
      const ageMs  = Date.now() - (cached.ts || 0);
      if (ageMs < CACHE_MINS * 60 * 1000 && cached.photos && cached.photos.length) {
        window.galleryData = cached.photos;
        // Show cached immediately, then re-fetch in background
        if (typeof buildGallery === 'function') buildGallery(cached.photos);
        // Background refresh
        setTimeout(() => loadFromAppsScript(), 500);
        return true;
      }
    } catch(e) {}
    return false;
  }

  /* Kick off on DOMContentLoaded */
  document.addEventListener('DOMContentLoaded', () => {
    if (!APPS_SCRIPT_URL) {
      // No URL configured — fall through to gallery-data.js / placeholder (handled by main.js)
      console.info('SNF: No Apps Script URL set. Add it to gallery-loader.js to enable live Drive sync.');
      return;
    }

    // Try memory cache first for instant display
    if (!tryCache()) {
      loadFromAppsScript();
    }
  });

})();
