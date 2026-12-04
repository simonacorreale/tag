# Design styleguide — Spesa a casa

The visual language of the prototype. Token values live in `css/variables.css`; this guide describes them and the CSS applies them.

---

## 1. About this guide

### 1.1 Scope

- Covers the visual layer of the prototype: foundations, components, layout and content.
- The specification rules PRE-01…PRE-12 remain binding. This guide decides how they look, it does not replace them.
- Visible UI text stays in Italian, because it comes from `data/`. Italian labels are quoted as they appear on screen.

### 1.2 Sources and priority

1. **Specification (PRE rules)** — always wins.
2. **Reference notes** in `reference/*.md` — override this guide. A conflict with a PRE rule is flagged, not silently resolved.
3. **This guide** — updated whenever a note changes.

> Status: notes filled for 01, 02, 03; 04, 05, 06 still empty (images only).

| Reference | Note says | Applied as |
|---|---|---|
| 01 | Like the orderly, classic, "organic/material" look; avoid its icons and its crowded composition; use for presentational images | Hero flat-lay with soft shadows (3.10), wide spacing between home sections, no decorative icons |
| 02 | Cards are interesting; nothing else | Product card (3.2) |
| 03 | Like the "All / Burgers / Pizza" selectors; the rest is too heavy | Department selector (3.11) |

### 1.3 Open conflicts with the specification

- **Home screen:** STR-01 lists only Lista · Catalogo · Carrello. The home (requested 2026-11-23) is reached from the brand and is the default route; the main nav is unchanged.
- **Department filter:** STR-03/04 do not include it. Added as `#/catalogo?reparto=<id>` to make the department tiles work.
- **Home layout = reference 06 (requested 2026-11-23, "exactly the same page"):** it overrides the exclusions below for the home only — full-width hero slider, "Shop by Lifestyle" band, scrolling shelves with arrows and dots. Still left out: promo codes and discounts, star ratings, diet icons, store picker (no data, outside moment B).
- **Login before the list:** not in the specification (STR-02 has no login). Requested 2026-11-23: "Lista" shows a gate with one action that opens the header login; logging out empties cart and list.
- **PRE-04 on home shelves:** the "shop" card variant puts the price before the name, as in reference 06. The catalogue keeps name → price.

### 1.4 Direction

**"Neighbourhood market, tidy."** The warmth of a gourmet shop (cream, forest green, warm photos) combined with the clarity of a grocery app (identical cards, prominent prices, one action per card).

| Reference | Taking | Why |
|---|---|---|
| [01 Web gourmet](reference/01-web-gourmet-mediterraneo.md) | Cream background, forest green, serif headings | Warm and trustworthy, not "discount" |
| [02 Grocery app](reference/02-app-spesa-verde.md) | Card order: image → name → price/unit → action; large search | Matches the PRE-04 hierarchy |
| [03 Food delivery app](reference/03-app-food-delivery-arancio.md) | Soft corners, pill quantity selector, full-width CTA | Cart readable at a glance |
| [04 Red basket poster](reference/04-poster-cestino-rosso.md) | One warm accent (tomato red) | Draws the eye to counters |
| [05 Restaurant web](reference/05-web-ristorante-schede-colore.md) | Strikethrough price, ochre touches, top-down photos | Estimated or changed prices stand out |
| [06 Grocery homepage](reference/06-web-grocery-homepage.md) | Whole home page and the three-row header | Requested as the exact layout (1.3) |

**Excluded:** promotional banners and discounts ("25% OFF", promo codes), star ratings, lifestyle/diet filters, store picker and delivery estimates, carousels, calligraphic italics, full-colour cards in the grid (they break PRE-04), dark photos behind text.

---

## 2. Foundations

### 2.1 Base colours

| Token | Value | Use | Contrast |
|---|---|---|---|
| `--color-bg` | `#f7f3ea` cream | Page background | — |
| `--color-surface` | `#ffffff` white | Cards, rows, bars | — |
| `--color-surface-alt` | `#efe7d6` dark cream | Image background, stepper, groups | text 12.1:1 |
| `--color-text` | `#1f2a1f` | Main text | 13.5:1 on cream |
| `--color-text-muted` | `#5a6152` | Units, notes, meta | 5.8:1 on cream |
| `--color-border` | `#ddd5c4` | Decorative borders | decorative |
| `--color-border-strong` | `#8c816b` | Input borders | 3.5:1 |

### 2.2 Brand and action colours

| Token | Value | Use | Contrast |
|---|---|---|---|
| `--color-primary` | `#1f4d2e` forest green | Primary button, links, brand | white 9.7:1 |
| `--color-primary-hover` | `#173b23` | Primary hover and pressed | white 12.5:1 |
| `--color-accent` | `#b8432f` tomato | Cart count, "da scegliere" counter | white 5.4:1 |
| `--color-highlight` | `#e8a83e` ochre | "circa" estimate badge | text `#2b1d0e` 7.9:1 |
| `--color-focus` | `#1a56c4` blue | Focus ring | — |
| `--color-toast-link` | `#b8f0c8` light green | "Annulla" link inside the dark toast | 11.6:1 on text |

- The accent is used only on small elements (badges, counters), never on buttons.
- The accent never appears in a row marked "Esaurito": the status wins.

### 2.3 State colours

| State | Background | Text | Symbol |
|---|---|---|---|
| "Disponibile" | `#e3f2e7` | `#1b5e31` | ✓ |
| "Già comprato" | `#e6eefb` | `#1d4a8f` | ✓ |
| "Esaurito" | `#fbe6e4` | `#9b2318` | ⊘ and strikethrough |
| "Da scegliere" | `#fff3d6` | `#7a4b00` | ? |
| Test tool | `#fffbea` | — | dashed `#b98a00` border, "PROVA" label |

### 2.4 Typography

| Token | Value | Use |
|---|---|---|
| `--font-display` | `Georgia, "Iowan Old Style", "Times New Roman", serif` | `h1` and brand only |
| `--font-body` | `system-ui, -apple-system, "Segoe UI", Roboto, sans-serif` | Everything else |

| Level | Size | Weight | Where |
|---|---|---|---|
| `h1` | 1.75rem `--font-size-xl` | 400, serif | Screen title, one per screen |
| `h2` | 1.25rem `--font-size-lg` | 700 | Result groups, departments |
| Label | 0.875rem `--font-size-sm`, uppercase, 0.06em tracking | 700 | Department above cart rows |
| Price | 1.25rem `--font-size-lg` | 700 | Card and total |
| Body | 1rem `--font-size-md`, line-height 1.5 | 400 | Default text |
| Meta | 0.875rem `--font-size-sm`, muted | 400 | Units, "circa", notes |

- System fonts only, so the prototype opens offline from disk.
- One serif element per screen: the title.
- Numbers are always sans and bold.

### 2.5 Spacing

| Token | Value | Use |
|---|---|---|
| `--space-1` | 0.25rem | Inside a component |
| `--space-2` | 0.5rem | Inside a component |
| `--space-3` | 0.75rem | Inside a component |
| `--space-4` | 1rem | Between components |
| `--space-5` | 1.5rem | Between groups |
| `--space-6` | 2rem | Between sections |

### 2.6 Shape and elevation

| Token | Value | Use |
|---|---|---|
| `--radius-sm` | 0.5rem | Fields, rows |
| `--radius-md` | 1rem | Cards, panels |
| `--radius-lg` | 1.5rem | Total bar on mobile, summary sheet |
| `--radius-pill` | 999px | Buttons, chips, stepper, tags |
| `--shadow` | `0 1px 2px rgb(31 42 31 / .06), 0 4px 12px rgb(31 42 31 / .06)` | Cards and total bar only |
| `--tap-size` | 2.75rem (44px) | Minimum touch target |

### 2.7 Motion

- Only under `prefers-reduced-motion: no-preference`.
- Toast slides in from below in 160ms.
- Buttons change colour in 120ms.
- No carousels, parallax or autoplaying animation.

---

## 3. Components

Every component is described with the same three fields: **Use**, **Look**, **States**.

### 3.1 Buttons

| Variant | Use | Look |
|---|---|---|
| Primary | One per view: "Aggiungi", "Trasforma in carrello", "Conferma" | Green pill, white text, weight 600 |
| Secondary | Alternative actions | White pill, `--color-border-strong` border, green text |
| Link | "Annulla", "Cerca «…»" | Green underlined text |
| Icon | − / + and remove | 44px circle |
| Full-width CTA | Bottom of the cart on mobile | Primary, 100% wide, 52px high |

- **States:** hover one shade darker · pressed moves down 1px · focus 3px blue ring, 2px offset · disabled grey background, dashed border, reason written next to it (PRE-06).

### 3.2 Product card

- **Use:** every product in the catalogue (PRE-04).
- **Look:** identical structure for every product, white surface, `--radius-md`, `--shadow`.

```
┌──────────────────────┐
│ [status tags]        │  top left, over the image
│        IMAGE         │  4:3, --color-surface-alt background
├──────────────────────┤
│ Product name         │  1rem, 600, max 2 lines
│ Brand · format       │  meta
│ € 2,49   € 4,98/kg   │  price + unit on one line
│ [ − 2 + ] circa 400 g│  loose items only (PRE-08)
│ [     Aggiungi     ] │  primary, full width
└──────────────────────┘
```

- **States:** sold out shows a greyscale image, the ⊘ tag and a disabled button with its reason.
- **Variant "shop"** (home shelves, reference 06): square white image area, status tag top right, then price (small) → name (1.25rem) → brand · format → stepper → outline "Aggiungi" full width → availability line with a green dot.

### 3.3 Quantity selector

- **Use:** loose products, in the card and in the cart row.
- **Look:** one pill `−  value  +` on `--color-surface-alt`. The estimate sits on the same line in an ochre badge: "circa 400 g · € 1,99".
- **States:** − is disabled at the minimum quantity.

### 3.4 Status tags

- **Use:** product and row status (PRE-05).
- **Look:** small pill with symbol, word and colour from §2.3.
- **States:** none. Never colour alone, never icon alone.

### 3.5 Criteria chips

- **Use:** active search criteria (PRE-07).
- **Look:** bordered pill, text and `×`, 44px touch area. Horizontally scrollable row on mobile.
- **States:** hover switches to a white background; removing a chip restores the results.

### 3.6 Cart row

- **Use:** one line per product in the cart and summary (PRE-09).
- **Look:** 48px thumbnail · name and unit · stepper · price aligned right. No shadow.
- **States:** sold out has a pink background, dashed border and struck-through price · an estimated price shows "circa".

### 3.7 Total bar

- **Use:** always-visible total in the cart (PRE-09).
- **Look:** fixed at the bottom, white, upward shadow, `--radius-lg` top corners on mobile. Left: "Totale (circa)" and amount at 1.25rem bold. Right: the CTA.
- **States:** CTA disabled, with its reason, when every product in the cart is sold out. An empty cart shows the empty state instead of the bar.

### 3.8 Messages

| Type | Use | Look |
|---|---|---|
| Toast | Confirmation with "Annulla" | Dark background, light green link, above the total bar |
| Notice | Warnings and information | State background with a leading symbol |
| Empty state | Empty list, no results, empty cart | Centred card, one sentence, one action |

### 3.9 Test tool

- **Use:** "Simula esaurimento" and other simulations (PRE-12).
- **Look:** pale yellow box, dashed border, "PROVA" label.
- **States:** none. It must never look like part of the product.

### 3.10 Hero

- **Use:** opening of the home; the current slide title is the screen `h1`.
- **Look:** full-width dark-cream band, product images scattered like a flat-lay (soft shadow, slight rotations, middle kept clear); centred eyebrow, serif `h1` up to 3.5rem, one uppercase primary action; pager below. On phones the message sits on a white panel.
- **States:** three slides from `data/content.js`, changed only by the user (no autoplay) · current dot wide and dark.

### 3.11 Department selector

- **Use:** departments on the home ("showcase") and above the catalogue results ("tiles").
- **Look:** tiles — 7.5rem tiles, image in a dark-cream square, name below (reference 03). Showcase — big image with shadow, name below, no tile (reference 06). Both scroll in one row on phones.
- **States:** hover darker border or underlined name · current department filled green, white text, underlined name · "Tutti" tile in the catalogue.

### 3.12 Product shelf

- **Use:** a titled row of products on the home.
- **Look:** `h2` on the left, underlined "Vedi tutti i prodotti" on the right; horizontally scrolling row of "shop" cards, 4 per page (3 on tablets, 2 on phones), snapping to cards; pager below.
- **States:** pager hidden when everything fits · link omitted when there is no page to open ("Già comprati") · scroll position kept when the cart changes.

### 3.13 Shopping modes

- **Use:** the home band that maps reference 06 "Shop by Lifestyle" to the ways the app helps (list, already bought, loose items, search, catalogue).
- **Look:** full-width dark-cream band, centred `h2`; 6rem pastel circles (state background colours) with an image, title, one muted line.
- **States:** hover enlarges the circle and underlines the title.

### 3.14 Account

- **Use:** login funnel and account menu in the header (requested 2026-11-23). Simulated: the test account lives in `data/users.js`.
- **Look:** logged out — green "Accedi" pill opening a panel under it: step label "Passo 1 di 2", one question as `h2`, one field, full-width primary button; step 2 shows the email with "Cambia email". The test credentials sit in a dashed yellow box (PRE-12). Logged in — outline pill with an initial avatar and "Ciao, Nome", opening name, email and "Esci".
- **States:** field errors written under the field and announced (empty, invalid, unknown email, wrong password) · loading: button disabled, "Accesso in corso…" · Esc or × closes the panel · after login the panel closes and a toast confirms.
- **Phones:** the logged-in pill shows only the avatar (the name stays in its accessible label); the panel opens under the button across the full header width, with 16px side margins.

### 3.15 Pager

- **Use:** under the hero and the shelves.
- **Look:** ‹ › arrows (44px) around dots; dots have a 24px hit area, the current one is wide and dark.
- **States:** shelf dots are for pointer users only; keyboard users use the arrows.

---

## 4. Layout

### 4.1 Top bar

- Present on every screen, white, three rows (reference 06), not sticky:
  1. Notice strip: forest green, white text, one sentence.
  2. Header layout requested on 2026-11-30: brand (serif, link to the home) · address chip (📍 delivery address, grey pill) · pill search over the catalogue with a green "Cerca" button · account (3.14) · cart pill with total and count. The "La tua lista" button is gone: row 3 already has "Lista".
  3. "Reparti" dropdown · pill navigation "Lista" · "Catalogo" · "Carrello" with the tomato count badge (PRE-02) · two shortcuts on the right (label + bold value).
- Current item: light green background, bold, underline.
- Phones, three lines: ☰ menu button (grey circle) · brand · account · cart (icon and count, total in the label) / address chip / ← back (not on the home) · search · round green search button. Row 3 opens under the menu button and closes on navigation; the shortcuts are hidden (they repeat the navigation).

### 4.2 Screens

| Screen | Structure, top to bottom |
|---|---|
| Home | Same sequence as reference 06: hero slider (full width) · "Fai la spesa per reparto" showcase · "Fai la spesa a modo tuo" band (full width) · "Già comprati" shelf · one shelf per department. Sections spaced 3rem apart |
| "Lista" | Single column, max 32rem: serif `h1` · guiding sentence · text area · primary button · result rows with status |
| "Catalogo" | Large pill search · department selector · criteria panel · criteria chips · bold result count · groups with `h2` and a card grid |
| "Carrello" | Department labels · rows · test tool · fixed total bar |
| "Riepilogo" | Centred white sheet with `--radius-lg` · compact rows without stepper · total with a double rule above · "Torna alla lista" |

- Maximum content width: 72rem (`--container`).

### 4.3 Responsive

| Width | Card grid | Behaviour |
|---|---|---|
| < 600px | 1 column, 2 if cards stay ≥ 10rem | Collapsible criteria, scrollable chips, full-width CTA in the total bar |
| 600–1024px | 2–3 columns | Navigation always visible |
| > 1024px | 4 columns, `minmax(14rem, 1fr)` | Total bar aligned to the container |

- Minimum side margin 16px.
- No horizontal page scrolling (PRE-11).

---

## 5. Content

### 5.1 Images

- Today product images are emoji from `data/catalog.js`.
- Real photos go in `assets/images/`: product cut out or on a light neutral background, warm light, front or top-down framing, 4:3 ratio.
- Alt text comes from the data file.

### 5.2 Text

- All visible text comes from `data/`, never from HTML or JavaScript.
- Estimates always carry the word "circa" (PRE-08).

---

## 6. Accessibility checklist

| Rule | Value | Spec |
|---|---|---|
| Text contrast | ≥ 4.5:1 | — |
| Input border contrast | ≥ 3:1 | — |
| Colour never the only signal | symbol + text + colour | PRE-05 |
| Focus always visible | 3px `--color-focus` ring | PRE-10 |
| Touch target | ≥ 44px | — |
| Disabled actions | dashed border + written reason | PRE-06 |
| Reduced motion | animations off | — |
