# Blanc Beauty Tools — Premium Makeup Tools Manufacturer Site

A luxury minimalist static website for a beauty tools OEM/ODM manufacturer. Built with pure HTML, CSS, and vanilla JavaScript — no frameworks, no build step, no dependencies. **Ready to deploy.**

## Project Structure

```
beauty-tools-site/
├── index.html              # Homepage (shturl.cc/)
├── products.html           # Product listing (shturl.cc/WuG)
├── product-detail.html     # Product detail (shturl.cc/p148X7rN2)
├── about.html              # About / Factory (shturl.cc/DRaK)
├── contact.html            # Contact with inquiry form (shturl.cc/DR)
├── _redirects              # Netlify/Cloudflare clean URL rules
├── server.py               # Local dev server with clean URL support
├── robots.txt              # SEO — search engine crawl rules
├── sitemap.xml             # SEO — sitemap for Google/Bing indexing
├── css/
│   └── style.css           # All styles (CSS custom properties, responsive)
├── js/
│   └── main.js             # All interactivity (nav, form, filters, gallery)
├── images/                 # Add product photos here (32 images needed, list below)
└── README.md               # This file
```

## Pages

| Page | Local File | Live URL | Description |
|------|-----------|----------|-------------|
| Home | `index.html` | `shturl.cc/` | Hero, categories, featured products, why us, factory preview, CTA |
| Products | `products.html` | `shturl.cc/WuG` | Full catalog with category filter (brushes, sponges, sets, accessories) |
| Product Detail | `product-detail.html` | `shturl.cc/p148X7rN2` | Gallery, specs, customization options, related products |
| Factory | `about.html` | `shturl.cc/DRaK` | Factory stats, story timeline, manufacturing process, certifications, values |
| Contact | `contact.html` | `shturl.cc/DR` | Inquiry form, contact info, direct email option |

## Quick Start — Local Preview

```bash
cd /Users/mac/beauty-tools-site
python3 server.py
```

Open any of these in your browser:
- **http://localhost:8000/** — Home
- **http://localhost:8000/WuG** — Products
- **http://localhost:8000/p148X7rN2** — Product Detail
- **http://localhost:8000/DRaK** — Factory
- **http://localhost:8000/DR** — Contact

All clean URLs work — no `.html` extension needed. `server.py` handles the URL rewriting automatically.

## Images Needed

Add your product photos to `images/`. The following 32 images are referenced by the site:

```
images/category-makeup-brushes.jpg        (600×800)
images/category-beauty-sponges.jpg        (600×800)
images/category-brush-sets.jpg            (600×800)
images/hero-brushes-collection.jpg        (800×600)
images/factory-workshop.jpg               (1600×600)
images/blanc-beauty-tools-our-story.jpg   (600×750)
images/blanc-beauty-factory-workshop.jpg  (600×750)
images/product-foundation-brush-main.jpg  (800×800)
images/product-foundation-brush-view-1.jpg (200×200)
images/product-foundation-brush-bristles-detail.jpg (200×200)
images/product-foundation-brush-handle-detail.jpg (200×200)
images/product-foundation-brush-packaging.jpg (200×200)
images/product-professional-foundation-brush.jpg (400×400)
images/product-large-powder-brush.jpg     (400×400)
images/product-angled-blush-brush.jpg     (400×400)
images/product-eye-shadow-brush.jpg       (400×400)
images/product-makeup-blender-sponge.jpg  (400×400)
images/product-powder-puff-set.jpg        (400×400)
images/product-microfiber-puff.jpg        (400×400)
images/product-blender-sponge-set.jpg     (400×400)
images/product-24-piece-brush-set.jpg     (400×400)
images/product-12-piece-eye-set.jpg       (400×400)
images/product-travel-brush-set.jpg       (400×400)
images/product-gift-brush-set.jpg         (400×400)
images/product-brush-cleaner.jpg          (400×400)
images/product-brush-holder.jpg           (400×400)
images/product-eyelash-curler.jpg         (400×400)
images/product-compact-mirror.jpg         (400×400)
images/product-blending-sponge-set.jpg    (400×400)
images/product-eye-brush-set.jpg          (400×400)
images/product-24pc-brush-set.jpg         (400×400)
images/product-luxury-gift-set.jpg        (400×400)
```

The site uses CSS background colors as fallbacks, so it looks complete even without images.

## Deploy to Netlify

1. Drag the entire `beauty-tools-site` folder onto [Netlify Drop](https://app.netlify.com/drop)
2. The `_redirects` file is already included — clean URLs work automatically
3. Set custom domain to `shturl.cc` in Netlify domain settings

## Deploy to Cloudflare Pages

1. Push the project to a GitHub repo
2. Connect the repo in Cloudflare Pages dashboard
3. The `_redirects` file is automatically picked up
4. Add custom domain `shturl.cc`

## Deploy to Apache / Nginx / Shared Hosting

Upload all files via FTP. Clean URL rules are documented below.

**Apache (.htaccess):**
```apache
RewriteEngine On
RewriteRule ^$ index.html [L]
RewriteRule ^WuG$ products.html [L]
RewriteRule ^p148X7rN2$ product-detail.html [L]
RewriteRule ^DRaK$ about.html [L]
RewriteRule ^DR$ contact.html [L]
```

**Nginx:**
```nginx
location = / { rewrite ^ /index.html last; }
location = /WuG { rewrite ^ /products.html last; }
location = /p148X7rN2 { rewrite ^ /product-detail.html last; }
location = /DRaK { rewrite ^ /about.html last; }
location = /DR { rewrite ^ /contact.html last; }
```

## Deploy via shturl.cc

Upload all files through the shturl.cc dashboard, then configure short URL mappings to point to the actual `.html` files:
- `/` → `index.html`
- `/WuG` → `products.html`
- `/p148X7rN2` → `product-detail.html`
- `/DRaK` → `about.html`
- `/DR` → `contact.html`

## Configure the Contact Form

The form in [contact.html](contact.html) line 103 is pre-configured. Replace the `action` URL with your actual form handler:

**Option A — FormSubmit (easiest, no account needed):**
```html
<form id="inquiry-form" action="https://formsubmit.co/YOUR_EMAIL" method="POST">
```

**Option B — shturl.cc form handler:**
```html
<form id="inquiry-form" action="YOUR_SHTURL_FORM_ENDPOINT" method="POST">
```

**Option C — Web3Forms (free 250/month):**
```html
<form id="inquiry-form" action="https://api.web3forms.com/submit" method="POST">
  <input type="hidden" name="access_key" value="YOUR_KEY">
```

## SEO — Post-Launch Checklist

- [x] `robots.txt` with sitemap reference — [robots.txt](robots.txt)
- [x] `sitemap.xml` with all 5 pages — [sitemap.xml](sitemap.xml)
- [x] Unique `<title>` + `<meta description>` on every page
- [x] `canonical` URLs set to `shturl.cc`
- [x] Open Graph tags (og:title, og:description, og:url) on every page
- [x] Semantic HTML (`h1`–`h4`, `nav`, `section`, `header`, `footer`)
- [x] Descriptive `alt` text on all images
- [x] `lang="zh-CN"` set for Chinese search engines

After going live:
1. Submit `https://shturl.cc/sitemap.xml` to [Google Search Console](https://search.google.com/search-console)
2. Submit to [Bing Webmaster Tools](https://www.bing.com/webmasters)
3. Verify the `robots.txt` is accessible at `https://shturl.cc/robots.txt`

## Customization

**Change brand name:** Find and replace "Blanc Beauty Tools" across all `.html` files.

**Change colors:** Edit the CSS custom properties at the top of [css/style.css](css/style.css):
```css
:root {
  --black: #1a1a1a;
  --gold: #c9a96e;
  --taupe: #b8a99a;
  --cream: #f5f0eb;
}
```

**Add products:** Copy a `.product-card` block in `products.html`, update the content, and add the image to `images/`.

## Tech Stack

- HTML5, CSS3, vanilla JavaScript
- Zero dependencies, zero build step
- CSS custom properties, Grid, Flexbox, fully responsive
