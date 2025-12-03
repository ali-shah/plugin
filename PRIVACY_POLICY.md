# Privacy Policy for Auto Alt & ARIA Enhancer

**Last Updated: December 3, 2025**

## Overview
Auto Alt & ARIA Enhancer is a Chrome extension designed to improve web accessibility by automatically adding descriptive alt text to images and ARIA labels to interactive elements.

## Data Collection
**We do NOT collect, store, or transmit any personal data or browsing information.**

### What the Extension Does:
- Analyzes web page content locally in your browser
- Adds alt text and ARIA labels to HTML elements
- Stores your preferences (enabled/disabled sites, API settings) locally using Chrome's storage API

### Data Storage:
- **Local Only**: All settings are stored locally in your browser using `chrome.storage.sync`
- **No External Servers**: We do not operate any servers or databases
- **No Analytics**: We do not use any analytics or tracking services
- **No Cookies**: The extension does not set or use cookies

## Optional Vision API Integration

If you choose to configure an external Vision API (Azure Computer Vision or Google Cloud Vision) in the extension's Options page:

- **Image URLs** may be sent to your configured API endpoint
- You are responsible for understanding and agreeing to the privacy policy of the API provider you choose
- This feature is **optional** and disabled by default
- The extension will work fully without any external API

## Permissions Explained

### storage
- **Purpose**: Save your settings, disabled sites list, and optional API configuration
- **Data**: Stored locally on your device, synced across your Chrome browsers if sync is enabled

### activeTab
- **Purpose**: Access the current webpage to add alt text and ARIA attributes
- **Scope**: Only the tab you're actively viewing

### <all_urls>
- **Purpose**: Allow the extension to work on any website you visit
- **Usage**: Required to analyze and improve accessibility on all websites

## Third-Party Services
We do not share any data with third parties. If you configure an external Vision API, data sharing is between you and that service provider directly.

## Children's Privacy
This extension does not knowingly collect any information from children under 13 years of age.

## Changes to Privacy Policy
We may update this privacy policy from time to time. Any changes will be posted with an updated "Last Updated" date.

## Contact
For questions about this privacy policy or the extension:
- Create an issue on GitHub: https://github.com/ali-shah/plugin
- Email: Contact via GitHub Issues

## Compliance
This extension was developed with accessibility and privacy in mind, originally for UAE government websites to assist people of determination.

---

**Summary**: This extension processes everything locally. We don't collect, store, or transmit your data. Your privacy is fully protected.
