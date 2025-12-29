# Single Purpose Statement for Chrome Web Store

## SINGLE PURPOSE (Use this exact text in the Chrome Web Store submission)

**Automatically adds missing alt text to images and ARIA labels to interactive elements to improve web accessibility.**

---

## WHY THIS WORKS:

✅ Clear and narrow: Improves accessibility by adding missing attributes
✅ Easy to understand: Anyone can understand what it does
✅ Single focused goal: Make websites accessible
✅ Not trying to do multiple unrelated things
✅ All features support this one purpose:
   - Alt text generation → supports accessibility
   - ARIA labels → supports accessibility  
   - Per-site toggle → controls when accessibility features run
   - Vision API → enhances accessibility descriptions
   - MutationObserver → ensures accessibility for dynamic content

## PERMISSION JUSTIFICATIONS (Copy these when asked)

**storage:**
"Required to save user preferences including per-site enable/disable settings and optional Vision API configuration."

**activeTab:**
"Required to access the current webpage's DOM to add alt text to images and ARIA labels to interactive elements."

**host_permissions (<all_urls>):**
"Required to work on any website the user visits to improve accessibility across the entire web, as accessibility issues exist on all types of websites."
