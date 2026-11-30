# PRIME Recycling KSA: website preview

## Run it
Unzip and double-click `index.html`. No build step and no server.
Stay online for the Google Fonts and the Dammam map on the Contact page;
offline, system fonts are used and the map shows a plain label.

Language: EN | AR in the header (remembered). `?lang=ar` or `?lang=en` on a URL forces one.
Deep links: `materials.html?tab=sell` / `?tab=buy`, `contact.html?service=general|assessment|bin|supply`.

## Drop in your files (keep the same names)
| What | Where |
|---|---|
| Hero video | `assets/video/hero.mp4` |
| Hero poster (still frame, dark, no text) | `assets/img/hero-poster.jpg` 1920x1080 |
| Photos 16:9 | `port.jpg`, `conveyor.jpg` |
| Photos 4:3 | `yard.jpg`, `bin.jpg`, `ferrous.jpg`, `non-ferrous.jpg`, `specialised.jpg`, `export-hub.jpg`, `certificate.jpg` |

All photos live in `assets/img/`. Update the Arabic and English alt text if a photo shows something different.

## Logo
The SVGs in `assets/img/` were traced from the supplied PNGs. Replace them with the original
vector artwork before launch.
- Header: `logo.svg`, `logo-light.svg` (over the hero), `logo-ar.svg`, `logo-ar-light.svg`
- Footer: `logo-full-light.svg`, `logo-full-ar-light.svg`
- Favicon: `mark.svg`
The header versions omit the "A Venture of PT Group" line (unreadable at that size).
The Arabic versions are recomposed from the bilingual lockup, with the mark on the right.
Please confirm this against the brand book.

## Editing text
English is the element's text; Arabic is in its `data-ar` attribute
(`data-ar-alt`, `data-ar-placeholder` and so on for attributes).
Header, footer and the contact band are in `assets/js/main.js`.

## Switches
- Certificate: add `class="is-hidden"` to `<section id="certificate">` in `facilities.html`.
- Facility map: see the comment in `facilities.html`.
- PT Group logo: replace the `.logo-slot` box in `about.html`.

## Preview limits
Forms validate in the browser only. Nothing is sent or stored.
