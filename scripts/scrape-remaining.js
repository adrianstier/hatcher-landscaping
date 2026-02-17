const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const https = require('https');

const BASE_URL = 'https://www.hatchersb.com';
const OUTPUT_DIR = path.join(__dirname, 'scraped-content');
const IMAGES_DIR = path.join(OUTPUT_DIR, 'images');

const REMAINING_PAGES = [
  { slug: '/outdoorlighting', name: 'outdoor-lighting' },
  { slug: '/santabarbarawaterwiserebate', name: 'water-wise-rebate' },
  { slug: '/book-online', name: 'book-online' },
];

fs.mkdirSync(IMAGES_DIR, { recursive: true });

async function waitForWixContent(page) {
  await page.waitForLoadState('networkidle', { timeout: 30000 }).catch(() => {});
  await page.waitForTimeout(3000);
  await page.waitForSelector('[id="PAGES_CONTAINER"], [id="masterPage"]', { timeout: 15000 }).catch(() => {});
  await page.waitForTimeout(1000);
}

async function extractPageContent(page, pageName) {
  return page.evaluate((pageName) => {
    const result = {
      pageName,
      title: document.title,
      url: window.location.href,
      meta: {},
      sections: [],
      images: [],
      videos: [],
      links: [],
      forms: [],
      socialLinks: [],
      contactInfo: {},
    };

    document.querySelectorAll('meta').forEach(m => {
      const name = m.getAttribute('name') || m.getAttribute('property');
      const content = m.getAttribute('content');
      if (name && content) result.meta[name] = content;
    });

    const allSections = document.querySelectorAll('section, [data-testid], [id^="comp-"]');
    allSections.forEach((section, i) => {
      const text = section.innerText?.trim();
      if (text && text.length > 5) {
        const headings = [];
        section.querySelectorAll('h1, h2, h3, h4, h5, h6').forEach(h => {
          if (h.innerText?.trim()) headings.push({ tag: h.tagName, text: h.innerText.trim() });
        });
        const paragraphs = [];
        section.querySelectorAll('p, [data-testid*="richtext"]').forEach(p => {
          if (p.innerText?.trim()) paragraphs.push(p.innerText.trim());
        });
        const buttons = [];
        section.querySelectorAll('button, a[role="button"], [data-testid*="button"]').forEach(b => {
          if (b.innerText?.trim()) buttons.push({ text: b.innerText.trim(), href: b.href || '' });
        });
        result.sections.push({
          index: i,
          id: section.id || '',
          headings,
          paragraphs,
          buttons,
          fullText: text.substring(0, 5000),
        });
      }
    });

    if (result.sections.length < 2) {
      const body = document.querySelector('#PAGES_CONTAINER, #masterPage, body');
      if (body) result.bodyText = body.innerText?.trim()?.substring(0, 20000);
    }

    document.querySelectorAll('img').forEach(el => {
      const src = el.src || el.dataset?.src || '';
      const alt = el.alt || '';
      if (src && src.length > 10) {
        result.images.push({ src, alt, width: el.naturalWidth || el.offsetWidth, height: el.naturalHeight || el.offsetHeight });
      }
    });

    document.querySelectorAll('iframe').forEach(iframe => {
      const src = iframe.src || iframe.dataset?.src || '';
      if (src.includes('youtube') || src.includes('youtu.be') || src.includes('vimeo')) {
        result.videos.push({ src, type: 'iframe' });
      }
    });

    document.querySelectorAll('a[href]').forEach(a => {
      const href = a.href;
      const text = a.innerText?.trim();
      if (href && text) result.links.push({ href, text: text.substring(0, 200) });
    });

    const bodyText = document.body.innerText || '';
    const phoneMatch = bodyText.match(/\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}/g);
    if (phoneMatch) result.contactInfo.phones = [...new Set(phoneMatch)];
    const emailMatch = bodyText.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g);
    if (emailMatch) result.contactInfo.emails = [...new Set(emailMatch)];

    // Form fields
    document.querySelectorAll('input, textarea, select').forEach(f => {
      const label = f.getAttribute('aria-label') || f.placeholder || f.name || '';
      if (label) {
        if (!result.forms.length) result.forms.push({ fields: [] });
        result.forms[0].fields.push({ type: f.type || f.tagName.toLowerCase(), name: label, placeholder: f.placeholder || '' });
      }
    });

    return result;
  }, pageName);
}

// Download images using node https directly (bypasses Wix hotlink protection)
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
  console.log('Retrying failed pages and downloading images...\n');

  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
  });

  // Scrape remaining pages
  for (const { slug, name } of REMAINING_PAGES) {
    const url = BASE_URL + slug;
    console.log('\n=== Scraping: ' + name + ' (' + url + ') ===');
    const page = await context.newPage();
    try {
      await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 45000 });
      await waitForWixContent(page);

      const screenshotDir = path.join(OUTPUT_DIR, 'screenshots');
      fs.mkdirSync(screenshotDir, { recursive: true });
      await page.screenshot({ path: path.join(screenshotDir, name + '.png'), fullPage: true });

      const content = await extractPageContent(page, name);
      fs.writeFileSync(path.join(OUTPUT_DIR, name + '.json'), JSON.stringify(content, null, 2));

      console.log('  Title: ' + content.title);
      console.log('  Sections: ' + content.sections.length);
      console.log('  Images: ' + content.images.length);
      console.log('  Links: ' + content.links.length);
      console.log('  Forms: ' + content.forms.length);

      // Print unique text content
      const uniqueTexts = new Set();
      for (const section of content.sections) {
        for (const p of section.paragraphs) {
          if (p.length > 20 && !uniqueTexts.has(p)) {
            uniqueTexts.add(p);
          }
        }
      }
      if (uniqueTexts.size > 0) {
        console.log('  Content snippets:');
        for (const t of uniqueTexts) {
          console.log('    - ' + t.substring(0, 120));
        }
      }
    } catch (err) {
      console.error('  Error: ' + err.message);
    }
    await page.close();
  }

  // Now download images - read from master-data.json to get all image URLs
  console.log('\n=== Downloading images ===');
  let masterData;
  try {
    masterData = JSON.parse(fs.readFileSync(path.join(OUTPUT_DIR, 'master-data.json'), 'utf-8'));
  } catch (e) {
    console.error('Could not read master-data.json');
    await browser.close();
    return;
  }

  const allImageUrls = new Map();
  for (const [pageName, pageData] of Object.entries(masterData.pages)) {
    if (pageName === '_brand' || !pageData?.images) continue;
    for (const img of pageData.images) {
      if (img.src && !allImageUrls.has(img.src)) {
        allImageUrls.set(img.src, { ...img, page: pageName });
      }
    }
  }

  console.log('Total unique images: ' + allImageUrls.size);

  let downloaded = 0;
  let failed = 0;
  let idx = 0;
  for (const [url, info] of allImageUrls) {
    if (idx >= 100) break;
    const safeName = (info.page + '_' + idx).replace(/[^a-z0-9_-]/gi, '_');
    // Determine extension from URL
    let ext = '.jpg';
    if (url.includes('.png')) ext = '.png';
    else if (url.includes('.webp')) ext = '.webp';
    else if (url.includes('.gif')) ext = '.gif';

    const filepath = path.join(IMAGES_DIR, safeName + ext);
    const ok = await downloadImageNode(url, filepath);
    if (ok) {
      downloaded++;
      if (downloaded % 10 === 0) console.log('  Downloaded ' + downloaded + ' images...');
    } else {
      failed++;
    }
    idx++;
  }

  console.log('\nImages downloaded: ' + downloaded + ', failed: ' + failed);
  console.log('\n=== DONE ===');

  await browser.close();
})();
