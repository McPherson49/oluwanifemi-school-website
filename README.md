# Oluwanifesimi College website

Next.js 16 + Tailwind CSS 4 + Motion (Framer Motion). Every page is pre-rendered as static HTML for fast loading and strong SEO.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # creates the static site in out/
```

## Edit the school's details

Everything (name, address, phone, WhatsApp, email, motto, subjects, FAQs, photos) lives in **`lib/site.ts`**.
Search for `TODO` there and replace each placeholder with the real information.

## Add real photos (no code changes)

1. **Page photos:** save into `public/images/` with these exact names (any of .jpg .jpeg .png .webp):
   `hero`, `hero-2`, `hero-3`, `hero-4` (homepage photo collage), `about`, `principal` (Head Teacher), `admissions`, `campus` (page banners).
2. **Gallery:** drop as many photos as you like into `public/images/gallery/`.
   The file name becomes the caption: `03-inter-house-sports.jpg` → "Inter house sports".
   Number the names (01-, 02-, …) to control the order.
3. Run `npm run build` (or redeploy). Photos are resized and compressed automatically.

Placeholders are used only until a real photo is found. To use the real school logo, replace `public/logo.svg` and `app/icon.svg`.

## Deploy (ordinary web hosting / cPanel)

1. If the domain is not `https://oluwanifesimi.com.ng`, set `NEXT_PUBLIC_SITE_URL` before building (it is written into every page).
   Optional: `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` = the code from Google Search Console (HTML tag method).
2. Run `npm run build`. The finished site is in `out/`.
3. Upload the **contents** of `out/` to the web root (usually `public_html`), so `index.html` sits directly inside it.

The share preview (`app/opengraph-image.png`) and phone icon (`app/apple-icon.png`) are fixed images; replace the files to change them.

## Getting found on Google

The site already includes: per-page titles/descriptions with local keywords (Ilupeju-Ekiti, Ekiti State),
canonical URLs, Open Graph/WhatsApp previews, `sitemap.xml`, `robots.txt`, and schema.org structured data
(School, Breadcrumbs, FAQ, Image gallery).

After deploying:
1. **Google Search Console**: verify the site and submit `https://YOUR-DOMAIN/sitemap.xml`.
2. **Google Business Profile** (business.google.com): create a listing for the school with the same name,
   address and phone as the website. This is what makes the school appear on Google Maps and in "schools near me" searches.
3. Link the website from the school's Facebook page and other listings.
