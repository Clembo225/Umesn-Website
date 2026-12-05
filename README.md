# ume.sn — Umesn website

Plain static site (HTML, CSS, a little JS). No build step. Deployed to GitHub Pages by
`.github/workflows/static.yml` on every push to `main`, served at **https://ume.sn** (see `CNAME`).

## Pages

| File | Page |
| --- | --- |
| `index.html` | Landing: logo over a red photocopy of the band, label sticker, hazard-tape ticker |
| `bio.html` | Band bio and the four member bios |
| `tracks.html` | Cover grid; hover shows Play, Spotify and YouTube. Play opens a player bar with a seek slider |
| `apologies.html` | The list of people and organizations we apologize to |
| `404.html` | Not-found page |

## Changing content

- **Logo:** `assets/img/logo.png` (red, transparent). Used in the header and on the landing page.
  `assets/img/favicon.png` is the browser-tab icon.
- **Label logo:** `assets/img/pyromond.png`, shown as a sticker on the landing page and in every footer.
- **Landing background:** `assets/img/hero.jpg` (any photo; the CSS turns it into a red photocopy).
  The scrolling hazard-tape text is the `ticker` block in `index.html`.
- **Tracks:** everything is in `assets/js/tracks.js`: title, cover, mp3, Spotify and YouTube links.
  Covers go in `assets/img/covers/` (square), mp3s in `assets/audio/`.
- **Member photos (still placeholders):** `assets/img/members/member-1.svg` to `member-4.svg`
  (portrait, 4:5). If you use .jpg files, change the paths in `bio.html`. Names, roles and bios are
  in `bio.html` too.
- **Apologies:** edit the `<li class="apology">` items in `apologies.html`.
- **Colors and fonts:** the `:root` variables at the top of `assets/css/style.css`.
- **Social links:** the footer of each page.

## Preview locally

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000. Python's built-in server can't seek inside mp3s, so the
player's slider only jumps around once the site is on GitHub Pages (or another real server).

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
