# HI Technologies website

Static site: HTML, CSS and JavaScript only. No build step.

## Folder structure
```
hi-technologies/
├── index.html
├── css/style.css
├── js/main.js
└── assets/images/   logo.jpg, favicon.png  (add your photos here)
```

## Run locally
Double-click `index.html`, or from this folder run `python3 -m http.server 8000`
and open http://localhost:8000. Google Fonts need an internet connection.

## Upload to hosting
1. Log in to your host's cPanel (or File Manager) and open `public_html`.
2. Upload the contents of this folder (not the folder itself) so `index.html` sits directly in `public_html`.
3. Visit your domain. Netlify, Vercel and Cloudflare Pages also work: drag and drop the folder.

## Editing
- WhatsApp number/message: search `wa.me` in `index.html` (all buttons use the same link).
- Colors: variables at the top of `css/style.css`.
- Photos: put them in `assets/images/`, compress to under 200 KB, and use `<img loading="lazy" alt="...">`.
