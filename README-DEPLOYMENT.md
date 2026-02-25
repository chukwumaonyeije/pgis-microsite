# PGIS Microsite - Vercel Deployment Guide

## Overview
This is the PGIS (Performance Glycemic Intelligence System) microsite, exported from Manus and configured for deployment on Vercel as a subdomain of doctorswhocode.blog.

## Tech Stack
- **Frontend**: React 19 + Vite
- **UI Components**: Radix UI + shadcn/ui
- **Styling**: Tailwind CSS v4
- **Charts**: Recharts
- **Backend**: Express (serves static files in production)

## Deployment Steps

### 1. Push to GitHub

```powershell
cd C:\Users\onyei\Projects\pgis-microsite
git add .
git commit -m "Initial commit: PGIS microsite from Manus

Co-Authored-By: Oz <oz-agent@warp.dev>"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/pgis-microsite.git
git push -u origin main
```

### 2. Deploy to Vercel

#### Option A: Vercel Dashboard (Recommended)
1. Go to https://vercel.com/new
2. Import your GitHub repository
3. Vercel will auto-detect the configuration from `vercel.json`
4. Click **Deploy**

#### Option B: Vercel CLI
```powershell
# Install Vercel CLI (if not installed)
npm install -g vercel

# Deploy
cd C:\Users\onyei\Projects\pgis-microsite
vercel
```

### 3. Add Custom Domain

Once deployed:

1. Go to your Vercel project dashboard
2. Click **Settings** → **Domains**
3. Add domain: `microsites.doctorswhocode.blog`
4. Vercel will provide DNS instructions (usually an A record or CNAME)

### 4. Configure DNS

**Where is your DNS managed?**

Check your current DNS by going to your domain registrar or DNS provider.

#### If using a DNS provider dashboard:
1. Log into your DNS provider
2. Add a **CNAME record**:
   - **Name/Host**: `microsites`
   - **Value**: `cname.vercel-dns.com`
   - **TTL**: Automatic or 3600

#### Vercel will handle:
- Automatic SSL certificate (Let's Encrypt)
- CDN distribution
- Automatic deployments on git push

### 5. Verify Deployment

After DNS propagation (5-30 minutes):
- Visit: https://microsites.doctorswhocode.blog
- Should see your PGIS dashboard

## Build Configuration

The `vercel.json` file is already configured:
- **Build Command**: `pnpm install && pnpm build`
- **Output Directory**: `dist/public`
- **Rewrites**: SPA routing handled (all routes → index.html)

## Environment Variables

If needed, add in Vercel dashboard under **Settings** → **Environment Variables**.

Currently, this app doesn't require any environment variables.

## Local Development

```powershell
# Install dependencies
pnpm install

# Start dev server
pnpm dev

# Build for production (test)
pnpm build

# Preview production build
pnpm preview
```

## Troubleshooting

### Build fails on Vercel
- Check build logs in Vercel dashboard
- Verify all dependencies in `package.json`
- Test build locally: `pnpm build`

### Custom domain not working
- Wait 15-30 minutes for DNS propagation
- Check DNS with: https://dnschecker.org
- Verify CNAME record: `microsites.doctorswhocode.blog` → `cname.vercel-dns.com`
- Clear browser cache (Ctrl+Shift+Delete)

### Site loads but shows errors
- Check browser console for errors
- Verify API endpoints (if any) are configured
- Check Vercel function logs

## Integration with Main Site

The link has already been added to `doctorswhocode.blog` homepage:
- Location: Stats grid on homepage
- Text: "Interactive Microsites →"
- Links to: https://microsites.doctorswhocode.blog

## Future Microsites

To add more microsites under the same subdomain:

**Option 1: Subdirectories** (Recommended)
- Deploy each as a separate Vercel project
- Use path-based routing: `microsites.doctorswhocode.blog/pgis`, `/another-site`

**Option 2: Separate Subdomains**
- Deploy as: `pgis.doctorswhocode.blog`, `another.doctorswhocode.blog`

**Option 3: Single Landing Page**
- Create a landing page at `microsites.doctorswhocode.blog`
- List all available microsites with links

## Notes

- **Package Manager**: This project uses `pnpm` (specified in package.json)
- **Node Version**: Ensure Node.js 18+ in Vercel settings
- **Manus-specific plugins**: Safe to leave in (won't affect production build)

---

**Deployed**: February 25, 2026  
**Author**: Dr. Chukwuma Onyeije  
**Main Site**: https://doctorswhocode.blog
