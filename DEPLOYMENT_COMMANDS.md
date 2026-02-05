# Quick Deployment Commands

Copy and paste these commands to quickly set up and deploy your portfolio.

## Table of Contents

- [Local Setup](#local-setup)
- [GitHub Setup](#github-setup)
- [Vercel Deployment](#vercel-deployment)
- [Netlify Deployment](#netlify-deployment)
- [GitHub Pages Deployment](#github-pages-deployment)
- [Ongoing Maintenance](#ongoing-maintenance)

## Local Setup

### Install Dependencies

```bash
npm install
```

### Start Development Server

```bash
npm run dev
```

### Check for Errors

```bash
npm run check
```

### Format Code

```bash
npm run format
```

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## GitHub Setup

### Configure Git (First Time Only)

```bash
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"
```

### Initialize Repository

```bash
cd geetha-portfolio
git init
git add .
git commit -m "Initial portfolio setup"
```

### Add Remote Repository

Replace `YOUR_USERNAME` and `REPO_NAME`:

```bash
git remote add origin https://github.com/YOUR_USERNAME/REPO_NAME.git
git branch -M main
git push -u origin main
```

### Verify Remote

```bash
git remote -v
```

## Vercel Deployment

### Option 1: Via Web Dashboard (Easiest)

1. Go to [vercel.com](https://vercel.com)
2. Sign in with GitHub
3. Click "Add New..." → "Project"
4. Select your repository
5. Click "Deploy"

### Option 2: Via Vercel CLI

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel

# Deploy to production
vercel --prod
```

### Redeploy After Changes

```bash
git add .
git commit -m "Update portfolio"
git push
# Vercel automatically redeploys
```

## Netlify Deployment

### Option 1: Via Web Dashboard (Easiest)

1. Go to [netlify.com](https://netlify.com)
2. Sign in with GitHub
3. Click "Add new site" → "Import an existing project"
4. Select your repository
5. Configure build settings:
   - Build command: `npm run build`
   - Publish directory: `dist`
6. Click "Deploy site"

### Option 2: Via Netlify CLI

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Deploy
netlify deploy

# Deploy to production
netlify deploy --prod
```

### Redeploy After Changes

```bash
git add .
git commit -m "Update portfolio"
git push
# Netlify automatically redeploys
```

## GitHub Pages Deployment

### Step 1: Update Configuration

```bash
# Edit vite.config.ts and add:
# base: '/geetha-portfolio/',
```

### Step 2: Create Deployment Workflow

Create `.github/workflows/deploy.yml`:

```bash
mkdir -p .github/workflows
cat > .github/workflows/deploy.yml << 'EOF'
name: Deploy to GitHub Pages

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: 18
      - run: npm install
      - run: npm run build
      - uses: peaceiris/actions-gh-pages@v3
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./dist
EOF
```

### Step 3: Push Changes

```bash
git add .github/workflows/deploy.yml vite.config.ts
git commit -m "Add GitHub Pages deployment"
git push
```

### Step 4: Enable GitHub Pages

1. Go to your repository on GitHub
2. Click "Settings"
3. Scroll to "Pages"
4. Select `gh-pages` branch
5. Click "Save"

Your site will be at: `https://YOUR_USERNAME.github.io/geetha-portfolio`

## Ongoing Maintenance

### Update Portfolio Content

```bash
# Make changes to client/src/pages/Home.tsx
# Then commit and push:
git add .
git commit -m "Update experience and projects"
git push
```

### Update Dependencies

```bash
# Check for outdated packages
npm outdated

# Update all packages
npm update

# Update specific package
npm install package-name@latest

# Commit changes
git add package.json package-lock.json
git commit -m "Update dependencies"
git push
```

### Check for Issues

```bash
# Type checking
npm run check

# Format code
npm run format

# Build test
npm run build
```

### View Deployment Status

**Vercel:**
```bash
vercel status
```

**Netlify:**
```bash
netlify status
```

**GitHub Pages:**
- Go to your repository
- Click "Actions" tab
- Check workflow status

## Troubleshooting Commands

### Clear npm Cache

```bash
npm cache clean --force
```

### Reinstall Dependencies

```bash
rm -rf node_modules package-lock.json
npm install
```

### Check Node Version

```bash
node --version
npm --version
```

### Update Node

```bash
# Via Node Version Manager (nvm)
nvm install 18
nvm use 18
```

### View Git Log

```bash
git log --oneline
```

### Undo Last Commit

```bash
git reset --soft HEAD~1
```

### Check Git Status

```bash
git status
```

## Custom Domain Commands

### For Vercel

```bash
vercel domains add your-domain.com
```

### For Netlify

```bash
netlify domains add your-domain.com
```

## Performance Checks

### Check Build Size

```bash
npm run build
# Check the output for size information
```

### List Installed Packages

```bash
npm list
```

### Check Package Sizes

```bash
npm install -g npm-check-updates
npm-check-updates
```

## Useful Git Commands

### Clone Repository

```bash
git clone https://github.com/YOUR_USERNAME/REPO_NAME.git
cd REPO_NAME
```

### Create New Branch

```bash
git checkout -b feature/my-feature
```

### Switch Branch

```bash
git checkout main
```

### Merge Branch

```bash
git checkout main
git merge feature/my-feature
```

### Delete Branch

```bash
git branch -d feature/my-feature
```

### View Branches

```bash
git branch -a
```

### Stash Changes

```bash
git stash
```

### Apply Stashed Changes

```bash
git stash pop
```

## Quick Start Template

Use this sequence to set up everything from scratch:

```bash
# 1. Navigate to project
cd geetha-portfolio

# 2. Install dependencies
npm install

# 3. Test locally
npm run dev
# Visit http://localhost:3000
# Press Ctrl+C to stop

# 4. Initialize Git
git init
git add .
git commit -m "Initial portfolio setup"

# 5. Add remote (replace YOUR_USERNAME and REPO_NAME)
git remote add origin https://github.com/YOUR_USERNAME/REPO_NAME.git
git branch -M main
git push -u origin main

# 6. Deploy to Vercel
npm install -g vercel
vercel --prod

# 7. Your portfolio is live!
# Visit the URL provided by Vercel
```

## Continuous Deployment Workflow

After initial setup, use this for updates:

```bash
# 1. Make changes to your portfolio
# Edit client/src/pages/Home.tsx or other files

# 2. Test locally
npm run dev

# 3. Commit changes
git add .
git commit -m "Update portfolio with new project"

# 4. Push to GitHub
git push

# 5. Automatic deployment happens!
# Check your platform's dashboard to confirm
```

## Environment Variables

### Create .env.local

```bash
cat > .env.local << 'EOF'
VITE_API_URL=http://localhost:3001
VITE_APP_NAME=My Portfolio
EOF
```

### Add to .gitignore

```bash
echo ".env.local" >> .gitignore
git add .gitignore
git commit -m "Add .env.local to gitignore"
git push
```

## Monitoring Commands

### Check Vercel Deployments

```bash
vercel list
```

### View Netlify Deploys

```bash
netlify deploys:list
```

### Check GitHub Actions

```bash
# View in browser
# https://github.com/YOUR_USERNAME/REPO_NAME/actions
```

## Useful Links

- **Vercel Dashboard:** https://vercel.com/dashboard
- **Netlify Dashboard:** https://app.netlify.com
- **GitHub Repository:** https://github.com/YOUR_USERNAME/REPO_NAME
- **Your Portfolio (Vercel):** https://your-portfolio-xxxxx.vercel.app
- **Your Portfolio (Netlify):** https://your-portfolio-xxxxx.netlify.app
- **Your Portfolio (GitHub Pages):** https://YOUR_USERNAME.github.io/geetha-portfolio

---

**Tip:** Bookmark this file for quick reference!

**Version:** 1.0.0
**Last Updated:** February 2024
