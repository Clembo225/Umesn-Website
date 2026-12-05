# ume.sn — Umesn website

Plain static site (HTML, CSS, a little JS). No build step. Deployed to GitHub Pages by
`.github/workflows/static.yml` on every push to `main`, served at **https://ume.sn** (see `CNAME`).

## Pages

| File | Page |
| --- | --- |
| `index.html` | Landing: logo on an animated background |
| `bio.html` | Band bio and the four member bios |
| `tracks.html` | Cover grid; hover shows Play, Spotify and YouTube |
| `apologies.html` | The list of people and organizations we apologize to |
| `404.html` | Not-found page |

## Swapping placeholders

Keep the same file name and you don't need to touch any HTML. Changing the extension
(for example `.svg` to `.jpg`) means updating the path where it's used.

- **Logo:** `assets/img/logo.svg`, used in the header, on the landing page and as the favicon.
  A transparent PNG or SVG works best on the dark background.
- **Member photos:** `assets/img/members/member-1.svg` to `member-4.svg` (portrait, 4:5).
  Names, roles and bios are in `bio.html`.
- **Covers and tracks:** everything is in `assets/js/tracks.js`: title, cover path, Spotify and
  YouTube links, and an optional `audio` preview (put mp3s in `assets/audio/`). Without `audio`,
  Play opens Spotify. Covers go in `assets/img/covers/` (square).
- **Apologies:** edit the `<li class="apology">` items in `apologies.html`.
- **Landing background:** an animated red gradient in `assets/css/style.css` (`.hero-bg`).
  To use a photo, follow the commented lines there.
- **Colors and fonts:** the `:root` variables at the top of `assets/css/style.css`.
- **Social links:** the footer of each page.

## Preview locally

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Domain (INWX DNS)

GitHub Pages needs these records for the apex domain `ume.sn`:

| Type | Name | Value |
| --- | --- | --- |
| A | @ | 185.199.108.153 |
| A | @ | 185.199.109.153 |
| A | @ | 185.199.110.153 |
| A | @ | 185.199.111.153 |
| AAAA | @ | 2606:50c0:8000::153 |
| AAAA | @ | 2606:50c0:8001::153 |
| AAAA | @ | 2606:50c0:8002::153 |
| AAAA | @ | 2606:50c0:8003::153 |
| CNAME | www | clembo225.github.io |

Then in the repo: Settings → Pages → Custom domain `ume.sn`, and tick **Enforce HTTPS** once the
certificate is issued.
