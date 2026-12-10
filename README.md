# Shree Laxmi Amul Shopiee — Official Website

![Amul Logo](Amul.jpg)

Official website for **Shree Laxmi Amul Shopiee**, an authorized Amul outlet located at 210, Pachmarg Road, opp. Police Station, Delwadi, Kudan, Maharashtra 401502.

## Live Website

- **Production:** [https://shreelaxmiamul.pages.dev](https://shreelaxmiamul.pages.dev)

## Features

- **Responsive Static Pages**: 10 fast, SEO-optimized HTML5 pages with Bootstrap 5, AOS animations, and Lightbox gallery
- **Product Catalogue & Enquiry Pre-fill**: Filterable Amul product catalog with one-click enquiry links (`enquiry.html?category=...&product=...`)
- **Cloudflare Pages Functions + D1 Backend**: Serverless `/api/contact`, `/api/enquiry`, and `/api/health` endpoints backed by Cloudflare D1 (SQLite)
- **Security & SEO**: Security headers via `_headers`, crawler rules in `robots.txt`, updated `sitemap.xml`, and `301` redirects from legacy `.php` URLs in `_redirects`
- **WhatsApp Integration**: Direct WhatsApp chat and store location integration

## Tech Stack

- **Frontend**: HTML5, CSS3, Bootstrap 5.3, Bootstrap Icons, AOS, Vanilla JS
- **Backend**: Cloudflare Pages Functions (`functions/api/*`) + Cloudflare D1 (SQLite)
- **Local Development**: Zero-dependency Node.js server (`server.js`)
- **Hosting & CI/CD**: Cloudflare Pages auto-deploying from GitHub `main`

## Local Development

Requires Node.js `>= 18`:

```bash
npm start
# Runs local static + API server at http://localhost:3000
```

Or preview with Wrangler + local D1:

```bash
wrangler d1 migrations apply shreelaxmiamul-db --local
wrangler pages dev .
```

## Project Structure

```text
Amul-Shop/
├── index.html
├── about.html
├── products.html
├── gallery.html
├── contact.html
├── enquiry.html
├── faq.html
├── nutritional-info.html
├── privacy-policy.html
├── terms.html
├── css/                     # Shared, layout, and page-specific stylesheets
├── js/                      # Shared UI, animation, and background scripts
├── images/                  # Product and store gallery images
├── functions/
│   └── api/
│       ├── contact.js       # POST /api/contact -> D1 contact_messages
│       ├── enquiry.js       # POST /api/enquiry -> D1 product_enquiries
│       └── health.js        # GET  /api/health  -> D1 connectivity check
├── migrations/
│   └── 0001_init.sql        # D1 (SQLite) schema
├── _headers                 # Cloudflare Pages security headers
├── _redirects               # 301 redirects from legacy *.php URLs
├── robots.txt               # Crawler directives
├── sitemap.xml              # XML sitemap
├── wrangler.toml            # Cloudflare Pages + D1 binding config
├── server.js                # Local Node.js dev server
├── package.json
└── .gitignore
```

## Deployment

Pushing to the `main` branch on GitHub (`omspradippatil/Amul-Shop`) automatically triggers a Cloudflare Pages build and deployment to **https://shreelaxmiamul.pages.dev**.
