EMPIRE TREE SERVICES — WEBSITE (ready to deploy)
================================================

WHAT'S IN HERE
--------------
index.html        Homepage (one-page conversion site)
services.html     Detailed service page
styles.css        All styles
script.js         Nav, hero photo reel, scroll reveals, quote form
fonts/            Self-hosted fonts (Hanken Grotesk, Anton — OFL licensed,
                  no external CDN requests)
images/           Company logo, favicons, and Empire Tree Services'
                  own work photographs
robots.txt        Search engine rules
sitemap.xml       Page list for search engines

HOW TO DEPLOY (cPanel / any static host)
----------------------------------------
1. Upload the CONTENTS of this folder (not the folder itself) to your
   web root — for cPanel that is usually public_html/.
2. Point your domain at the hosting and open it. That's it — there is
   nothing to build and no database.

   The site also works unchanged on GitHub Pages, Netlify and
   Cloudflare Pages (drag-and-drop the folder).

CONTACT FORM
------------
The homepage quote form does NOT send email by itself (no fake
submissions). When a visitor submits it:

  - On a phone: it opens their SMS app with the enquiry filled in,
    addressed to 021 295 3014. They just press send.
  - On a desktop: it shows the composed enquiry ready to copy, with
    the number to text/call.

To have the form send email automatically, connect it to one of these
when you're ready (about 10 minutes' work):

  a) Formspree (formspree.io): create a form, then in script.js find
     the "quote form" section and change the submit handler to POST
     the fields to your Formspree endpoint.
  b) Netlify Forms: add `netlify` to the <form> tag if you host on
     Netlify and submissions appear in your Netlify dashboard.
  c) cPanel: ask your host for a simple PHP mail script and point the
     form at it — any web developer can do this quickly.

SEO NOTES
---------
- Page titles, meta descriptions, Open Graph tags, JSON-LD
  LocalBusiness structured data, robots.txt and sitemap.xml are set up.
- Canonical URLs use https://www.empiretreeservices.co.nz/ — if your
  final domain differs, update the domain in index.html,
  services.html, robots.txt and sitemap.xml.

BRANDING
--------
- images/logo.png is the original Empire Tree Services logo.
- All photos are the company's own work photographs.
- Fonts are open-source (SIL OFL) and safe to self-host.

Made 2026.
