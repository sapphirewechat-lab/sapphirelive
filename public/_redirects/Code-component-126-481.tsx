# Sapphire Live - Netlify/Vercel Redirects Configuration
# This file handles SPA routing and redirects

# Redirect all routes to index.html for client-side routing (SPA)
/*    /index.html   200

# API Proxy (if needed)
/api/*  https://YOUR_SUPABASE_PROJECT.supabase.co/functions/v1/make-server-144dce42/:splat  200

# Force HTTPS
http://:domain/*    https://:domain/:splat  301!

# Redirect www to non-www
https://www.sapphirelive.com/*    https://sapphirelive.com/:splat  301!

# Legacy URL redirects (if migrating from old domain)
# /old-path    /new-path    301
