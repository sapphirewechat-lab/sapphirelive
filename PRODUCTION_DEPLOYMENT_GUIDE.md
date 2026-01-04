# 🚀 Sapphire Live - Production Deployment Guide

## Table of Contents
1. [Pre-Deployment Checklist](#pre-deployment-checklist)
2. [Environment Setup](#environment-setup)
3. [Build Optimization](#build-optimization)
4. [Deployment Steps](#deployment-steps)
5. [Post-Deployment](#post-deployment)
6. [Monitoring & Maintenance](#monitoring--maintenance)
7. [Rollback Procedure](#rollback-procedure)

---

## Pre-Deployment Checklist

### ✅ Code Quality
- [ ] All TypeScript errors resolved
- [ ] All console.errors and warnings addressed
- [ ] Code reviewed and approved
- [ ] No hardcoded credentials or API keys
- [ ] All environment variables configured
- [ ] Dead code removed
- [ ] Comments and debug logs cleaned up

### ✅ Testing
- [ ] All features tested on desktop browsers (Chrome, Firefox, Safari, Edge)
- [ ] All features tested on mobile browsers (iOS Safari, Chrome Mobile)
- [ ] Video calling tested with multiple concurrent users
- [ ] Payment flows tested (test mode)
- [ ] Live streaming tested
- [ ] Games tested
- [ ] Admin panel tested
- [ ] Authentication flows tested
- [ ] Performance tested (Lighthouse score > 90)

### ✅ Security
- [ ] All API endpoints secured
- [ ] Rate limiting implemented
- [ ] Input validation on all forms
- [ ] XSS protection enabled
- [ ] CSRF tokens implemented
- [ ] Secure headers configured
- [ ] HTTPS enforced
- [ ] Sensitive data encrypted
- [ ] SQL injection prevention verified
- [ ] File upload restrictions set

### ✅ Performance
- [ ] Images optimized and compressed
- [ ] Code splitting implemented
- [ ] Lazy loading configured
- [ ] Bundle size analyzed and optimized
- [ ] CDN configured for static assets
- [ ] Caching strategies implemented
- [ ] Database queries optimized
- [ ] API response times < 200ms

### ✅ SEO & PWA
- [ ] Meta tags configured
- [ ] Open Graph tags added
- [ ] Sitemap generated
- [ ] Robots.txt configured
- [ ] PWA manifest created
- [ ] Service worker registered
- [ ] App icons created (all sizes)
- [ ] Favicon added

### ✅ Analytics & Monitoring
- [ ] Google Analytics configured
- [ ] Facebook Pixel configured
- [ ] Error tracking setup (Sentry/LogRocket)
- [ ] Performance monitoring enabled
- [ ] User analytics implemented
- [ ] Conversion tracking configured

---

## Environment Setup

### 1. Configure Environment Variables

Copy `.env.example` to `.env.production` and fill in all values:

```bash
cp .env.example .env.production
```

**Critical variables to configure:**
- `VITE_SUPABASE_URL` - Your Supabase project URL
- `VITE_SUPABASE_ANON_KEY` - Your Supabase anonymous key
- `VITE_RAZORPAY_KEY` - Razorpay production key
- `VITE_GA_MEASUREMENT_ID` - Google Analytics ID
- `VITE_API_URL` - Your production API URL

### 2. Database Setup

```sql
-- Run migrations
-- Ensure all tables are created
-- Configure Row Level Security (RLS)
-- Set up database backups
-- Configure connection pooling
```

### 3. Supabase Configuration

1. **Storage Buckets:**
   ```
   - Create buckets: avatars, live-streams, gifts, game-assets
   - Set appropriate permissions
   - Enable CDN caching
   ```

2. **Edge Functions:**
   ```bash
   # Deploy all edge functions
   supabase functions deploy server
   supabase functions deploy auth
   supabase functions deploy payments
   ```

3. **Authentication:**
   ```
   - Configure OAuth providers (Google, Facebook)
   - Set up email templates
   - Configure JWT expiration
   - Enable email confirmation
   ```

---

## Build Optimization

### 1. Install Dependencies

```bash
npm install --production
# or
pnpm install --prod
```

### 2. Optimize Build

Update `vite.config.ts`:

```typescript
export default defineConfig({
  build: {
    target: 'es2015',
    minify: 'terser',
    terserOptions: {
      compress: {
        drop_console: true,
        drop_debugger: true,
      },
    },
    rollupOptions: {
      output: {
        manualChunks: {
          'react-vendor': ['react', 'react-dom'],
          'ui-vendor': ['@radix-ui/react-dialog', '@radix-ui/react-dropdown-menu'],
          'chart-vendor': ['recharts'],
        },
      },
    },
    chunkSizeWarningLimit: 1000,
  },
});
```

### 3. Build for Production

```bash
npm run build
# or
pnpm build
```

### 4. Analyze Bundle Size

```bash
npx vite-bundle-visualizer
```

**Target sizes:**
- Initial bundle: < 200KB (gzipped)
- Total bundle: < 1MB (gzipped)
- Each chunk: < 500KB (gzipped)

---

## Deployment Steps

### Option 1: Deploy to Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Login
vercel login

# Deploy
vercel --prod
```

**Vercel Configuration:**
```json
{
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "framework": "vite",
  "env": {
    "VITE_APP_ENV": "production"
  }
}
```

### Option 2: Deploy to Netlify

```bash
# Install Netlify CLI
npm i -g netlify-cli

# Login
netlify login

# Deploy
netlify deploy --prod
```

**Netlify Configuration (netlify.toml):**
```toml
[build]
  command = "npm run build"
  publish = "dist"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200

[[headers]]
  for = "/*"
  [headers.values]
    X-Frame-Options = "DENY"
    X-Content-Type-Options = "nosniff"
    Referrer-Policy = "strict-origin-when-cross-origin"
```

### Option 3: Deploy to Custom Server (AWS, DigitalOcean, etc.)

```bash
# Build the app
npm run build

# Upload dist folder to server
scp -r dist/* user@server:/var/www/sapphire-live/

# Configure Nginx
sudo nano /etc/nginx/sites-available/sapphire-live
```

**Nginx Configuration:**
```nginx
server {
    listen 80;
    server_name sapphirelive.com www.sapphirelive.com;
    return 301 https://$server_name$request_uri;
}

server {
    listen 443 ssl http2;
    server_name sapphirelive.com www.sapphirelive.com;

    ssl_certificate /etc/letsencrypt/live/sapphirelive.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/sapphirelive.com/privkey.pem;

    root /var/www/sapphire-live;
    index index.html;

    # Gzip compression
    gzip on;
    gzip_types text/css application/javascript application/json image/svg+xml;
    gzip_comp_level 6;

    # Cache static assets
    location ~* \.(js|css|png|jpg|jpeg|gif|svg|ico|woff|woff2)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }

    # SPA routing
    location / {
        try_files $uri $uri/ /index.html;
    }

    # Security headers
    add_header X-Frame-Options "DENY";
    add_header X-Content-Type-Options "nosniff";
    add_header X-XSS-Protection "1; mode=block";
    add_header Referrer-Policy "strict-origin-when-cross-origin";
}
```

---

## Post-Deployment

### 1. Verify Deployment

- [ ] Visit production URL
- [ ] Test user registration
- [ ] Test user login
- [ ] Start a video call
- [ ] Send a gift
- [ ] Play a game
- [ ] Make a test purchase (test mode)
- [ ] Check admin panel access
- [ ] Verify analytics tracking

### 2. Performance Checks

Run Lighthouse audit:
```bash
npm install -g lighthouse
lighthouse https://sapphirelive.com --view
```

**Target scores:**
- Performance: > 90
- Accessibility: > 95
- Best Practices: > 95
- SEO: > 95
- PWA: > 90

### 3. Security Scan

```bash
# Run security audit
npm audit

# Check for vulnerabilities
npm audit fix
```

### 4. SSL Certificate

Verify SSL is working:
```bash
curl -I https://sapphirelive.com
```

### 5. DNS Configuration

```
A     @       123.45.67.89
A     www     123.45.67.89
CNAME api     api.sapphirelive.com
CNAME cdn     cdn.sapphirelive.com
```

---

## Monitoring & Maintenance

### 1. Set Up Monitoring

**Uptime Monitoring:**
- UptimeRobot
- Pingdom
- StatusCake

**Error Tracking:**
```typescript
// Initialize Sentry
import * as Sentry from "@sentry/react";

Sentry.init({
  dsn: "your-sentry-dsn",
  environment: "production",
  tracesSampleRate: 1.0,
});
```

**Performance Monitoring:**
- Google Analytics
- Google Search Console
- Cloudflare Analytics

### 2. Database Backups

```bash
# Automated daily backups
# Configure in Supabase dashboard
# Retention: 30 days
```

### 3. Log Management

```bash
# Configure log rotation
# Monitor error logs
# Set up alerts for critical errors
```

### 4. Health Checks

Create monitoring endpoints:
```typescript
// /api/health
{
  "status": "healthy",
  "version": "1.0.0",
  "uptime": 123456,
  "database": "connected",
  "cache": "operational"
}
```

---

## Rollback Procedure

### Quick Rollback (Vercel/Netlify)

```bash
# Vercel
vercel rollback

# Netlify
netlify rollback
```

### Manual Rollback

1. **Identify last working version**
```bash
git log --oneline
```

2. **Create rollback branch**
```bash
git checkout -b rollback/emergency <commit-hash>
```

3. **Deploy previous version**
```bash
npm run build
# Deploy using your deployment method
```

4. **Database rollback** (if needed)
```sql
-- Restore from backup
-- Run down migrations
```

5. **Notify users**
```
- Update status page
- Send notification
- Post on social media
```

---

## Production Checklist Summary

### Before Launch
- [x] All tests passing
- [x] Environment variables configured
- [x] SSL certificate installed
- [x] CDN configured
- [x] Analytics setup
- [x] Error tracking enabled
- [x] Backups configured
- [x] Documentation updated

### Launch Day
- [x] Deploy to production
- [x] Run smoke tests
- [x] Monitor error logs
- [x] Check analytics
- [x] Test critical flows
- [x] Verify performance

### Post-Launch (First Week)
- [x] Monitor user feedback
- [x] Check error rates
- [x] Review performance metrics
- [x] Optimize based on data
- [x] Fix critical bugs
- [x] Plan updates

---

## Support Contacts

- **DevOps Team:** devops@sapphirelive.com
- **Emergency Hotline:** +1-XXX-XXX-XXXX
- **Status Page:** status.sapphirelive.com

---

## Additional Resources

- [API Documentation](./API_DOCUMENTATION.md)
- [Security Guidelines](./SECURITY_AND_ENHANCEMENTS.md)
- [Performance Optimization](./PERFORMANCE_OPTIMIZATION.md)
- [Troubleshooting Guide](./TROUBLESHOOTING.md)

---

**Last Updated:** December 31, 2024
**Version:** 1.0.0
**Maintained by:** Sapphire Live DevOps Team
