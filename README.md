# 💎 Sapphire Live - Video Calling Platform

**A comprehensive worldwide video calling platform with live streaming, gifts, games, and advanced features.**

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ or Bun
- npm, pnpm, or yarn

### Installation

```bash
# Install dependencies
npm install
# or
pnpm install
```

### Environment Setup

```bash
# Copy environment example
cp .env.example .env.production

# Edit .env.production with your values
# See .env.example for all required variables
```

### Development

```bash
# Start development server
npm run dev

# Access at http://localhost:3000
```

### Production Build

```bash
# Build for production
npm run build

# Preview production build
npm run preview
```

### Deployment

```bash
# Deploy to Vercel (recommended)
vercel --prod

# Deploy to Netlify
netlify deploy --prod

# Or upload dist/ folder to your server
```

---

## 📖 Documentation

### Essential Guides
- **[Production Deployment Guide](./PRODUCTION_DEPLOYMENT_GUIDE.md)** - Complete deployment checklist
- **[Production Ready Status](./🎊_PRODUCTION_READY_COMPLETE_🎊.md)** - Feature overview
- **[Production Features Reference](./📋_PRODUCTION_FEATURES_QUICK_REFERENCE_📋.md)** - Quick reference
- **[Final Summary](./🌟_FINAL_PRODUCTION_SUMMARY_🌟.md)** - Complete summary
- **[All Stages Complete](./✅_ALL_DEVELOPMENT_STAGES_COMPLETE_✅.md)** - Development status

### Architecture & Setup
- [Architecture Overview](./ARCHITECTURE_OVERVIEW.md)
- [Backend Setup](./BACKEND_SETUP.md)
- [Supabase Setup](./SUPABASE_SETUP.md)

### Features & Implementation
- [Complete Features](./COMPLETE_FEATURES_IMPLEMENTATION.md)
- [Security & Enhancements](./SECURITY_AND_ENHANCEMENTS.md)
- [Mobile Optimization](./MOBILE_OPTIMIZATION_GUIDE.md)
- [Quick Start Guide](./QUICK_START_GUIDE.md)

---

## ✨ Features

### Core Features
- 📹 **Video Calling** - Random, direct, and premium calling
- 📡 **Live Streaming** - Host and watch live streams
- 🎁 **Gift System** - Send and receive virtual gifts
- 🎮 **Gaming** - 14+ betting games with real money
- 💎 **Diamonds & VIP** - In-app currency and 6 VIP tiers
- 💬 **Messaging** - Real-time chat
- 🎉 **Party Rooms** - Group video chat rooms
- 📱 **Reels** - Short video content

### Business Features
- 🏢 **3-Tier Agency System** - Multi-level management
- 💰 **Revenue Sharing** - Automated commission tracking
- 📊 **Analytics** - Comprehensive business metrics
- 🎯 **Performance Targets** - Agent goals and tracking
- 🌍 **Country Pricing** - 33 countries with local pricing
- 📋 **Tariff Plans** - 18+ subscription plans

### Production Features (NEW)
- 📱 **PWA Support** - Install on any device, offline support
- 📊 **Performance Monitoring** - Web Vitals + custom metrics
- 📈 **Advanced Analytics** - Business metrics + conversions
- 🛡️ **Rate Limiting** - 14+ pre-configured limits
- 🌐 **Network Resilience** - Auto-retry + quality detection
- 💊 **System Health Monitor** - Real-time service status
- ⚙️ **Production Settings** - Complete admin control

### Admin Features
- 👥 **User Management** - 17+ integrated sections
- 💵 **Revenue Management** - Complete payment schedules
- 🔒 **Security Dashboard** - System-wide security
- 📊 **Analytics Dashboard** - Platform insights
- ⚙️ **API Settings** - Configure integrations
- 🎮 **Content Moderation** - AI-powered moderation
- 🏢 **Agency Management** - Multi-tier oversight

### Mobile Optimized
- ✅ Responsive design (all components)
- ✅ Touch gestures & haptic feedback
- ✅ Pull-to-refresh
- ✅ Mobile navigation
- ✅ Optimized game controls
- ✅ Adaptive color system
- ✅ Device-aware brightness

### Localization
- 🌍 8 Languages (EN, ES, FR, DE, HI, AR, ZH, PT)
- 🌍 33 Countries with local pricing
- 🌍 RTL support
- 🌍 Currency conversion

---

## 🏗️ Tech Stack

### Frontend
- **Framework:** React 18.3.1 + TypeScript
- **Build:** Vite 6.3.5
- **Styling:** Tailwind CSS 4.1.12
- **UI:** Radix UI
- **Charts:** Recharts
- **Animation:** Motion (Framer Motion)
- **Forms:** React Hook Form
- **Icons:** Lucide React

### Backend
- **Platform:** Supabase
- **Functions:** Deno Edge Functions
- **Database:** PostgreSQL
- **Storage:** Supabase Storage
- **Auth:** Supabase Auth
- **Real-time:** Supabase Realtime

### Services
- **Payments:** Razorpay, Instamojo, Stripe ready
- **Video:** WebRTC, Agora/Twilio ready
- **Analytics:** Google Analytics, Facebook Pixel ready
- **Monitoring:** Custom performance monitoring

---

## 📂 Project Structure

```
sapphire-live/
├── public/               # Static assets
│   ├── sw.js            # Service Worker (PWA)
│   └── manifest.json    # PWA Manifest
├── src/
│   ├── app/
│   │   ├── components/  # React components
│   │   │   ├── admin/   # Admin panel components
│   │   │   ├── agent/   # Agent app components
│   │   │   ├── user/    # User app components
│   │   │   ├── games/   # Gaming components
│   │   │   └── ...      # Other components
│   │   ├── services/    # Business logic
│   │   │   ├── performanceMonitoring.ts  # NEW
│   │   │   ├── analyticsService.ts       # NEW
│   │   │   ├── rateLimitingService.ts    # NEW
│   │   │   └── ...      # Other services
│   │   ├── hooks/       # Custom hooks
│   │   │   ├── useNetworkStatus.ts       # NEW
│   │   │   └── ...      # Other hooks
│   │   ├── contexts/    # React contexts
│   │   └── lib/         # Utilities
│   └── styles/          # Global styles
├── supabase/
│   └── functions/       # Edge functions
│       └── server/      # Backend services
├── .env.example         # Environment variables template
├── vite.config.ts       # Vite configuration (optimized)
├── package.json         # Dependencies
└── README.md           # This file
```

---

## 🎯 Getting Started

### 1. Clone & Install
```bash
git clone <repository-url>
cd sapphire-live
npm install
```

### 2. Configure Environment
```bash
cp .env.example .env.production
# Edit .env.production with your credentials
```

### 3. Setup Supabase
```bash
# See SUPABASE_SETUP.md for detailed instructions
```

### 4. Start Development
```bash
npm run dev
```

### 5. Build for Production
```bash
npm run build
npm run preview
```

---

## 🔐 Demo Credentials

See [DEMO_CREDENTIALS.md](./DEMO_CREDENTIALS.md) for test accounts.

**Quick Demo:**
- **User:** user@sapphirelive.com / password123
- **Agent:** agent@sapphirelive.com / password123
- **Admin:** admin@sapphirelive.com / Admin@123456

---

## 📊 Production Checklist

### Before Launch
- [ ] Configure environment variables
- [ ] Setup analytics (GA, FB Pixel)
- [ ] Configure payment gateways
- [ ] Enable error tracking
- [ ] Setup CDN
- [ ] Configure SSL
- [ ] Run Lighthouse audit
- [ ] Test all critical flows

### Launch
- [ ] Deploy to production
- [ ] Verify all services
- [ ] Monitor metrics
- [ ] Test from multiple devices

### Post-Launch
- [ ] Monitor errors
- [ ] Track analytics
- [ ] Gather feedback
- [ ] Optimize performance

See [PRODUCTION_DEPLOYMENT_GUIDE.md](./PRODUCTION_DEPLOYMENT_GUIDE.md) for complete checklist.

---

## 🚀 Deployment

### Vercel (Recommended)
```bash
npm i -g vercel
vercel login
vercel --prod
```

### Netlify
```bash
npm i -g netlify-cli
netlify login
netlify deploy --prod
```

### Custom Server
```bash
npm run build
# Upload dist/ to your server
# Configure Nginx (see deployment guide)
```

---

## 📈 Performance

### Targets
- Initial Load: < 2s
- FCP: < 1.8s
- LCP: < 2.5s
- FID: < 100ms
- CLS: < 0.1
- Bundle: < 1MB (gzipped)
- Lighthouse: > 90

### Optimizations
- Code splitting
- Lazy loading
- Image optimization
- Caching strategies
- CDN integration
- Service Worker

---

## 🔒 Security

- ✅ HTTPS enforcement
- ✅ Rate limiting (14+ limits)
- ✅ Input validation
- ✅ XSS protection
- ✅ CSRF protection
- ✅ Secure headers
- ✅ Session management
- ✅ 2FA support

---

## 🛠️ Development

### Scripts
```bash
npm run dev      # Start dev server
npm run build    # Build for production
npm run preview  # Preview production build
```

### Code Quality
- TypeScript for type safety
- ESLint for code quality
- Prettier for formatting
- Component-based architecture

---

## 📱 PWA Features

- ✅ Offline support
- ✅ Install prompts
- ✅ Push notifications
- ✅ Background sync
- ✅ Caching strategies
- ✅ App shortcuts

---

## 🌍 Supported Platforms

### Browsers
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

### Devices
- Desktop (Windows, Mac, Linux)
- Mobile (iOS, Android)
- Tablet (iPad, Android tablets)

### Deployment
- Vercel
- Netlify
- AWS
- DigitalOcean
- Any Node.js host

---

## 📞 Support

### Documentation
- [Production Deployment Guide](./PRODUCTION_DEPLOYMENT_GUIDE.md)
- [Feature Documentation](./FEATURES.md)
- [API Documentation](./API_DOCUMENTATION.md)
- [Architecture Overview](./ARCHITECTURE_OVERVIEW.md)

### Contact
- Email: support@sapphirelive.com (configure)
- Status: status.sapphirelive.com (configure)
- Docs: docs.sapphirelive.com (configure)

---

## 📝 License

Proprietary - All rights reserved

---

## 🎉 Version

**Current Version:** 1.2.0  
**Status:** 🎊 Production Ready  
**Last Updated:** December 31, 2024

---

## ✨ What's New in v1.2.0

### Production Features Added
- ✅ PWA Support (Service Worker + Manifest)
- ✅ Performance Monitoring Service
- ✅ Advanced Analytics Service
- ✅ Rate Limiting Service
- ✅ Network Resilience Hooks
- ✅ Connection Quality Indicator
- ✅ System Health Monitor (Admin)
- ✅ Production Settings Panel (Admin)
- ✅ Complete Deployment Guide
- ✅ Build Optimizations

---

## 🚀 Ready to Launch!

All development complete. All production infrastructure in place. Ready for worldwide deployment.

**Happy Launching! 🎊**

---

**Built with ❤️ by the Sapphire Live Team**
