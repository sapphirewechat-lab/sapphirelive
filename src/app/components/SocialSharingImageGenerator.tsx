/**
 * Social Sharing Image Component
 * 
 * This component generates a beautiful Open Graph / Social Media preview image
 * for Sapphire Live when shared on platforms like Facebook, Twitter, LinkedIn, etc.
 * 
 * The image features:
 * - Purple/Pink gradient background matching the brand
 * - Gem logo icon
 * - App name and tagline
 * - Key features preview
 * - Call to action
 * 
 * To use this, you would typically:
 * 1. Render this component in a headless browser
 * 2. Take a screenshot at 1200x630 (OG standard size)
 * 3. Save it as /public/og-image.png
 * 
 * For development, this can be rendered on a separate route and manually screenshotted.
 */

export function SocialSharingImageGenerator() {
  return (
    <div 
      style={{
        width: '1200px',
        height: '630px',
        background: 'linear-gradient(135deg, #7c3aed 0%, #ec4899 100%)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: 'system-ui, -apple-system, sans-serif',
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      {/* Animated Background Blobs */}
      <div style={{
        position: 'absolute',
        inset: 0,
        opacity: 0.3
      }}>
        <div style={{
          position: 'absolute',
          top: '25%',
          left: '25%',
          width: '400px',
          height: '400px',
          background: 'radial-gradient(circle, rgba(255,255,255,0.4) 0%, transparent 70%)',
          borderRadius: '50%',
          filter: 'blur(60px)'
        }} />
        <div style={{
          position: 'absolute',
          bottom: '25%',
          right: '25%',
          width: '400px',
          height: '400px',
          background: 'radial-gradient(circle, rgba(255,255,255,0.3) 0%, transparent 70%)',
          borderRadius: '50%',
          filter: 'blur(60px)'
        }} />
      </div>

      {/* Content */}
      <div style={{
        position: 'relative',
        zIndex: 10,
        textAlign: 'center',
        color: 'white',
        padding: '60px'
      }}>
        {/* Logo */}
        <div style={{
          width: '120px',
          height: '120px',
          background: 'linear-gradient(135deg, rgba(147, 51, 234, 0.9) 0%, rgba(236, 72, 153, 0.9) 100%)',
          borderRadius: '24px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          margin: '0 auto 30px',
          boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
          backdropFilter: 'blur(10px)',
          border: '3px solid rgba(255,255,255,0.2)'
        }}>
          {/* Gem Icon SVG */}
          <svg width="60" height="60" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 2L16 8H8L12 2Z" fill="white" opacity="0.9"/>
            <path d="M8 8L4 22L12 16L20 22L16 8H8Z" fill="white"/>
          </svg>
        </div>

        {/* App Name */}
        <h1 style={{
          fontSize: '72px',
          fontWeight: '900',
          margin: '0 0 20px',
          letterSpacing: '-2px',
          textShadow: '0 4px 20px rgba(0,0,0,0.3)'
        }}>
          Sapphire Live
        </h1>

        {/* Tagline */}
        <p style={{
          fontSize: '36px',
          margin: '0 0 40px',
          opacity: 0.95,
          fontWeight: '500',
          textShadow: '0 2px 10px rgba(0,0,0,0.2)'
        }}>
          Connect, Chat & Experience More
        </p>

        {/* Features */}
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          gap: '40px',
          marginBottom: '40px',
          flexWrap: 'wrap'
        }}>
          {[
            { icon: '📹', text: 'HD Video Calls' },
            { icon: '🎮', text: 'Interactive Games' },
            { icon: '🎁', text: 'Virtual Gifts' },
            { icon: '🌐', text: '190+ Countries' }
          ].map((feature, i) => (
            <div key={i} style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '8px'
            }}>
              <div style={{
                fontSize: '36px',
                background: 'rgba(255,255,255,0.15)',
                width: '64px',
                height: '64px',
                borderRadius: '16px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                backdropFilter: 'blur(10px)'
              }}>
                {feature.icon}
              </div>
              <span style={{
                fontSize: '18px',
                fontWeight: '600',
                textShadow: '0 2px 8px rgba(0,0,0,0.2)'
              }}>
                {feature.text}
              </span>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div style={{
          fontSize: '28px',
          fontWeight: '700',
          background: 'rgba(255,255,255,0.95)',
          color: '#7c3aed',
          padding: '20px 50px',
          borderRadius: '16px',
          display: 'inline-block',
          boxShadow: '0 10px 40px rgba(0,0,0,0.3)'
        }}>
          Join 10M+ Users Worldwide →
        </div>
      </div>

      {/* Stats Badge */}
      <div style={{
        position: 'absolute',
        bottom: '30px',
        right: '30px',
        background: 'rgba(255,255,255,0.15)',
        backdropFilter: 'blur(10px)',
        padding: '15px 30px',
        borderRadius: '12px',
        border: '2px solid rgba(255,255,255,0.2)',
        display: 'flex',
        alignItems: 'center',
        gap: '12px'
      }}>
        <span style={{ fontSize: '24px' }}>⭐</span>
        <div>
          <div style={{ fontSize: '20px', fontWeight: '700' }}>4.8/5.0</div>
          <div style={{ fontSize: '14px', opacity: 0.9 }}>500K+ Reviews</div>
        </div>
      </div>
    </div>
  );
}

/**
 * Instructions for generating the social sharing image:
 * 
 * 1. Create a route at /og-image in your app that renders <SocialSharingImageGenerator />
 * 2. Open the route in a browser at exactly 1200x630 viewport
 * 3. Take a screenshot (or use a tool like Puppeteer/Playwright)
 * 4. Save it as og-image.png in your public folder
 * 5. Update the SEOMeta component to reference this image URL
 * 
 * Alternatively, you can use online tools like:
 * - og-image.vercel.app
 * - cloudinary.com
 * - bannerbear.com
 * 
 * Or deploy this as a serverless function that generates images on-demand.
 */
