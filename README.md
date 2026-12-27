# wisabd.github.io

Personal portfolio of Muhammad Wisal Abdullah, served at https://wisabd.github.io/.

Plain static HTML and CSS, no build step:

- `index.html`: the portfolio page in Korean (default, `/`)
- `en/index.html`: the same page in English (`/en/`)
- `blog/index.html`, `en/blog/index.html`: study notes index, Korean and English

The two languages are separate pages linked with `hreflang` tags and a 한국어 / English switch in the sidebar. When you change content, change both pages. `assets/site.js` picks its form and button text from the page's `lang` attribute.
- `assets/style.css`, `assets/site.js`: styles, theme toggle, project filters, section highlighting
- `assets/media/`: self-hosted fonts (Inter, JetBrains Mono, Fraunces; all SIL OFL)

Pushing to `main` runs `.github/workflows/` which publishes the repository root to the `gh-pages` branch.

To preview locally: `python3 -m http.server` and open http://localhost:8000.

## Still to fill in


`cv.pdf` is the Korean 이력서, generated as a .docx with python-docx and converted to PDF with LibreOffice (Korean font: NanumGothic). The public copy has no phone number.
