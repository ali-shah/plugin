# Chrome Web Store Publishing Guide

## Prerequisites Completed ✓
- Extension packaged: `dist/auto-alt-aria-enhancer-v1.0.0.zip`
- Icons ready (16x16, 32x32, 48x48, 128x128)
- Manifest v3 compliant

## Step 1: Create Chrome Web Store Developer Account

1. **Visit the Chrome Web Store Developer Dashboard**
   - Go to: https://chrome.google.com/webstore/devconsole
   - Sign in with your Google account

2. **Pay the one-time registration fee**
   - Fee: $5 USD (one-time payment)
   - Required to publish extensions
   - Accept developer agreement

## Step 2: Prepare Required Materials

### A. Screenshots (Required - at least 1, up to 5)
You need to take screenshots of your extension in action:
- **Recommended size**: 1280x800 or 640x400
- **Show**: 
  - Extension popup with toggle
  - Options page with API settings
  - Before/After comparison of images with alt text
  - Extension icon in Chrome toolbar

**Quick way to create screenshots:**
1. Load the extension in Chrome (`chrome://extensions`)
2. Visit a website with images
3. Open DevTools to show alt attributes being added
4. Take screenshot (Cmd+Shift+4 on Mac)

### B. Store Listing Description

**Short description (132 characters max):**
```
Automatically adds alt text to images and ARIA labels for accessibility. Developed for UAE government websites, works everywhere.
```

**Detailed description:**
```
Auto Alt & ARIA Enhancer improves web accessibility by automatically adding descriptive alt text to images and ARIA labels to interactive elements.

🎯 KEY FEATURES:
• Automatically detects images missing alt text
• Adds descriptive alt text using smart heuristics (headings, captions, filenames)
• Adds ARIA labels to buttons, links, and form inputs
• Optional AI-powered descriptions (Azure/Google Vision API)
• Per-site on/off toggle
• Works on any website

🌍 BACKGROUND:
Originally developed to improve WCAG compliance for UAE government websites to better serve people of determination (users with disabilities). Now available for everyone to make the web more accessible.

🔧 HOW IT WORKS:
The extension scans web pages and intelligently generates alt text by:
- Analyzing nearby headings (h1-h6)
- Reading figcaptions and aria-describedby attributes
- Extracting meaningful text from image filenames
- Optionally connecting to Vision APIs for AI-generated descriptions

🔒 PRIVACY:
- Default mode: 100% local processing, no data leaves your browser
- Optional API mode: Only sends image URLs to your configured endpoint
- No analytics, no tracking, no data collection

⚙️ CONFIGURATION:
- Click extension icon to enable/disable per site
- Options page to configure optional Vision API integration
- Supports Azure Computer Vision and Google Cloud Vision

📋 PERMISSIONS:
- storage: Save your settings and disabled sites list
- activeTab: Access current tab to modify accessibility attributes
- <all_urls>: Work on any website you visit

Perfect for:
✓ Web accessibility advocates
✓ Government agencies
✓ Content editors ensuring WCAG compliance
✓ Users who care about inclusive web experiences
```

### C. Privacy Policy (REQUIRED)

Create a simple privacy policy page. Here's a template:

**File: PRIVACY_POLICY.md**

### D. Promotional Images (Optional but recommended)

**Small tile**: 440x280 pixels (shown in Chrome Web Store)

## Step 3: Upload Extension

1. **In Developer Dashboard, click "New Item"**

2. **Upload the zip file**
   - Upload: `dist/auto-alt-aria-enhancer-v1.0.0.zip`

3. **Fill in Store Listing:**

   **Product Details:**
   - Language: English (United States)
   - Extension name: `Auto Alt & ARIA Enhancer`
   - Short description: (see above)
   - Detailed description: (see above)
   - Category: `Accessibility`
   
   **Graphic Assets:**
   - Upload icon-128.png as main icon
   - Upload 1-5 screenshots (1280x800 recommended)
   - Upload 440x280 promotional tile (optional)
   
   **Privacy:**
   - Privacy policy URL: (host PRIVACY_POLICY.md on GitHub Pages or your site)
   - Single purpose: "Improve web accessibility by adding alt text and ARIA labels"
   - Permission justifications:
     - `storage`: "Store user preferences and per-site enable/disable settings"
     - `activeTab`: "Access current webpage to add alt text and ARIA attributes"
     - `<all_urls>`: "Work on any website the user visits to improve accessibility"

4. **Distribution:**
   - Visibility: `Public`
   - Regions: Select all or specific countries

5. **Submit for Review**
   - Review time: Usually 1-3 business days
   - You'll receive email notifications

## Step 4: After Submission

**While waiting for review:**
1. Test the extension thoroughly on various websites
2. Create GitHub repository for issue tracking
3. Prepare update documentation

**Once approved:**
- Extension will be live on Chrome Web Store
- Share the store URL
- Monitor reviews and respond to user feedback

## Common Rejection Reasons to Avoid

✓ We've already addressed these:
- ✓ Single purpose clearly stated
- ✓ Minimal permissions requested
- ✓ Privacy policy prepared
- ✓ Manifest V3 compliant
- ✓ No obfuscated code
- ✓ Icons in all required sizes

## Quick Checklist

- [ ] Create Chrome Web Store developer account ($5)
- [ ] Take 1-5 screenshots of extension in use
- [ ] Host privacy policy online (GitHub Pages is free)
- [ ] Upload extension zip file
- [ ] Fill in all store listing fields
- [ ] Provide permission justifications
- [ ] Submit for review
- [ ] Wait 1-3 business days for approval

## Need Help?

**If rejected:**
- Check email for specific reasons
- Fix issues mentioned
- Re-upload updated version

**For support:**
- Chrome Web Store help: https://support.google.com/chrome_webstore/
- Developer documentation: https://developer.chrome.com/docs/webstore/

---

Your extension is ready to publish! The package is in `dist/auto-alt-aria-enhancer-v1.0.0.zip`
