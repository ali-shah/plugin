#!/bin/bash
# Package the extension for Chrome Web Store

VERSION="1.0.0"
OUTPUT_DIR="./dist"
ZIP_NAME="auto-alt-aria-enhancer-v${VERSION}.zip"

echo "Packaging Auto Alt & ARIA Enhancer v${VERSION}..."

# Create dist directory if it doesn't exist
mkdir -p "$OUTPUT_DIR"

# Remove old zip if exists
rm -f "$OUTPUT_DIR/$ZIP_NAME"

# Create zip excluding unnecessary files
zip -r "$OUTPUT_DIR/$ZIP_NAME" . \
  -x "*.git*" \
  -x "*.DS_Store" \
  -x "node_modules/*" \
  -x "dist/*" \
  -x "test.html" \
  -x "package.sh" \
  -x "icons/icon.svg" \
  -x "*.md"

echo "✓ Package created: $OUTPUT_DIR/$ZIP_NAME"
echo ""
echo "Next steps:"
echo "1. Test the extension thoroughly"
echo "2. Visit https://chrome.google.com/webstore/devconsole"
echo "3. Upload $ZIP_NAME"
echo "4. Fill in store listing details, screenshots, and privacy policy"
