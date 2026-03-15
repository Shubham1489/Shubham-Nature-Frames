/**
 * SHUBHAM NATURE FRAMES — Google Apps Script
 * ═══════════════════════════════════════════════════════════
 * This script reads your Google Drive "images" folder and
 * serves its contents as JSON to your gallery website.
 *
 * SETUP (takes ~3 minutes):
 *  1. Go to https://script.google.com → New project
 *  2. Delete the default code and paste THIS entire file
 *  3. Click Save (Ctrl+S), name it "SNF Gallery"
 *  4. Click Deploy → New deployment → Web app
 *     - Execute as: Me
 *     - Who has access: Anyone
 *  5. Click Deploy → Copy the Web App URL
 *  6. Paste that URL into your gallery.html (instructions below)
 *
 * USAGE: Any image you add to the Drive folder automatically
 * appears in the gallery. No code changes needed.
 *
 * FOLDER ID:  1m9xmDWXyVx6EWxXMp6lW61A9yMPYMJak
 * ═══════════════════════════════════════════════════════════
 */

const FOLDER_ID = '1m9xmDWXyVx6EWxXMp6lW61A9yMPYMJak';

/**
 * Serves the gallery data as JSONP so the website can call it
 * cross-origin without a backend.
 */
function doGet(e) {
  const callback = (e.parameter && e.parameter.callback) || 'snfGalleryCallback';

  try {
    const files = getGalleryFiles();
    const json  = JSON.stringify({ ok: true, photos: files });
    const output = `${callback}(${json});`;

    return ContentService
      .createTextOutput(output)
      .setMimeType(ContentService.MimeType.JAVASCRIPT);

  } catch (err) {
    const errJson = JSON.stringify({ ok: false, error: err.message });
    return ContentService
      .createTextOutput(`${callback}(${errJson});`)
      .setMimeType(ContentService.MimeType.JAVASCRIPT);
  }
}

/**
 * Reads all image files from the Drive folder and returns
 * an array of gallery entries.
 */
function getGalleryFiles() {
  const folder = DriveApp.getFolderById(FOLDER_ID);
  const files  = folder.getFiles();
  const result = [];

  while (files.hasNext()) {
    const file = files.next();
    const mime = file.getMimeType();

    // Only process image files
    if (!mime.startsWith('image/')) continue;

    const id    = file.getId();
    const name  = file.getName();
    const title = nameToTitle(name);
    const cat   = guessCategory(name);

    // Make file viewable by anyone (needed for direct image URLs)
    try {
      file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
    } catch(e) {
      // Already shared or permission issue — skip silently
    }

    result.push({
      id:       id,
      src:      `https://lh3.googleusercontent.com/d/${id}`,
      thumb:    `https://drive.google.com/thumbnail?id=${id}&sz=w800`,
      cat:      cat,
      title:    title,
      location: guessLocation(name),
      filename: name
    });
  }

  // Sort by filename for consistent ordering
  result.sort((a, b) => a.filename.localeCompare(b.filename));
  return result;
}

/**
 * Converts a filename to a display title.
 * "mountain_sunrise_kedarnath.jpg" → "Mountain Sunrise Kedarnath"
 */
function nameToTitle(filename) {
  return filename
    .replace(/\.[^.]+$/, '')           // remove extension
    .replace(/[-_]/g, ' ')             // dashes/underscores → spaces
    .replace(/\s+/g, ' ')              // collapse spaces
    .trim()
    .replace(/\b\w/g, c => c.toUpperCase()); // Title Case
}

/**
 * Guesses a gallery category from the filename.
 * Rename your files with keywords for auto-categorisation.
 * e.g. "night_sky_chopta.jpg" → category: night
 */
function guessCategory(name) {
  const n = name.toLowerCase();
  if (/star|milky|night|moon|astro|galaxy|nebula/.test(n))      return 'night';
  if (/tiger|deer|bird|elephant|leopard|monkey|wildlife|animal|bear|croc|rhino|fox|wolf/.test(n)) return 'wildlife';
  if (/mountain|peak|valley|glacier|trek|hill|snow|waterfall|river|lake|landscape|cliff|canyon|ridge/.test(n)) return 'landscape';
  if (/film|video|cinema|behind|set|shoot|reel|camera/.test(n)) return 'film';
  return 'nature'; // default
}

/**
 * Attempts to extract a location from the filename.
 * e.g. "mountain_sunrise_kedarnath.jpg" → "Kedarnath"
 *
 * Known location keywords you can embed in filenames:
 */
function guessLocation(name) {
  const locations = [
    'kedarnath','badrinath','chopta','auli','roopkund','munsiyari',
    'corbett','rajaji','dehradun','rishikesh','haridwar','mussoorie',
    'nainital','lansdowne','tehri','uttarkashi','chamoli','pithoragarh',
    'gangotri','yamunotri','tungnath','deoriatal','chandrashila',
    'goa','kerala','rajasthan','ladakh','spiti','manali','shimla',
  ];
  const n = name.toLowerCase().replace(/[-_]/g, ' ');
  for (const loc of locations) {
    if (n.includes(loc)) {
      return loc.charAt(0).toUpperCase() + loc.slice(1) + ', India';
    }
  }
  return 'Uttarakhand, India'; // default
}

/**
 * Test function — run this in the Apps Script editor to
 * verify it's reading your folder correctly before deploying.
 * Click Run → testFetch → check the Execution log.
 */
function testFetch() {
  const files = getGalleryFiles();
  Logger.log(`Found ${files.length} images:`);
  files.forEach(f => Logger.log(`  [${f.cat}] ${f.title} — ${f.id}`));
}
