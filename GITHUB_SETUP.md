# GitHub Upload Instructions

## Step 1: Create GitHub Repository

1. **Go to GitHub and create a new repository:**
   - Visit: https://github.com/new
   - Sign in if not already logged in

2. **Repository settings:**
   - Repository name: `auto-alt-aria-enhancer`
   - Description: `Chrome extension that automatically adds alt text to images and ARIA labels for web accessibility. Developed for UAE government websites.`
   - Visibility: ✅ **Public** (required for GitHub Pages for privacy policy)
   - ❌ Do NOT initialize with README, .gitignore, or license (we already have these)

3. **Click "Create repository"**

## Step 2: Push Your Code

After creating the repository, GitHub will show you commands. Run these in your terminal:

```bash
cd /Users/ali/Documents/codehub/plugin

# Add the remote repository (replace YOUR_USERNAME with your actual GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/auto-alt-aria-enhancer.git

# Push your code
git branch -M main
git push -u origin main
```

**Note:** You may be prompted to authenticate. Use one of these methods:
- **Personal Access Token** (recommended)
- **GitHub Desktop app**
- **SSH key**

### If you need a Personal Access Token:
1. Go to: https://github.com/settings/tokens
2. Click "Generate new token (classic)"
3. Select scopes: `repo` (full control)
4. Copy the token
5. Use it as your password when pushing

## Step 3: Enable GitHub Pages (for Privacy Policy)

1. **Go to your repository on GitHub**
   - https://github.com/YOUR_USERNAME/auto-alt-aria-enhancer

2. **Click "Settings" tab**

3. **Scroll to "Pages" section (left sidebar)**

4. **Configure Pages:**
   - Source: Deploy from a branch
   - Branch: `main`
   - Folder: `/ (root)`
   - Click "Save"

5. **Wait a few minutes, then visit:**
   - https://YOUR_USERNAME.github.io/auto-alt-aria-enhancer/PRIVACY_POLICY.md
   - This is your privacy policy URL for Chrome Web Store!

## Step 4: Update Privacy Policy with Contact Info

Edit the PRIVACY_POLICY.md file and replace:
- `[Your GitHub repo URL]` with: `https://github.com/YOUR_USERNAME/auto-alt-aria-enhancer`
- `[Your email address]` with your actual email

Then commit and push:
```bash
git add PRIVACY_POLICY.md
git commit -m "Update privacy policy with contact information"
git push
```

## Quick Reference

Your repository will be at:
- **Repo:** `https://github.com/YOUR_USERNAME/auto-alt-aria-enhancer`
- **Privacy Policy:** `https://YOUR_USERNAME.github.io/auto-alt-aria-enhancer/PRIVACY_POLICY.html` (or .md)

---

## What to do after pushing to GitHub:

✅ Repository is public and accessible
✅ Privacy policy is hosted on GitHub Pages
✅ Code is version controlled
✅ Issue tracking available
✅ Ready for Chrome Web Store submission!

Copy the privacy policy URL and use it when submitting to Chrome Web Store.
