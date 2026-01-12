# Moving Test Website to Separate Project

## Overview

This guide explains how to move the test-website to a completely separate project and push it to GitHub for GitHub Pages hosting.

## Current Status

✅ **Cleaned from main project:**
- Removed `test-website` service from `docker-compose.yml`
- Removed `docker-compose.test-website.yml` from root
- Removed `start_test_website.sh` from root

✅ **Ready to move:**
- Complete test-website directory with all files
- 6 HTML pages (4,052 lines)
- Full documentation (5 markdown files)
- Docker configuration (for optional local testing)
- All assets (CSS, JS)

## Step 1: Create New Project Directory

```bash
# Navigate to your projects folder (NOT inside agent_flow)
cd ~/Documents/code_tests/
# or wherever you keep projects

# Create new directory
mkdir velocity-test-website
cd velocity-test-website
```

## Step 2: Move Files

```bash
# Copy all files from test-website to new location
cp -R ~/Documents/code_tests/agent_flow/test-website/* .

# Verify files copied
ls -la
```

You should see:
- 6 HTML files (index.html, services.html, etc.)
- styles.css
- script.js
- 5 documentation files (.md)
- Docker files (optional, for local testing)

## Step 3: Initialize Git Repository

```bash
# Initialize git
git init

# Create .gitignore for GitHub Pages (minimal)
cat > .gitignore << 'EOF'
# OS files
.DS_Store
.DS_Store?
._*
.Spotlight-V100
.Trashes
ehthumbs.db
Thumbs.db
desktop.ini

# Editor files
.vscode/
.idea/
*.swp
*.swo
*~

# Logs
*.log

# Optional: Exclude Docker files if you don't want them in GitHub
# Dockerfile
# docker-compose*.yml
# nginx.conf
# start_web.sh
# DOCKER_README.md
EOF

# Stage all files
git add .

# Create initial commit
git commit -m "Initial commit: Velocity Digital Solutions test website

- 6 comprehensive HTML pages for extraction testing
- 26 categories of scraping challenges
- Complete documentation
- Docker setup (optional)
- Ready for GitHub Pages deployment"
```

## Step 4: Push to GitHub

```bash
# Add GitHub remote
git remote add origin git@github.com:Dan-paull/test-website.git

# Set main as default branch
git branch -M main

# Push to GitHub
git push -u origin main
```

## Step 5: Enable GitHub Pages

### Via GitHub Web Interface:

1. Go to https://github.com/Dan-paull/test-website
2. Click **Settings**
3. Scroll to **Pages** (left sidebar)
4. Under **Source**, select **main** branch
5. Select **/ (root)** folder
6. Click **Save**

GitHub will build and deploy your site automatically.

Your site will be available at:
```
https://dan-paull.github.io/test-website/
```

### Pages Configuration

GitHub Pages will automatically serve:
- Main page: `https://dan-paull.github.io/test-website/`
- Advanced: `https://dan-paull.github.io/test-website/advanced-features.html`
- Services: `https://dan-paull.github.io/test-website/services.html`
- etc.

## Step 6: Create README for GitHub (Optional)

Create a GitHub-friendly README:

```bash
cat > README-GITHUB.md << 'EOF'
# Velocity Digital Solutions - Test Website

## 🎯 Purpose

Comprehensive test website for evaluating web scraping and content extraction systems.

## 🌐 Live Demo

Visit: [https://dan-paull.github.io/test-website/](https://dan-paull.github.io/test-website/)

## 📄 Pages

- [Home](https://dan-paull.github.io/test-website/)
- [Advanced Features](https://dan-paull.github.io/test-website/advanced-features.html) - **The Nightmare Page**
- [Services](https://dan-paull.github.io/test-website/services.html)
- [Contact](https://dan-paull.github.io/test-website/contact.html)
- [About](https://dan-paull.github.io/test-website/about.html)
- [Blog](https://dan-paull.github.io/test-website/blog.html)

## 🔥 Features

26 categories of scraping challenges:
- iframes
- Shadow DOM
- CSS pseudo-elements
- JSON-LD
- SVG text
- And 21 more...

See [README.md](README.md) for complete documentation.

## 📚 Documentation

- [Complete Documentation](README.md)
- [Quick Start](QUICKSTART.md)
- [Testing Checklist](SCRAPING_CHALLENGE_CHECKLIST.md)
- [Edge Cases Analysis](EDGE_CASES_ANALYSIS.md)

## 🐳 Local Testing with Docker

```bash
docker run -d -p 8080:80 $(docker build -q .)
open http://localhost:8080
```

See [DOCKER_README.md](DOCKER_README.md) for details.

## 📊 Difficulty

⭐⭐⭐⭐⭐ (Maximum)

## 🎓 Use Cases

- Benchmark scraping systems
- Test extraction accuracy
- Train developers on web scraping challenges
- Validate data collection pipelines

---

**Created**: January 2026
**Maintained by**: Test Infrastructure Team
EOF

git add README-GITHUB.md
git commit -m "Add GitHub-friendly README"
git push
```

## Step 7: Clean Up Original (Optional)

After verifying everything works on GitHub:

```bash
# Remove test-website from agent_flow project
cd ~/Documents/code_tests/agent_flow
rm -rf test-website

# Commit the removal
git add -u
git commit -m "Remove test-website (moved to separate repository)"
git push
```

## Using GitHub Pages URL in Your App

Once deployed, you can use the GitHub Pages URL in your extraction pipeline:

```python
# In your backend
test_url = "https://dan-paull.github.io/test-website/advanced-features.html"
response = requests.get(test_url)
```

## Benefits of Separate Repository

✅ **Clean separation** - Test site not part of main app
✅ **Proper domain** - GitHub Pages provides valid URL
✅ **Public hosting** - Accessible from anywhere
✅ **Version control** - Independent versioning
✅ **Easy sharing** - Share URL with testers
✅ **No validation issues** - Valid domain format

## GitHub Pages Features

✅ **Free hosting** - No cost
✅ **HTTPS enabled** - Secure by default
✅ **Custom domain** - Can add custom domain if needed
✅ **Automatic builds** - Deploys on git push
✅ **Jekyll support** - Static site generator (optional)

## Optional: Custom Domain

If you want a custom domain instead of `*.github.io`:

1. Buy domain (e.g., `velocity-test.com`)
2. In GitHub Settings > Pages > Custom domain
3. Enter your domain
4. Configure DNS (add CNAME record)

See: https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site

## Troubleshooting

### Site not loading after enabling Pages

- Wait 1-2 minutes for first build
- Check Actions tab for build status
- Ensure index.html is in root directory

### 404 errors

- Verify branch is set to `main` in Pages settings
- Check file names are correct (case-sensitive)
- Ensure files are committed and pushed

### CSS/JS not loading

- Check file paths in HTML (should be relative)
- Verify files are in repository
- Check browser console for errors

## Files Included in Test Website

### HTML Pages (6)
- index.html
- services.html
- contact.html
- about.html
- blog.html
- advanced-features.html ⚠️

### Assets
- styles.css
- script.js

### Documentation (5)
- README.md
- QUICKSTART.md
- SCRAPING_CHALLENGE_CHECKLIST.md
- EDGE_CASES_ANALYSIS.md
- FINAL_SUMMARY.md

### Docker (Optional)
- Dockerfile
- docker-compose.yml
- nginx.conf
- start_web.sh
- DOCKER_README.md
- USAGE.md

---

## Summary

1. ✅ Create new directory outside agent_flow
2. ✅ Copy test-website files
3. ✅ Initialize git repo
4. ✅ Push to GitHub
5. ✅ Enable GitHub Pages
6. ✅ Use `https://dan-paull.github.io/test-website/` URL

**Result**: Clean separation, valid domain, public hosting, no validation errors!
