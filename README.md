# Auto Alt & ARIA Enhancer

This Chrome extension scans pages and attempts to improve accessibility by:
- Adding descriptive `alt` text to images that have an empty or missing `alt` attribute (using local heuristics).
- Adding `aria-label` to interactive elements (buttons, links, inputs) when missing.
- **NEW**: Optional integration with Vision APIs (Azure Computer Vision, Google Cloud Vision) for AI-generated image descriptions.
- **NEW**: Per-site toggle via popup (click the extension icon to enable/disable on current site).

## Background

This extension was originally developed to improve WCAG (Web Content Accessibility Guidelines) compliance for UAE government official websites, making them more accessible for people of determination. However, the extension is designed to work universally across any website, helping improve web accessibility for all users with disabilities.

## Features

### Local Heuristics (Default)
The extension uses smart heuristics to generate alt text:
- `title` attribute
- `figcaption` elements
- Nearby text content
- Image filename from URL
- Falls back to "Decorative image" when no context is found

### Vision API Integration (Optional)
Configure in Options to enable AI-powered image descriptions:
- **Azure Computer Vision**: Requires endpoint URL and subscription key
- **Google Cloud Vision**: Requires endpoint URL and Bearer token/API key

### Per-Site Control
- Click the extension icon to toggle on/off for the current site
- Badge shows ON (green) or OFF (red) status
- Changes take effect on page reload

## Installation

### Load Locally
1. Open `chrome://extensions/` in Chrome
2. Enable **Developer mode** (top-right)
3. Click **Load unpacked** and select this folder (`/Users/ali/Documents/codehub/plugin`)

### From Chrome Web Store
*(Coming soon after publishing)*

## Testing

1. Load the extension using the steps above
2. Open `test.html` in Chrome (file:/// or via local server)
3. Open DevTools Console to see `[AutoAltARIA]` debug logs
4. Inspect images and buttons to verify `alt` and `aria-label` attributes were added
5. Test dynamic content (loads after 2 seconds)

## Configuration

### Options Page
Right-click extension icon → **Options** (or visit `chrome://extensions/` and click Details → Extension options)

Configure:
- **Vision API Provider**: Azure or Google
- **Image API Endpoint**: Your API endpoint URL
- **API Key**: Your subscription key or Bearer token

Example Azure endpoint:
```
https://YOUR_REGION.api.cognitive.microsoft.com/vision/v3.2/describe
```

Example Google endpoint:
```
https://vision.googleapis.com/v1/images:annotate
```

### Popup
Click the extension icon on any page to:
- Toggle extension on/off for that site
- Quick access to Options page

## Privacy & Security

- **Default mode**: No data leaves your browser. The extension only analyzes DOM content locally.
- **With Vision API**: Images URLs are sent to the configured endpoint. Ensure you trust the provider and comply with privacy regulations (GDPR, etc.).
- The extension does not collect or transmit any usage analytics.

## Publishing to Chrome Web Store

1. Test thoroughly using `test.html` and real websites
2. Run `./package.sh` to create distribution zip
3. Visit [Chrome Web Store Developer Dashboard](https://chrome.google.com/webstore/devconsole)
4. Upload `dist/auto-alt-aria-enhancer-v1.0.0.zip`
5. Fill in:
   - Store listing (name, description, screenshots)
   - Privacy policy URL (required if using external APIs)
   - Justification for `<all_urls>` permission
6. Submit for review

## Development

### Structure
```
plugin/
├── manifest.json           # Extension manifest (MV3)
├── background.js           # Service worker for badge management
├── content/
│   └── contentScript.js    # Main content script (DOM analysis, Vision API)
├── popup/
│   ├── popup.html          # Popup UI
│   └── popup.js            # Popup logic (per-site toggle)
├── options/
│   ├── options.html        # Options page UI
│   └── options.js          # Options page logic (API config)
├── test.html               # Manual test page
├── package.sh              # Build script for Web Store
└── README.md               # This file
```

### Key Technologies
- Manifest V3 (service workers, chrome.storage.sync)
- MutationObserver for dynamic content
- Content scripts with `document_idle` timing
- Azure Computer Vision API / Google Cloud Vision API (optional)

## Roadmap

- [ ] Support for more Vision APIs (AWS Rekognition, Clarifai)
- [ ] Base64 image encoding for CORS-restricted images
- [ ] Automated testing suite
- [ ] Internationalization (i18n)
- [ ] Custom rules editor for advanced users

## Repository

GitHub: https://github.com/ali-shah/plugin

## License

MIT

## Contributing

Pull requests welcome! Please test thoroughly before submitting.

## Issues

Found a bug or have a feature request? Open an issue on GitHub: https://github.com/ali-shah/plugin/issues
