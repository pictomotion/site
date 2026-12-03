# PictoMotion website

Landing page for PictoMotion, a pictorial screening of children's fundamental movement skills, and the CSUN reliability study that tests it. Built with [Quarto](https://quarto.org) and published from `docs/` with GitHub Pages. The design follows the FG-COMPASS site.

## Build

```bash
quarto render   # writes the site to docs/
```

Commit `docs/` with your changes. In the repo's Settings → Pages, publish from the `main` branch, `/docs` folder.

## Files

- `index.qmd`: the whole landing page (HTML inside a Quarto page).
- `home.css`: page layout and colours, light and dark.
- `home.js`: the "Try it" picture switcher in the hero.
- `theme.scss` / `theme-dark.scss`: Bootstrap theme (PictoMotion colours, Inter).
- `images/rubric/`: the hopping and striking pictorial sequences, levels 1–4.
- `images/brand/`: logo and favicon.
