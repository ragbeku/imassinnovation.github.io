# iMass Innovation — Image Credits and Deployment

## Image assets

The local photographs and artwork in `assets/images/` were supplied in the image ZIP provided for this website update. They have been converted to optimized WebP files for faster page loading. The original subject matter has been preserved.

The scientific-research page retains the four pre-existing snake-project photographs in `images/` unchanged. The organisation logo remains at `assets/imass-logo.webp`. The Ghana flag is rendered as inline SVG in the page markup.

The `assets/og/` folder contains locally generated 1200 × 630 social preview graphics made from the supplied photographs. These are used by the Open Graph and Twitter metadata.

No third-party image URLs are required for the website's page photographs. Bootstrap and Google Fonts remain external CDN resources.

If a photographer or source credit is required for any supplied photograph, add the verified credit to the page caption or this document before publishing. Original photographer and licence details were not included in the supplied ZIP, so no creator names or licences have been invented.

## GitHub Pages deployment

1. Extract this ZIP.
2. Upload the contents of the extracted folder directly to the publishing root of the GitHub repository.
3. Keep `CNAME`, `.nojekyll`, `robots.txt` and `sitemap.xml` at the repository root.
4. After deployment, test the website on `https://imassinnovation.org/` and refresh with `Ctrl + F5`.
5. Submit `https://imassinnovation.org/sitemap.xml` in Google Search Console.

## SEO notes

Each indexable page has a unique title, description, canonical URL, Open Graph data, Twitter card metadata and JSON-LD page information. `robots.txt` references the XML sitemap. The duplicate Education & Learning route redirects to the IMASS Innovation page and is excluded from the sitemap. The 404 page is marked `noindex`.
