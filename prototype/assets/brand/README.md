# Brand

File sorgente del marchio. Ogni immagine di questa cartella diventa anche un componente "Brand / …" nel plugin Figma.

| File | Cosa |
|---|---|
| `logo_esteso.svg` | Logo per esteso originale, su fondo verde scuro |
| `logo_esteso_header.svg` | Versione per l'header: senza fondo, verde su chiaro, margini ritagliati (`data/content.js` → `app.logo`) |
| `hero/cestino.webp` | Cestino della hero, fondo trasparente (`data/content.js` → `home.heroImage`) |
| `favicon.svg` | Icona quadrata, sorgente della favicon |

L'icona sorgente è `favicon.svg`. I formati derivati stanno in `favicon/`:

| File | Uso |
|---|---|
| `favicon.ico` (16, 32, 48 px) | Browser che non leggono SVG o PNG |
| `favicon-16x16.png`, `favicon-32x32.png` | Scheda del browser |
| `apple-touch-icon.png` (180 px) | Schermata Home di iPhone e iPad |
| `android-chrome-192x192.png`, `android-chrome-512x512.png` | Android e `site.webmanifest` |

Se cambi `favicon.svg`, chiedi di rigenerare i formati: i PNG non si aggiornano da soli.
