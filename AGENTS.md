# AGENTS.md

## Project
- Static single-page personal site (plain HTML/CSS/JS). No package manager, build, lint, or test setup.
- Run locally by opening `index.html` in a browser, or serve the folder (e.g. `python -m http.server`) when a local HTTP origin is needed.

## Structure / data flow
- `index.html` loads `styles.css`, then `data.js`, then `script.js` (order matters).
- `data.js` is the content/config source: `FECHA_LIMITE`, `CANTIDAD_CABALLOS`, `MESES`, `SECCIONES`, `MUSICAS`.
- `script.js` renders the 3D carousel and modal UI from `data.js`; `styles.css` contains layout/animation styles.
- Media assets live in `img/` (and `audio/` exists but is not referenced by the code).

## Content conventions (verify in `script.js` before changing)
- Carousel shows the first `CANTIDAD_CABALLOS` entries from `MESES` (not necessarily all months).
- Month `fotos` are bare filenames resolved as `img/<name>`; the modal renders all of them in a `.galeria` block, then videos, then the month text.
- Month `videos` entries may be YouTube URLs (embedded) or local video filenames (`.mp4/.webm/.ogg/.mov`, resolved as `img/<name>` unless already an `http(s)` URL). Non-YouTube, non-matching entries are skipped.
- Bottom section buttons unlock sequentially in the order defined by `SECCIONES`.
- The `"Una carta para ti"` section has special behavior: it adds the `carta-fondo` class and appends `img/carta.jpg` (keep that asset/name in sync).
- `FECHA_LIMITE` in `data.js` gates access after cutoff; the expired-page message text is hardcoded separately in `script.js` (update both when changing the date).

## Utilities / hidden behavior
- `reducir.py` is an optional photo-prep script (Pillow). Reads `originales/<subfolder>/`, writes resized/EXIF-normalized JPGs to `img/<subfolder>/1.jpg...` (strips GPS by re-saving). Run from repo root: `pip install pillow` then `python reducir.py`. It does **not** update `data.js` references.
- Triple-clicking the golden sphere (`.esfera`) opens a secret visit counter (`localStorage` key `visitas`; optional Firebase RTDB URL via `URL_CONTADOR` in `script.js`).

## Editing notes
- Preserve existing Spanish copy/encoding when editing; files contain non-ASCII text and personal content.
- No automated verification; after changes, manually open the page and check the aviso/date gate, carousel drag/click, month modal media, and sequential section buttons.
