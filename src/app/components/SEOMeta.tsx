import { useEffect } from 'react';

interface SEOMetaProps {
  title?: string;
  description?: string;
  image?: string;
  url?: string;
}

export function SEOMeta({
  title = 'Sapphire Live - Connect, Chat & Experience More',
  description = 'Join millions worldwide for HD video calls, live streaming, interactive games, and authentic connections. Download Sapphire Live now!',
  image = 'https://sapphirelive.app/og-image.png',
  url = 'https://sapphirelive.app'
}: SEOMetaProps) {
  useEffect(() => {
    // Update document title
    document.title = title;

    // Update or create meta tags
    const updateMetaTag = (name: string, content: string, isProperty = false) => {
      const attribute = isProperty ? 'property' : 'name';
      let element = document.querySelector(`meta[${attribute}="${name}"]`) as HTMLMetaElement;
      
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(attribute, name);
        document.head.appendChild(element);
      }
      
      element.setAttribute('content', content);
    };

    // Standard meta tags
    updateMetaTag('description', description);
    updateMetaTag('keywords', 'video calling, live streaming, influencers, video chat, social platform, online games, virtual gifts');
    updateMetaTag('author', 'Sapphire Live');
    updateMetaTag('theme-color', '#9333ea'); // Purple color

    // Open Graph / Facebook
    updateMetaTag('og:type', 'website', true);
    updateMetaTag('og:url', url, true);
    updateMetaTag('og:title', title, true);
    updateMetaTag('og:description', description, true);
    updateMetaTag('og:image', image, true);
    updateMetaTag('og:site_name', 'Sapphire Live', true);

    // Twitter
    updateMetaTag('twitter:card', 'summary_large_image');
    updateMetaTag('twitter:url', url);
    updateMetaTag('twitter:title', title);
    updateMetaTag('twitter:description', description);
    updateMetaTag('twitter:image', image);

    // Mobile optimization
    updateMetaTag('viewport', 'width=device-width, initial-scale=1.0, maximum-scale=5.0, user-scalable=yes');
    updateMetaTag('mobile-web-app-capable', 'yes');
    updateMetaTag('apple-mobile-web-app-capable', 'yes');
    updateMetaTag('apple-mobile-web-app-status-bar-style', 'black-translucent');
    updateMetaTag('apple-mobile-web-app-title', 'Sapphire Live');

    // Favicon and app icons
    const updateLink = (rel: string, href: string, sizes?: string) => {
      let element = document.querySelector(`link[rel="${rel}"]${sizes ? `[sizes="${sizes}"]` : ''}`) as HTMLLinkElement;
      
      if (!element) {
        element = document.createElement('link');
        element.setAttribute('rel', rel);
        if (sizes) element.setAttribute('sizes', sizes);
        document.head.appendChild(element);
      }
      
      element.setAttribute('href', href);
    };

    // Generate favicon SVG with Gem icon
    const faviconSvg = `
      <svg width="64" height="64" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style="stop-color:#9333ea;stop-opacity:1" />
            <stop offset="100%" style="stop-color:#ec4899;stop-opacity:1" />
          </linearGradient>
        </defs>
        <rect width="64" height="64" rx="12" fill="url(#grad)"/>
        <path d="M32 18L42 28H22L32 18Z" fill="white" opacity="0.9"/>
        <path d="M22 28L18 46L32 38L46 46L42 28H22Z" fill="white"/>
      </svg>
    `;

    const faviconDataUrl = `data:image/svg+xml,${encodeURIComponent(faviconSvg)}`;
    
    updateLink('icon', faviconDataUrl);
    updateLink('shortcut icon', faviconDataUrl);
    updateLink('apple-touch-icon', faviconDataUrl);
    updateLink('apple-touch-icon', faviconDataUrl, '180x180');
    updateLink('icon', faviconDataUrl, '192x192');
    updateLink('icon', faviconDataUrl, '512x512');

    // Manifest
    const manifest = {
      name: 'Sapphire Live',
      short_name: 'Sapphire',
      description: description,
      start_url: '/',
      display: 'standalone',
      background_color: '#111827',
      theme_color: '#9333ea',
      icons: [
        {
          src: faviconDataUrl,
          sizes: '192x192',
          type: 'image/svg+xml',
          purpose: 'any maskable'
        },
        {
          src: faviconDataUrl,
          sizes: '512x512',
          type: 'image/svg+xml',
          purpose: 'any maskable'
        }
      ]
    };

    const manifestDataUrl = `data:application/json,${encodeURIComponent(JSON.stringify(manifest))}`;
    updateLink('manifest', manifestDataUrl);

  }, [title, description, image, url]);

  return null;
}

// Hook for dynamic page-specific SEO
export function useSEO(props: SEOMetaProps) {
  useEffect(() => {
    const seoElement = document.createElement('div');
    document.body.appendChild(seoElement);
    
    return () => {
      document.body.removeChild(seoElement);
    };
  }, [props.title, props.description, props.image, props.url]);
}
