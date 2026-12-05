# Security

Level: static site, no accounts, no payments, no server.

- Content Security Policy on every page: scripts, styles and fonts only from the site; images also from `images.unsplash.com`; no inline scripts or style attributes.
- No secrets, no third-party scripts, no cookies, no tracking. Local storage holds only the sound switch and the reservation draft.
- Text from forms is shown with `textContent`, never as HTML.
- Reservation codes use `crypto.getRandomValues`.
- CI runs the ProUI security scan and `npm audit`.
- GitHub Pages cannot set headers: `frame-ancestors`, HSTS and `X-Content-Type-Options` need a host with headers (Netlify, Cloudflare) before a real launch.
