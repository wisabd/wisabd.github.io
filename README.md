# wisabd.github.io

Personal portfolio of Muhammad Wisal Abdullah, served at https://wisabd.github.io/.

Plain static HTML and CSS, no build step:

- `index.html`: the portfolio page
- `blog/index.html`: study notes index
- `assets/style.css`, `assets/site.js`: styles, theme toggle, project filters, section highlighting
- `assets/media/`: self-hosted fonts (Inter, JetBrains Mono, Fraunces; all SIL OFL)

Pushing to `main` runs `.github/workflows/` which publishes the repository root to the `gh-pages` branch.

To preview locally: `python3 -m http.server` and open http://localhost:8000.

## Still to fill in

- Formspree form id (`YOUR_FORM_ID`) for the contact form

`cv.pdf` is generated from an HTML CV with headless Chrome (`--print-to-pdf`).
