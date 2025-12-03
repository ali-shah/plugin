// Auto Alt & ARIA Enhancer - content script
// Runs at document_idle, scans page for images with empty/missing alt
// and for interactive elements missing aria-labels. Uses heuristics
// (title, surrounding text, filename) to generate accessible names.

(function () {
  const TAG = '[AutoAltARIA]';

  function debug(...args) {
    try { console.debug(TAG, ...args); } catch (e) {}
  }

  function filenameFromSrc(src) {
    if (!src) return '';
    try {
      const u = new URL(src, location.href);
      let name = u.pathname.split('/').filter(Boolean).pop() || u.hostname;
      name = decodeURIComponent(name).replace(/[_\-]+/g, ' ');
      // strip extension
      name = name.replace(/\.[a-z0-9]{1,6}$/i, '');
      return name.trim();
    } catch (e) {
      return '';
    }
  }

  function findClosestText(node) {
    // Look for nearby textual cues: figcaption, aria-describedby, and surrounding headings
    if (!node) return '';
    // figcaption
    const fig = node.closest && node.closest('figure');
    if (fig) {
      const fc = fig.querySelector('figcaption');
      if (fc && fc.textContent.trim()) return fc.textContent.trim();
    }
    // aria-describedby
    const describedId = node.getAttribute && node.getAttribute('aria-describedby');
    if (describedId) {
      const desc = document.getElementById(describedId);
      if (desc && desc.textContent.trim()) return desc.textContent.trim();
    }
    // Find the closest heading (h1-h6) by traversing up and looking at previous siblings
    const MAX_DIST = 5;
    let el = node.parentElement;
    for (let i = 0; i < MAX_DIST && el; i++) {
      // Check if current element or its previous siblings contain a heading
      let sibling = el;
      while (sibling) {
        if (sibling.nodeType === Node.ELEMENT_NODE) {
          const tag = sibling.tagName;
          if (/^H[1-6]$/.test(tag) && sibling.textContent.trim()) {
            return sibling.textContent.trim();
          }
          // Check for headings inside this sibling
          const heading = sibling.querySelector && sibling.querySelector('h1, h2, h3, h4, h5, h6');
          if (heading && heading.textContent.trim()) {
            return heading.textContent.trim();
          }
        }
        sibling = sibling.previousElementSibling;
      }
      el = el.parentElement;
    }
    return '';
  }

  async function callVisionAPI(imgSrc) {
    try {
      const settings = await chrome.storage.sync.get({ apiEndpoint: '', apiKey: '', visionProvider: 'azure' });
      if (!settings.apiEndpoint) return null;

      const endpoint = settings.apiEndpoint;
      const apiKey = settings.apiKey || '';
      const provider = settings.visionProvider || 'azure';

      let body, headers;
      if (provider === 'azure') {
        // Azure Computer Vision expects JSON with url field
        body = JSON.stringify({ url: imgSrc });
        headers = {
          'Content-Type': 'application/json',
          'Ocp-Apim-Subscription-Key': apiKey
        };
      } else if (provider === 'google') {
        // Google Cloud Vision expects base64 image in requests array
        // For simplicity, send URL directly (in production you'd fetch and encode)
        body = JSON.stringify({
          requests: [{
            image: { source: { imageUri: imgSrc } },
            features: [{ type: 'LABEL_DETECTION', maxResults: 5 }]
          }]
        });
        headers = {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${apiKey}`
        };
      } else {
        return null;
      }

      const resp = await fetch(endpoint, {
        method: 'POST',
        headers,
        body
      });

      if (!resp.ok) {
        debug('Vision API error', resp.status, await resp.text());
        return null;
      }

      const data = await resp.json();
      if (provider === 'azure') {
        // Azure returns { description: { captions: [{text: '...'}] } }
        if (data.description && data.description.captions && data.description.captions[0]) {
          return data.description.captions[0].text;
        }
      } else if (provider === 'google') {
        // Google returns { responses: [{ labelAnnotations: [{description: '...'}] }] }
        if (data.responses && data.responses[0] && data.responses[0].labelAnnotations) {
          const labels = data.responses[0].labelAnnotations.map(l => l.description).slice(0, 3).join(', ');
          return labels;
        }
      }
      return null;
    } catch (e) {
      debug('callVisionAPI error', e);
      return null;
    }
  }

  async function generateAltForImage(img) {
    try {
      const currentAlt = img.getAttribute('alt');
      if (currentAlt && currentAlt.trim()) return null; // already present

      // Check if extension is enabled for this site
      const hostname = location.hostname;
      const { disabledSites = [] } = await chrome.storage.sync.get({ disabledSites: [] });
      if (disabledSites.includes(hostname)) return null;

      const candidates = [];
      if (img.getAttribute('aria-label')) candidates.push(img.getAttribute('aria-label'));
      if (img.title) candidates.push(img.title);
      const closest = findClosestText(img);
      if (closest) candidates.push(closest);
      const fname = filenameFromSrc(img.currentSrc || img.src || '');
      if (fname) candidates.push(fname);

      const chosen = candidates.find(c => c && c.trim());
      if (chosen) return chosen.trim();

      // Try Vision API if configured
      const imgSrc = img.currentSrc || img.src;
      if (imgSrc && (imgSrc.startsWith('http://') || imgSrc.startsWith('https://'))) {
        const visionAlt = await callVisionAPI(imgSrc);
        if (visionAlt) return visionAlt;
      }

      // If nothing else, mark as decorative to avoid confusing screen readers
      return 'Decorative image';
    } catch (e) {
      debug('generateAltForImage error', e);
      return null;
    }
  }

  function ensureAriaForInteractive(el) {
    try {
      if (!el || !(el instanceof HTMLElement)) return;
      const tag = el.tagName.toLowerCase();
      const role = el.getAttribute('role');
      // don't override if aria-label already exists
      if (el.hasAttribute('aria-label')) return;

      // Buttons and links
      if (tag === 'button' || (tag === 'a' && el.hasAttribute('href')) || el.getAttribute('role') === 'button') {
        const text = el.textContent && el.textContent.trim();
        if (text) {
          el.setAttribute('aria-label', text);
          return;
        }
        if (el.title) { el.setAttribute('aria-label', el.title); return; }
        // if it has an image with alt
        const img = el.querySelector && el.querySelector('img[alt]');
        if (img && img.getAttribute('alt')) { el.setAttribute('aria-label', img.getAttribute('alt')); return; }
        // fallback: role-based generic label
        if (tag === 'button' || role === 'button') el.setAttribute('aria-label', 'Button');
      }

      // Inputs (text, search, checkbox, radio)
      if (tag === 'input' || tag === 'textarea' || tag === 'select') {
        const type = el.getAttribute('type') || '';
        // if associated <label for=> exists, use it
        const id = el.id;
        if (id) {
          const lab = document.querySelector('label[for="' + id + '"]');
          if (lab && lab.textContent.trim()) { el.setAttribute('aria-label', lab.textContent.trim()); return; }
        }
        // placeholder
        if (el.placeholder && el.placeholder.trim()) { el.setAttribute('aria-label', el.placeholder.trim()); return; }
        if (type === 'checkbox' || type === 'radio') {
          // try to find nearby label
          const lab = el.closest && el.closest('label');
          if (lab && lab.textContent.trim()) { el.setAttribute('aria-label', lab.textContent.trim()); return; }
        }
      }
    } catch (e) { debug('ensureAriaForInteractive error', e); }
  }

  async function processImage(img) {
    try {
      if (!(img instanceof HTMLImageElement)) return;
      const alt = img.getAttribute('alt');
      if (alt && alt.trim()) return;
      const generated = await generateAltForImage(img);
      if (generated) {
        img.setAttribute('alt', generated);
        debug('Set alt for image', img.src, '->', generated);
      }
    } catch (e) { debug('processImage', e); }
  }

  function processInteractive(el) {
    try {
      ensureAriaForInteractive(el);
    } catch (e) { debug('processInteractive', e); }
  }

  function scanInitial() {
    try {
      const imgs = Array.from(document.getElementsByTagName('img'));
      imgs.forEach(img => processImage(img));

      const interactive = Array.from(document.querySelectorAll('button, a[href], input, textarea, select'));
      interactive.forEach(el => processInteractive(el));
    } catch (e) { debug('scanInitial', e); }
  }

  function setupObserver() {
    const mo = new MutationObserver(muts => {
      for (const m of muts) {
        if (m.type === 'childList') {
          m.addedNodes.forEach(node => {
            if (node.nodeType !== Node.ELEMENT_NODE) return;
            const el = node;
            if (el.tagName === 'IMG') processImage(el);
            // images inside subtree
            el.querySelectorAll && el.querySelectorAll('img').forEach(i => processImage(i));
            // interactive elements
            if (['BUTTON','A','INPUT','TEXTAREA','SELECT'].includes(el.tagName)) processInteractive(el);
            el.querySelectorAll && el.querySelectorAll('button, a[href], input, textarea, select').forEach(e => processInteractive(e));
          });
        } else if (m.type === 'attributes') {
          const target = m.target;
          if (target && target.tagName === 'IMG' && (m.attributeName === 'src' || m.attributeName === 'data-src')) {
            processImage(target);
          }
        }
      }
    });

    mo.observe(document.documentElement || document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['src', 'data-src', 'alt'] });
  }

  // Delay initial scan slightly to allow initial content to settle
  try {
    if (document.readyState === 'complete' || document.readyState === 'interactive') {
      setTimeout(() => { scanInitial(); setupObserver(); }, 300);
    } else {
      window.addEventListener('DOMContentLoaded', () => { setTimeout(() => { scanInitial(); setupObserver(); }, 200); });
    }
  } catch (e) { debug('init error', e); }

})();
