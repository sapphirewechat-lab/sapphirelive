# Sapphire Live - Security Headers Configuration
# Production-grade security headers for Netlify/Vercel

# Apply to all routes
/*
  # Security Headers
  X-Frame-Options: DENY
  X-Content-Type-Options: nosniff
  X-XSS-Protection: 1; mode=block
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: accelerometer=(), camera=(self), geolocation=(self), gyroscope=(), magnetometer=(), microphone=(self), payment=(), usb=()
  
  # Content Security Policy (CSP)
  Content-Security-Policy: default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval' https://cdn.jsdelivr.net https://unpkg.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com data:; img-src 'self' data: https: blob:; media-src 'self' blob: https:; connect-src 'self' https://*.supabase.co https://*.agora.io wss://*.supabase.co wss://*.agora.io; frame-src 'self' https://*.stripe.com https://*.razorpay.com; object-src 'none'; base-uri 'self'; form-action 'self';
  
  # Force HTTPS
  Strict-Transport-Security: max-age=63072000; includeSubDomains; preload
  
  # Cache Control for security
  Cache-Control: no-cache, no-store, must-revalidate
  Pragma: no-cache
  Expires: 0

# Static Assets - Aggressive Caching
/assets/*
  Cache-Control: public, max-age=31536000, immutable

# Images - Moderate Caching
/images/*
  Cache-Control: public, max-age=604800

# Fonts - Long-term Caching
/fonts/*
  Cache-Control: public, max-age=31536000, immutable

# Service Worker - No Cache
/sw.js
  Cache-Control: no-cache, no-store, must-revalidate

# Manifest - Short Cache
/manifest.json
  Cache-Control: public, max-age=86400
