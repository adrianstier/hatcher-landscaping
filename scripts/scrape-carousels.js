const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const https = require('https');
const http = require('http');

const BASE_URL = 'https://www.hatchersb.com';
const IMAGES_DIR = path.join(__dirname, '..', 'assets', 'images-carousel');
fs.mkdirSync(IMAGES_DIR, { recursive: true });

const PAGES = [
  { slug: '', name: 'homepage' },
  { slug: '/projects', name: 'projects' },
  { slug: '/services', name: 'services' },
  { slug: '/outdoorlighting', name: 'outdoor-lighting' },
  { slug: '/about', name: 'about' },
  { slug: '/santabarbarawaterwiserebate', name: 'water-wise-rebate' },
];

function downloadFile(url, destPath) {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error('timeout')), 15000);
    const proto = url.startsWith('https') ? https : http;
    proto.get(url, { headers: { 'User-Agent': 'Mozilla/5.0' } }, (res) => {
      if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
        clearTimeout(timer);
        return downloadFile(res.headers.location, destPath).then(resolve).catch(reject);
      }
      if (res.statusCode !== 200) { clearTimeout(timer); reject(new Error(`HTTP ${res.statusCode}`)); return; }
      const stream = fs.createWriteStream(destPath);
      res.pipe(stream);
      stream.on('finish', () => { clearTimeout(timer); stream.close(); resolve(destPath); });
      stream.on('error', (e) => { clearTimeout(timer); reject(e); });
    }).on('error', (e) => { clearTimeout(timer); reject(e); });
  });
}

(async () => {
  console.log('=== Carousel Image Scraper v2 — Data Extraction ===\n');

  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36',
  });

  const allImages = new Map();

  for (const { slug, name } of PAGES) {
    const url = BASE_URL + slug;
    console.log(`\n=== Page: ${name} (${url}) ===`);

    const page = await context.newPage();

    // Intercept image network requests
    const networkImages = new Set();
    page.on('response', (response) => {
      const reqUrl = response.url();
      const ct = response.headers()['content-type'] || '';
      if (ct.startsWith('image/') && reqUrl.includes('wixstatic.com')) {
        networkImages.add(reqUrl);
      }
    });

    try {
      await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 30000 });
      await page.waitForLoadState('networkidle', { timeout: 20000 }).catch(() => {});
      await page.waitForTimeout(2000);

      // Extract ALL image URLs from page source — the fast approach
      const extracted = await page.evaluate(() => {
        const urls = new Set();

        // 1) All img src/srcset
        document.querySelectorAll('img').forEach(img => {
          [img.src, img.dataset.src, img.getAttribute('data-pin-media')].forEach(s => {
            if (s && s.length > 30 && !s.includes('data:image')) urls.add(s);
          });
          (img.srcset || '').split(',').forEach(entry => {
            const u = entry.trim().split(' ')[0];
            if (u && u.length > 30) urls.add(u);
          });
        });

        // 2) Extract wixstatic media URLs from entire page HTML
        const html = document.documentElement.innerHTML;
        const wixHits = html.match(/https?:\/\/static\.wixstatic\.com\/media\/[a-f0-9_~]+\.[a-z]+/gi);
        if (wixHits) wixHits.forEach(u => urls.add(u));

        // 3) Extract URIs from JSON data in script tags
        const scripts = document.querySelectorAll('script');
        scripts.forEach(script => {
          const text = script.textContent || '';
          // Find "uri":"<hash>.<ext>" patterns using matchAll
          for (const m of text.matchAll(/"uri"\s*:\s*"([a-f0-9_~]+\.[a-z]+)"/gi)) {
            urls.add('https://static.wixstatic.com/media/' + m[1]);
          }
          // Find mediaUrl patterns
          for (const m of text.matchAll(/"mediaUrl"\s*:\s*"(https?:\/\/[^"]+)"/gi)) {
            urls.add(m[1]);
          }
        });

        // 4) Background images
        document.querySelectorAll('*').forEach(el => {
          try {
            const bg = getComputedStyle(el).backgroundImage;
            if (bg && bg !== 'none') {
              const m = bg.match(/url\(["']?([^"')]+)["']?\)/);
              if (m && m[1] && m[1].length > 30 && !m[1].includes('data:image/svg')) {
                urls.add(m[1]);
              }
            }
          } catch {}
        });

        // 5) Data attributes with image info
        document.querySelectorAll('[data-image-info], [data-bg-layers]').forEach(el => {
          try {
            const raw = el.getAttribute('data-image-info') || el.getAttribute('data-bg-layers') || '';
            const hits = raw.match(/[a-f0-9]{6}_[a-f0-9]+~?[a-z0-9]*\.[a-z]+/gi);
            if (hits) hits.forEach(u => urls.add('https://static.wixstatic.com/media/' + u));
          } catch {}
        });

        return [...urls];
      });

      console.log(`  Extracted ${extracted.length} URLs from page data`);

      // Scroll to trigger lazy network requests
      await page.evaluate(async () => {
        for (let y = 0; y < document.body.scrollHeight; y += 600) {
          window.scrollTo(0, y);
          await new Promise(r => setTimeout(r, 100));
        }
        window.scrollTo(0, 0);
      });
      await page.waitForTimeout(2000);

      console.log(`  Captured ${networkImages.size} via network`);

      // Merge all sources
      const combined = new Set([...extracted, ...networkImages]);
      for (const imgUrl of combined) {
        if (imgUrl.includes('wixstatic.com/media/') && !allImages.has(imgUrl)) {
          allImages.set(imgUrl, { page: name });
        }
      }
      console.log(`  Running total: ${allImages.size} unique images`);

    } catch (err) {
      console.error(`  Error: ${err.message}`);
    }

    await page.close();
  }

  // Deduplicate by base media ID
  const deduped = new Map();
  for (const [url, info] of allImages) {
    const idMatch = url.match(/media\/([a-f0-9_~]+\.[a-z]+)/i);
    const baseId = idMatch ? idMatch[1] : url;
    if (!deduped.has(baseId)) {
      deduped.set(baseId, { url, ...info });
    }
  }

  console.log(`\n=== Downloading ${deduped.size} unique images (deduped from ${allImages.size}) ===`);

  let downloaded = 0;
  let failed = 0;
  const perPage = {};

  for (const [baseId, info] of deduped) {
    let ext = '.jpg';
    if (baseId.includes('.png')) ext = '.png';
    else if (baseId.includes('.webp')) ext = '.webp';

    perPage[info.page] = (perPage[info.page] || 0) + 1;
    const idx = perPage[info.page];
    const filename = `${info.page}_${idx}${ext}`;
    const destPath = path.join(IMAGES_DIR, filename);

    try {
      await downloadFile(info.url, destPath);
      const stats = fs.statSync(destPath);
      if (stats.size < 1500) { fs.unlinkSync(destPath); failed++; continue; }
      console.log(`  ✓ ${filename} (${Math.round(stats.size / 1024)}KB)`);
      downloaded++;
    } catch {
      try {
        const altUrl = info.url.split('?')[0];
        await downloadFile(altUrl, destPath);
        const stats = fs.statSync(destPath);
        if (stats.size < 1500) { fs.unlinkSync(destPath); failed++; continue; }
        console.log(`  ✓ ${filename} (${Math.round(stats.size / 1024)}KB) [alt]`);
        downloaded++;
      } catch { failed++; }
    }
  }

  console.log(`\n=== DONE ===`);
  console.log(`Downloaded: ${downloaded} | Failed: ${failed}`);
  console.log(`Per page:`, perPage);
  console.log(`Output: ${IMAGES_DIR}/`);

  await browser.close();
})();
