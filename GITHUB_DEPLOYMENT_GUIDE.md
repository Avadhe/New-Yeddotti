# GitHub and Deployment Guide

This guide walks you through pushing your portfolio to GitHub and deploying it online.

## Table of Contents

1. [GitHub Setup](#github-setup)
2. [Push to GitHub](#push-to-github)
3. [Deployment Options](#deployment-options)
4. [Deploy to Vercel](#deploy-to-vercel)
5. [Deploy to Netlify](#deploy-to-netlify)
6. [Deploy to GitHub Pages](#deploy-to-github-pages)
7. [Custom Domain](#custom-domain)
8. [Troubleshooting](#troubleshooting)

## GitHub Setup

### Step 1: Create a GitHub Account

If you don't have one:
1. Go to [github.com](https://github.com)
2. Click "Sign up"
3. Follow the registration process
4. Verify your email

### Step 2: Create a New Repository

1. Log in to GitHub
2. Click the "+" icon in the top right
3. Select "New repository"
4. Fill in the details:
   - **Repository name:** `geetha-portfolio` (or your preferred name)
   - **Description:** "Professional portfolio website"
   - **Visibility:** Public (so it's accessible online)
   - **Initialize repository:** Leave unchecked
5. Click "Create repository"

### Step 3: Install Git

If you don't have Git installed:

**Windows:**
1. Download from [git-scm.com](https://git-scm.com)
2. Run the installer
3. Accept all defaults

**macOS:**
```bash
brew install git
```

**Linux:**
```bash
sudo apt install git
```

Verify installation:
```bash
git --version
```

### Step 4: Configure Git

```bash
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"
```

## Push to GitHub

### Step 1: Initialize Git Repository

Navigate to your project directory and initialize Git:

```bash
cd geetha-portfolio
git init
```

### Step 2: Add All Files

```bash
git add .
```

### Step 3: Create Initial Commit

```bash
git commit -m "Initial portfolio setup"
```

### Step 4: Add Remote Repository

Replace `YOUR_USERNAME` and `REPO_NAME` with your actual values:

```bash
git remote add origin https://github.com/YOUR_USERNAME/REPO_NAME.git
```

### Step 5: Push to GitHub

```bash
git branch -M main
git push -u origin main
```

You'll be prompted to authenticate. Choose one:

**Option A: Personal Access Token (Recommended)**
1. Go to GitHub Settings → Developer settings → Personal access tokens
2. Click "Generate new token"
3. Select scopes: `repo` (full control of private repositories)
4. Copy the token
5. Paste it when prompted in terminal

**Option B: SSH Key**
1. Generate SSH key: `ssh-keygen -t ed25519 -C "your.email@example.com"`
2. Add to SSH agent: `ssh-add ~/.ssh/id_ed25519`
3. Add public key to GitHub (Settings → SSH and GPG keys)

### Step 6: Verify Upload

Visit `https://github.com/YOUR_USERNAME/REPO_NAME` to confirm your code is uploaded.

## Deployment Options

Choose one of the following deployment platforms:

| Platform | Best For | Cost | Setup Time |
|----------|----------|------|-----------|
| **Vercel** | React/Next.js projects | Free tier available | 5 minutes |
| **Netlify** | Static sites | Free tier available | 5 minutes |
| **GitHub Pages** | Simple hosting | Free | 10 minutes |

## Deploy to Vercel

Vercel is the recommended platform for React portfolios.

### Step 1: Sign Up

1. Go to [vercel.com](https://vercel.com)
2. Click "Sign Up"
3. Choose "Continue with GitHub"
4. Authorize Vercel to access your GitHub account

### Step 2: Import Project

1. Click "Add New..." → "Project"
2. Find and select your `geetha-portfolio` repository
3. Click "Import"

### Step 3: Configure Project

The default settings should work:
- **Framework Preset:** Vite
- **Root Directory:** ./
- **Build Command:** `npm run build`
- **Output Directory:** `dist`

Click "Deploy"

### Step 4: Wait for Deployment

Vercel will:
1. Clone your repository
2. Install dependencies
3. Build your project
4. Deploy to a live URL

You'll see a URL like: `https://geetha-portfolio-xxxxx.vercel.app`

### Step 5: Visit Your Live Portfolio

Click the URL to view your deployed portfolio!

### Automatic Deployments

Now, every time you push to GitHub:
```bash
git add .
git commit -m "Update portfolio"
git push
```

Vercel automatically rebuilds and deploys your changes.

## Deploy to Netlify

### Step 1: Sign Up

1. Go to [netlify.com](https://netlify.com)
2. Click "Sign up"
3. Choose "GitHub"
4. Authorize Netlify

### Step 2: Create New Site

1. Click "Add new site" → "Import an existing project"
2. Select GitHub
3. Find and select your repository
4. Click "Deploy site"

### Step 3: Configure Build Settings

- **Build command:** `npm run build`
- **Publish directory:** `dist`

Click "Deploy site"

### Step 4: Wait for Deployment

Netlify will build and deploy your site. You'll get a URL like:
`https://geetha-portfolio-xxxxx.netlify.app`

## Deploy to GitHub Pages

GitHub Pages is free and built into GitHub.

### Step 1: Update vite.config.ts

Add the base path to your Vite configuration:

```ts
// vite.config.ts
export default defineConfig({
  base: '/geetha-portfolio/',  // Replace with your repo name
  // ... rest of config
})
```

### Step 2: Build for Production

```bash
npm run build
```

### Step 3: Enable GitHub Pages

1. Go to your repository on GitHub
2. Click "Settings"
3. Scroll to "Pages"
4. Under "Source", select "Deploy from a branch"
5. Select `main` branch and `/root` folder
6. Click "Save"

### Step 4: Create Deployment Workflow

Create `.github/workflows/deploy.yml`:

```yaml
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
```

### Step 5: Push Changes

```bash
git add .
git commit -m "Add GitHub Pages deployment"
git push
```

Your site will be available at: `https://YOUR_USERNAME.github.io/geetha-portfolio`

## Custom Domain

### Step 1: Purchase a Domain

Buy a domain from:
- [Namecheap](https://namecheap.com)
- [GoDaddy](https://godaddy.com)
- [Google Domains](https://domains.google)

### Step 2: Configure DNS

For **Vercel:**
1. Go to Vercel project settings
2. Click "Domains"
3. Add your custom domain
4. Follow DNS configuration instructions

For **Netlify:**
1. Go to Site settings → Domain management
2. Click "Add custom domain"
3. Follow DNS configuration instructions

For **GitHub Pages:**
1. Go to repository Settings → Pages
2. Under "Custom domain", enter your domain
3. Update DNS records at your domain registrar

### Step 3: Update DNS Records

Add these records at your domain registrar:

**For Vercel/Netlify:**
```
CNAME record:
Name: www
Value: [provided by platform]
```

**For GitHub Pages:**
```
A records:
185.199.108.153
185.199.109.153
185.199.110.153
185.199.111.153
```

### Step 4: Verify Domain

Wait 24-48 hours for DNS propagation. Your portfolio will be accessible at your custom domain.

## Troubleshooting

### Build Fails on Platform

**Check the build logs:**
1. Go to your deployment platform's dashboard
2. Look for the failed deployment
3. Click to view build logs
4. Look for error messages

**Common issues:**
- Missing environment variables
- Node version mismatch
- Incorrect build command

### Site Shows 404 Error

**For GitHub Pages:**
- Check that base path in `vite.config.ts` matches your repo name
- Verify the `dist` folder was deployed

**For Vercel/Netlify:**
- Check that build command is correct
- Verify output directory is `dist`

### Domain Not Working

- Wait 24-48 hours for DNS propagation
- Check DNS records are correct
- Verify domain is pointing to correct platform

### Automatic Deployments Not Working

```bash
# Check remote URL
git remote -v

# Should show your GitHub repository
# If not, update it:
git remote set-url origin https://github.com/YOUR_USERNAME/REPO_NAME.git
```

### Can't Push to GitHub

```bash
# Check authentication
git config --global user.name
git config --global user.email

# Try pushing again
git push

# If still failing, regenerate SSH key or personal access token
```

## Continuous Deployment Workflow

After initial setup, your workflow is:

1. **Make changes locally:**
   ```bash
   npm run dev  # Test changes
   ```

2. **Commit changes:**
   ```bash
   git add .
   git commit -m "Describe your changes"
   ```

3. **Push to GitHub:**
   ```bash
   git push
   ```

4. **Automatic deployment:**
   - Platform detects push
   - Rebuilds and deploys automatically
   - Your live site updates

## Performance Tips

### Optimize Build Size

```bash
# Check bundle size
npm run build

# Look for large packages
npm list
```

### Enable Caching

Most platforms enable caching by default. Check your platform settings.

### Use CDN

All major platforms use CDNs automatically for fast global delivery.

## Monitoring

### Check Deployment Status

**Vercel:**
- Dashboard shows deployment status
- Get notifications for failed deployments

**Netlify:**
- Deploys tab shows all deployments
- Email notifications available

**GitHub Pages:**
- Actions tab shows workflow status
- Check deployment history

## Security

### Protect Sensitive Data

Never commit:
- API keys
- Passwords
- Private tokens

Use environment variables instead:

```bash
# .env.local (not committed)
VITE_API_KEY=your_secret_key
```

### Enable Branch Protection

On GitHub:
1. Go to Settings → Branches
2. Add rule for `main` branch
3. Require pull request reviews
4. Require status checks to pass

## Next Steps

1. **Monitor your site** - Check analytics and performance
2. **Keep updating** - Add new projects and experiences
3. **Share your portfolio** - Post on LinkedIn, Twitter, etc.
4. **Get feedback** - Ask friends and mentors for improvements

## Additional Resources

- [Vercel Documentation](https://vercel.com/docs)
- [Netlify Documentation](https://docs.netlify.com)
- [GitHub Pages Documentation](https://pages.github.com)
- [Git Documentation](https://git-scm.com/doc)

## Support

If you encounter issues:
1. Check the platform's documentation
2. Review the troubleshooting section above
3. Check your build logs for specific errors
4. Search for similar issues online

---

**Version:** 1.0.0
**Last Updated:** February 2024
