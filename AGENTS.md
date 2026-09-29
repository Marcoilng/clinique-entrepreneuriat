# Agent Configuration File

## Project Information
- **Project Name**: La Clinique de l'Entrepreneuriat
- **Project Type**: Static Website with Modern UI/UX
- **Framework**: Tailwind CSS + Custom JavaScript
- **Deployment**: Vercel (primary), Apache servers (secondary)

## Build & Test Commands
- **Local Development**: `npx http-server -p 3000`
- **Production Build**: No build step required (static site)
- **Testing**: Manual browser testing on desktop and mobile

## Security Configuration
- CSP Headers enabled in HTML meta tags
- Apache .htaccess with security headers
- Vercel.json with production headers
- Security.txt for responsible disclosure

## Performance Optimizations
- Image lazy loading with width/height attributes
- Preconnect and DNS prefetch for external resources
- Critical CSS inline
- JavaScript deferred loading
- Cache headers for static assets

## Known Issues Resolved
- Desktop scroll blocking (Lenis smooth scroll disabled on desktop)
- Event popup overflow issue (removed body scroll lock)
- Navigation header reorganized for better UX

## Deployment Notes
- Static site - no build process required
- All assets optimized for production
- CDN-ready configuration
- HTTPS enforced via .htaccess
