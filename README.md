# PictoMotion website

Landing page for PictoMotion, a pictorial screening of children's fundamental movement skills. Raters watch a child hop or strike a ball, then pick the one of four drawings that best matches what they saw to give a level from 1 to 4.

The site is built with [Quarto](https://quarto.org) and published from `docs/` with GitHub Pages.

## Build

```bash
quarto render   # writes the site to docs/
```

Commit `docs/` together with your source changes. GitHub Pages serves the `main` branch, `/docs` folder.

## Files

- `index.qmd`: the landing page (HTML inside a Quarto page).
- `_quarto.yml`: site settings, navbar and footer.
- `home.css`: page layout and colours, light and dark.
- `home.js`: the "Try it" picture switcher in the hero.
- `theme.scss` / `theme-dark.scss`: Bootstrap theme (PictoMotion colours, Inter).
- `images/rubric/`: the hopping and striking drawings, levels 1–4.
- `images/brand/`: logo and favicon.
- `_hidden-sections.html`: sections kept off the page for now. Quarto does not publish this file; paste a section back into `index.qmd` to show it.
