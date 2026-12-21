# Hanvika Foods — website

Marketing site for **Hanvika Foods**, a fresh fruit & vegetable exporter based in Nellore, Andhra Pradesh, India.

Plain HTML, CSS and JavaScript with no build step, so it can be hosted anywhere (GitHub Pages, Netlify, any web server).

## Structure

```
index.html          Page markup (all sections)
css/styles.css      Styles (palette, layout, responsive rules)
js/data.js          Content: products, enquiry email, market advisor notes
js/main.js          Behaviour: menu, product filter, quote list, advisor, enquiry form
assets/             Logo, hero and section photos
assets/products/    One photo per product, named after the product id in js/data.js
```

## Editing content

- **Products**: edit the `products` list in `js/data.js`. Add a matching photo at `assets/products/<id>.jpg`.
- **Enquiry email**: set `enquiryEmail` in `js/data.js` to the business inbox. The site has no server, so *Send enquiry* opens the visitor's email app with the enquiry filled in and addressed to that inbox.
- **Market advisor**: the suggestions per region and market are in `markets`, `regions` and `roleTips` in `js/data.js`. They are curated text, not live AI.

## Run locally

```powershell
python -m http.server 8000
```

Then open http://localhost:8000.

## Publish on GitHub Pages

Repository **Settings → Pages → Build and deployment**: Source *Deploy from a branch*, branch `main`, folder `/ (root)`.
