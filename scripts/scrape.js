const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const BASE_URL = 'https://www.hatchersb.com';
const OUTPUT_DIR = path.join(__dirname, 'scraped-content');
const IMAGES_DIR = path.join(OUTPUT_DIR, 'images');

const PAGES = [
  { slug: '', name: 'homepage' },
  { slug: '/about', name: 'about' },
  { slug: '/services', name: 'services' },
  { slug: '/projects', name: 'projects' },
  { slug: '/contact', name: 'contact' },
  { slug: '/work-videos', name: 'work-videos' },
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

    // Meta tags
    document.querySelectorAll('meta').forEach(m => {
      const name = m.getAttribute('name') || m.getAttribute('property');
      const content = m.getAttribute('content');
      if (name && content) result.meta[name] = content;
    });

    // All visible text content by section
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

    // If sections didn't capture much, get all text from body
    if (result.sections.length < 2) {
      const body = document.querySelector('#PAGES_CONTAINER, #masterPage, body');
      if (body) {
        result.bodyText = body.innerText?.trim()?.substring(0, 20000);
      }
    }

    // All images
    document.querySelectorAll('img, [style*="background-image"]').forEach(el => {
      let src = '';
      let alt = '';
      if (el.tagName === 'IMG') {
        src = el.src || el.dataset?.src || '';
        alt = el.alt || '';
      } else {
        const bg = getComputedStyle(el).backgroundImage;
        if (bg && bg !== 'none') {
          src = bg.replace(/url\(["']?/, '').replace(/["']?\)/, '');
        }
      }
      if (src && !src.includes('data:image/svg') && !src.includes('data:image/gif') && src.length > 10) {
        result.images.push({ src, alt, width: el.naturalWidth || el.offsetWidth, height: el.naturalHeight || el.offsetHeight });
      }
    });

    // YouTube videos - check iframes and video elements
    document.querySelectorAll('iframe').forEach(iframe => {
      const src = iframe.src || iframe.dataset?.src || '';
      if (src.includes('youtube') || src.includes('youtu.be') || src.includes('vimeo')) {
        result.videos.push({ src, type: 'iframe', width: iframe.width, height: iframe.height });
      }
    });
    document.querySelectorAll('video').forEach(v => {
      result.videos.push({ src: v.src || v.querySelector('source')?.src || '', type: 'video' });
    });
    // Check for Wix video players
    document.querySelectorAll('[data-testid*="video"], [id*="video"], [class*="video"]').forEach(el => {
      const text = el.innerHTML;
      const ytMatch = text.match(/youtube\.com\/embed\/([a-zA-Z0-9_-]+)/);
      const ytMatch2 = text.match(/youtu\.be\/([a-zA-Z0-9_-]+)/);
      const ytMatch3 = text.match(/youtube\.com\/watch\?v=([a-zA-Z0-9_-]+)/);
      if (ytMatch) result.videos.push({ src: 'https://www.youtube.com/embed/' + ytMatch[1], type: 'youtube-embed', videoId: ytMatch[1] });
      if (ytMatch2) result.videos.push({ src: 'https://youtu.be/' + ytMatch2[1], type: 'youtube-short', videoId: ytMatch2[1] });
      if (ytMatch3) result.videos.push({ src: 'https://www.youtube.com/watch?v=' + ytMatch3[1], type: 'youtube-watch', videoId: ytMatch3[1] });
    });
    // Search entire page source for YouTube URLs
    const pageHTML = document.documentElement.innerHTML;
    const ytRegex = /(?:youtube\.com\/(?:embed\/|watch\?v=)|youtu\.be\/)([a-zA-Z0-9_-]{11})/g;
    let match;
    const foundIds = new Set();
    while ((match = ytRegex.exec(pageHTML)) !== null) {
      if (!foundIds.has(match[1])) {
        foundIds.add(match[1]);
        result.videos.push({ src: 'https://www.youtube.com/watch?v=' + match[1], type: 'found-in-source', videoId: match[1] });
      }
    }
    // Wix video URLs
    const wixVideoRegex = /video\.wixstatic\.com\/video\/([a-f0-9]+)/g;
    while ((match = wixVideoRegex.exec(pageHTML)) !== null) {
      result.videos.push({ src: 'https://video.wixstatic.com/video/' + match[1], type: 'wix-video', videoId: match[1] });
    }

    // All links
    document.querySelectorAll('a[href]').forEach(a => {
      const href = a.href;
      const text = a.innerText?.trim();
      if (href && text) {
        result.links.push({ href, text: text.substring(0, 200) });
        if (href.includes('instagram.com') || href.includes('facebook.com') ||
            href.includes('linkedin.com') || href.includes('twitter.com') ||
            href.includes('youtube.com') || href.includes('tiktok.com') ||
            href.includes('yelp.com')) {
          result.socialLinks.push({ platform: href.split('.com')[0].split('//')[1]?.replace('www.', ''), url: href });
        }
      }
    });

    // Contact info patterns
    const bodyText = document.body.innerText || '';
    const phoneMatch = bodyText.match(/\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}/g);
    if (phoneMatch) result.contactInfo.phones = [...new Set(phoneMatch)];
    const emailMatch = bodyText.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g);
    if (emailMatch) result.contactInfo.emails = [...new Set(emailMatch)];
    const addressMatch = bodyText.match(/\d+\s+[\w\s]+(?:Way|St|Ave|Blvd|Dr|Rd|Ln|Ct|Pl|Cir)[\w\s,]*\d{5}/g);
    if (addressMatch) result.contactInfo.addresses = [...new Set(addressMatch)];

    // Forms
    document.querySelectorAll('form, [role="form"]').forEach(form => {
      const fields = [];
      form.querySelectorAll('input, textarea, select').forEach(f => {
        fields.push({
          type: f.type || f.tagName.toLowerCase(),
          name: f.name || f.placeholder || f.getAttribute('aria-label') || '',
          placeholder: f.placeholder || '',
        });
      });
      if (fields.length) result.forms.push({ fields });
    });

    // Wix-specific inputs outside form tags
    document.querySelectorAll('[data-testid*="input"], [data-testid*="textarea"]').forEach(f => {
      const label = f.getAttribute('aria-label') || f.getAttribute('placeholder') || '';
      if (label) {
        if (!result.forms.length) result.forms.push({ fields: [] });
        result.forms[0].fields.push({ type: 'wix-input', name: label, placeholder: label });
      }
    });

    return result;
  }, pageName);
}

async function extractColors(page) {
  return page.evaluate(() => {
    const colors = new Set();
    const fonts = new Set();

    for (const sheet of document.styleSheets) {
      try {
        for (const rule of sheet.cssRules) {
          const text = rule.cssText;
          const hexMatches = text.match(/#[0-9a-fA-F]{3,8}\b/g);
          if (hexMatches) hexMatches.forEach(c => colors.add(c));
          const rgbMatches = text.match(/rgb\([^)]+\)/g);
          if (rgbMatches) rgbMatches.forEach(c => colors.add(c));
          const fontMatch = text.match(/font-family:\s*([^;]+)/g);
          if (fontMatch) fontMatch.forEach(f => fonts.add(f.replace('font-family:', '').trim()));
        }
      } catch (e) { /* CORS blocked stylesheets */ }
    }

    const keyElements = document.querySelectorAll('h1, h2, h3, p, a, button, nav');
    keyElements.forEach(el => {
      const s = getComputedStyle(el);
      colors.add(s.color);
      colors.add(s.backgroundColor);
      fonts.add(s.fontFamily);
    });

    return {
      colors: [...colors].filter(c => c && c !== 'transparent' && c !== 'rgba(0, 0, 0, 0)'),
      fonts: [...fonts].filter(f => f),
    };
  });
}

async function downloadImage(page, url, filename) {
  try {
    const response = await page.context().request.get(url);
    if (response.ok()) {
      const buffer = await response.body();
      const parsedUrl = new URL(url);
      const ext = path.extname(parsedUrl.pathname) || '.jpg';
      const safeName = filename.replace(/[^a-z0-9_-]/gi, '_').substring(0, 80);
      const filePath = path.join(IMAGES_DIR, safeName + ext);
      fs.writeFileSync(filePath, buffer);
      return filePath;
    }
  } catch (e) {
    console.error('  Failed to download: ' + url.substring(0, 80));
  }
  return null;
}

async function takeScreenshot(page, name) {
  const screenshotDir = path.join(OUTPUT_DIR, 'screenshots');
  fs.mkdirSync(screenshotDir, { recursive: true });
  const filePath = path.join(screenshotDir, name + '.png');
  await page.screenshot({ path: filePath, fullPage: true });
  console.log('  Screenshot saved: ' + filePath);
  return filePath;
}

(async () => {
  console.log('Starting Playwright scrape of hatchersb.com...\n');

  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
  });

  const allData = {};
  const allImages = new Map();
  const allVideos = [];

  for (const { slug, name } of PAGES) {
    const url = BASE_URL + slug;
    console.log('\n=== Scraping: ' + name + ' (' + url + ') ===');

    const page = await context.newPage();

    try {
      await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 30000 });
      await waitForWixContent(page);

      await takeScreenshot(page, name);

      const content = await extractPageContent(page, name);
      allData[name] = content;

      console.log('  Title: ' + content.title);
      console.log('  Sections: ' + content.sections.length);
      console.log('  Images: ' + content.images.length);
      console.log('  Videos: ' + content.videos.length);
      console.log('  Links: ' + content.links.length);

      for (const img of content.images) {
        if (img.src && !allImages.has(img.src)) {
          allImages.set(img.src, { ...img, foundOn: name });
        }
      }

      for (const vid of content.videos) {
        allVideos.push({ ...vid, foundOn: name });
      }

      if (name === 'homepage') {
        console.log('  Extracting brand colors and fonts...');
        const brand = await extractColors(page);
        allData['_brand'] = brand;
      }

      fs.writeFileSync(
        path.join(OUTPUT_DIR, name + '.json'),
        JSON.stringify(content, null, 2)
      );

    } catch (err) {
      console.error('  Error scraping ' + name + ': ' + err.message);
    }

    await page.close();
  }

  // Download key images
  console.log('\n=== Downloading ' + allImages.size + ' images ===');
  const page = await context.newPage();
  let imgIndex = 0;
  for (const [url, info] of allImages) {
    if (imgIndex >= 100) break;
    const filename = info.foundOn + '_' + imgIndex;
    const saved = await downloadImage(page, url, filename);
    if (saved) {
      console.log('  Saved: ' + path.basename(saved));
      info.localPath = saved;
    }
    imgIndex++;
  }
  await page.close();

  // Save master data file
  const masterData = {
    scrapedAt: new Date().toISOString(),
    baseUrl: BASE_URL,
    pages: allData,
    images: Object.fromEntries(allImages),
    videos: allVideos,
    brand: allData['_brand'] || {},
  };

  fs.writeFileSync(
    path.join(OUTPUT_DIR, 'master-data.json'),
    JSON.stringify(masterData, null, 2)
  );

  // Generate summary markdown
  let summary = '# Hatcher Landscape Construction - Full Scrape Results\n';
  summary += 'Scraped at: ' + masterData.scrapedAt + '\n\n';

  for (const { name } of PAGES) {
    const data = allData[name];
    if (!data) continue;
    summary += '---\n\n## ' + (data.title || name) + '\n';
    summary += '**URL:** ' + data.url + '\n\n';

    if (data.sections.length > 0) {
      for (const section of data.sections) {
        if (section.headings.length) {
          for (const h of section.headings) {
            const level = parseInt(h.tag.replace('H', '')) + 2;
            const hashes = '#'.repeat(Math.min(level, 6));
            summary += hashes + ' ' + h.text + '\n';
          }
        }
        if (section.paragraphs.length) {
          for (const p of section.paragraphs) {
            if (p.length > 3) summary += '\n' + p + '\n';
          }
        }
        if (section.buttons.length) {
          summary += '\n**CTAs:** ' + section.buttons.map(b => '[' + b.text + '](' + b.href + ')').join(' | ') + '\n';
        }
        summary += '\n';
      }
    } else if (data.bodyText) {
      summary += '\n' + data.bodyText + '\n\n';
    }

    if (data.videos.length) {
      summary += '### Videos Found\n';
      for (const v of data.videos) {
        summary += '- ' + v.type + ': ' + v.src + (v.videoId ? ' (ID: ' + v.videoId + ')' : '') + '\n';
      }
      summary += '\n';
    }

    if (data.contactInfo.phones?.length || data.contactInfo.emails?.length) {
      summary += '### Contact Info\n';
      if (data.contactInfo.phones) summary += '- Phone: ' + data.contactInfo.phones.join(', ') + '\n';
      if (data.contactInfo.emails) summary += '- Email: ' + data.contactInfo.emails.join(', ') + '\n';
      if (data.contactInfo.addresses) summary += '- Address: ' + data.contactInfo.addresses.join(', ') + '\n';
      summary += '\n';
    }

    if (data.socialLinks.length) {
      summary += '### Social Links\n';
      for (const s of data.socialLinks) {
        summary += '- ' + s.platform + ': ' + s.url + '\n';
      }
      summary += '\n';
    }
  }

  if (allVideos.length) {
    summary += '---\n\n## All Videos Found\n';
    const unique = [...new Map(allVideos.map(v => [v.src, v])).values()];
    for (const v of unique) {
      summary += '- **' + v.type + '** (found on ' + v.foundOn + '): ' + v.src + '\n';
    }
    summary += '\n';
  }

  summary += '---\n\n## Images Summary\n';
  summary += 'Total unique images found: ' + allImages.size + '\n\n';

  if (allData['_brand']) {
    summary += '---\n\n## Brand Assets\n';
    summary += '### Colors Found\n';
    const topColors = allData['_brand'].colors?.slice(0, 30) || [];
    for (const c of topColors) summary += '- `' + c + '`\n';
    summary += '\n### Fonts Found\n';
    const topFonts = allData['_brand'].fonts?.slice(0, 15) || [];
    for (const f of topFonts) summary += '- ' + f + '\n';
  }

  fs.writeFileSync(path.join(OUTPUT_DIR, 'full-scrape-results.md'), summary);

  console.log('\n=== DONE ===');
  console.log('Results saved to ' + OUTPUT_DIR + '/');
  console.log('  - full-scrape-results.md (human-readable summary)');
  console.log('  - master-data.json (complete structured data)');
  console.log('  - screenshots/ (full-page screenshots of each page)');
  console.log('  - images/ (downloaded images)');
  console.log('  - *.json (individual page data)');

  await browser.close();
})();
