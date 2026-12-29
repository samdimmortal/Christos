# Norbyvägen 13B

Static website for the rooms for rent at Norbyvägen 13B, Uppsala. Hosted with GitHub Pages.

| File | Page |
| --- | --- |
| `index.html` | Rooms, area, terms and contact |
| `drift-internet.html` | Utilities and internet |
| `regler.html` | House rules and shared spaces |
| `tvattstuga.html` | Laundry room |
| `om-hyresvarden.html` | About the landlord |

## Publish

Repository **Settings → Pages → Deploy from a branch → `main` / `(root)`**.

The site is then served at <https://samdimmortal.github.io/Christos/>.

## Photos

Photos live in `assets/images/`. Replace a file, keeping its name, to change a photo.

The room galleries also look for `kok.jpg` (kitchen), `badrum.jpg` (bathroom) and
`bord-stolar.jpg` (table and chairs). They are skipped until those files are added.

## Styles

Editing text needs no build. After adding new Tailwind classes, rebuild `assets/css/style.css`:

```bash
npm install && npm run build
```
