const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const https = require('https');

const BASE_URL = 'https://www.hatchersb.com';
const OUTPUT_DIR = path.join(__dirname, 'scraped-content');
const IMAGES_DIR = path.join(OUTPUT_DIR, 'images');

// Pages that had 0 images downloaded
const MISSING_PAGES = [
  { slug: '/contact', name: 'contact' },
  { slug: '/work-videos', name: 'work-videos' },
  { slug: '/outdoorlighting', name: 'outdoor-lighting' },
  { slug: '/santabarbarawaterwiserebate', name: 'water-wise-rebate' },
  { slug: '/book-online', name: 'book-online' },
];

function downloadImageNode(url, filepath) {
  return new Promise((resolve) => {
    try {
      const parsedUrl = new URL(url);
      https.get(parsedUrl, { headers: { 'Referer': 'https://www.hatchersb.com/' } }, (res) => {
        if (res.statusCode === 200) {
          const chunks = [];
          res.on('data', chunk => chunks.push(chunk));
          res.on('end', () => {
            fs.writeFileSync(filepath, Buffer.concat(chunks));
            resolve(true);
          });
          res.on('error', () => resolve(false));
        } else {
          resolve(false);
        }
      }).on('error', () => resolve(false));
    } catch (e) {
      resolve(false);
    }
  });
}

(async () => {
  console.log('Downloading images from missing pages...\n');

  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
  });

  for (const { slug, name } of MISSING_PAGES) {
    const url = BASE_URL + slug;
    console.log('=== ' + name + ' (' + url + ') ===');

    const page = await context.newPage();
    try {
      await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 45000 });
      await page.waitForLoadState('networkidle', { timeout: 30000 }).catch(() => {});
      await page.waitForTimeout(4000);

      // Extract all image URLs from the rendered page
      const images = await page.evaluate(() => {
        const imgs = [];
        document.querySelectorAll('img').forEach(el => {
          const src = el.src || el.dataset?.src || '';
          const alt = el.alt || '';
          if (src && src.length > 10 && !src.includes('data:image/svg') && !src.includes('data:image/gif')) {
            imgs.push({ src, alt });
          }
        });
        // Also get background images
        document.querySelectorAll('[style*="background-image"]').forEach(el => {
          const bg = getComputedStyle(el).backgroundImage;
          if (bg && bg !== 'none') {
            const src = bg.replace(/url\(["']?/, '').replace(/["']?\)/, '');
            if (src.length > 10 && !src.includes('data:')) {
              imgs.push({ src, alt: 'background' });
            }
          }
        });
        return imgs;
      });

      console.log('  Found ' + images.length + ' images');

      // Download each
      let downloaded = 0;
      for (let i = 0; i < images.length; i++) {
        const img = images[i];
        let ext = '.jpg';
        if (img.src.includes('.png')) ext = '.png';
        else if (img.src.includes('.webp')) ext = '.webp';

        const safeName = name + '_' + i;
        const filepath = path.join(IMAGES_DIR, safeName + ext);

        // Skip if already exists
        if (fs.existsSync(filepath)) {
          console.log('  Already exists: ' + safeName + ext);
          downloaded++;
          continue;
        }

        const ok = await downloadImageNode(img.src, filepath);
        if (ok) {
          const size = fs.statSync(filepath).size;
          console.log('  Downloaded: ' + safeName + ext + ' (' + Math.round(size/1024) + 'KB)' + (img.alt ? ' [' + img.alt.substring(0, 40) + ']' : ''));
          downloaded++;
        } else {
          console.log('  FAILED: ' + img.src.substring(0, 80));
        }
      }
      console.log('  Total: ' + downloaded + '/' + images.length + ' downloaded\n');

    } catch (err) {
      console.error('  Error: ' + err.message);
    }
    await page.close();
  }

  // Final count
  const totalImages = fs.readdirSync(IMAGES_DIR).filter(f => !f.startsWith('.')).length;
  console.log('=== TOTAL IMAGES IN DIRECTORY: ' + totalImages + ' ===');

  await browser.close();
})();
