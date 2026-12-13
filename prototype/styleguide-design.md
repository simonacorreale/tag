# Design styleguide — Spesa a casa

The visual language of the prototype. Token values live in `css/variables.css`; this guide describes them and the CSS applies them.

---

## 1. About this guide

### 1.1 Scope

- Covers the visual layer of the prototype: foundations, components, layout and content.
- The specification rules PRE-01…PRE-11 remain binding. This guide decides how they look, it does not replace them.
- Visible UI text stays in Italian, because it comes from `data/`. Italian labels are quoted as they appear on screen.

### 1.2 Sources and priority

1. **Specification (PRE rules)** — always wins.
2. **Reference notes** in `reference/*.md` — override this guide. A conflict with a PRE rule is flagged, not silently resolved.
3. **This guide** — updated whenever a note changes.

> Status: notes filled for 01, 02, 03; 04, 05, 06 still empty (images only).

| Reference | Note says | Applied as |
|---|---|---|
| 01 | Like the orderly, classic, "organic/material" look; avoid its icons and its crowded composition; use for presentational images | Hero basket seen from above, soft shadows (3.10), wide spacing between home sections, no decorative icons |
| 02 | Cards are interesting; nothing else | Product card (3.2) |
| 03 | Like the "All / Burgers / Pizza" selectors; the rest is too heavy | Department selector (3.11) |

### 1.3 Open conflicts with the specification

- **Home screen:** STR-01 lists only Lista · Catalogo · Carrello. The home (requested 2026-11-23) is reached from the brand and is the default route; the main nav is unchanged.
- **Department filter:** STR-03/04 do not include it. Added as `#/catalogo?reparto=<id>` to make the department tiles work.
- **Departments:** the specification has 5. Since 2026-12-12 there are 13 with subcategories (`&sotto=<id>`), plus "Promozioni" and "Top seller", which collect products of every department.
- **Home layout = reference 06 (requested 2026-11-23, "exactly the same page"):** it overrides the exclusions below for the home only — full-width hero slider, scrolling shelves with arrows and dots. Still left out: promo codes (discounted prices came with "Promozioni" on 2026-12-12), star ratings, diet icons, store picker (no data, outside moment B).
- **Cart as a drawer:** STR-07 describes a cart screen. Requested 2026-12-10: the cart opens as a side drawer over any screen (3.17), logged in or not; `#/carrello` opens the drawer over the home.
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
| [06 Grocery homepage](reference/06-web-grocery-homepage.md) | Whole home page and the header | Requested as the exact layout (1.3) |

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
| `--color-highlight` | `#e8a83e` ochre | "circa" estimate badge, hero band | text `#2b1d0e` 7.9:1 |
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

- **On offer:** tomato tag "↓ −20%" and the previous price struck through after the current one, introduced by "Prezzo precedente" for screen readers.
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
- **Quick filter:** "Solo sfusi, a prezzo stimato", a toggle pill under the department selector, only in departments with loose items ("Frutta e verdura"). On: green fill, check mark and a line on the estimated price. Kept in the address as `&sfusi=1`.

### 3.6 Cart row

- **Use:** one line per product in the cart and summary (PRE-09).
- **Look:** 48px thumbnail · name and unit · stepper · price aligned right. No shadow.
- **States:** sold out has a pink background, dashed border and struck-through price · an estimated price shows "circa".

### 3.7 Total bar

- **Use:** always-visible total at the bottom of the cart drawer (PRE-09).
- **Look:** fixed at the bottom, white, upward shadow, `--radius-lg` top corners on mobile. Left: "Totale (circa)" and amount at 1.25rem bold. Right: the CTA.
- **States:** CTA disabled, with its reason, when every product in the cart is sold out. An empty cart shows the empty state instead of the bar.

### 3.8 Messages

| Type | Use | Look |
|---|---|---|
| Toast | Confirmation with "Annulla" | Dark background, light green link, above the total bar |
| Notice | Warnings and information | State background with a leading symbol |
| Empty state | Empty list, no results, empty cart | Centred card, one sentence, one action |

### 3.9 Sell-out during the shopping

- **Use:** a product in the cart sells out on its own after a few interactions (COM-10, requested 2026-12-12; it replaces the test command). Settings in `data/scenario.js`.
- **Look:** no element of its own: the cart row turns "Esaurito" (3.6), the notice and "Scegli un sostituto" appear, and a toast says what happened.
- **States:** outside the cart drawer the toast has "Vedi carrello" · once per order · never while the person is typing, in another dialog, on the login page or in the checkout.

### 3.10 Hero

- **Use:** opening of the home; the current slide title is the screen `h1`.
- **Look:** (requested 2026-12-12, from reference 04, without its offer labels) full-width ochre band (`--color-highlight`) with a horizontal forest-green basket full of Azzicco products in the centre. Over the basket, centred: eyebrow, serif `h1` up to 3.5rem and two uppercase actions, all on a dark green veil that fades before the rim. Pager below. Basket and actions are the same on every slide.
- **Actions:** primary "Scrivi la tua lista", ochre, to the list · secondary "Cerca prodotto", white outline, to the catalogue with the cursor in the search field (`?cerca=1`). Side by side; one under the other on phones.
- **Height:** half of the screen, 21–30rem (44% and 19–24rem on phones), so the departments below always show. On phones the basket is cropped at the sides.
- **Image:** `assets/brand/hero/cestino.webp`, transparent, so the band colour is set in CSS. Built from the catalogue photos; every package carries the logo, apple and orange have a sticker with the brand mark.
- **States:** three slides from `data/content.js`, changed only by the user (no autoplay) · current dot wide and dark.

### 3.11 Department selector

- **Use:** departments on the home ("showcase") and above the catalogue results ("tiles").
- **Look:** tiles — "Tutti" + 15 departments in two rows of 8, image in a dark-cream square, name below (reference 03); up to 64rem one scrolling row that brings the current tile into view. Under the tiles, the subcategories as pills, "Tutto" first. Showcase — big image with shadow, name below, no tile (reference 06). Both scroll in one row on phones. "Promozioni" always comes first among the departments.
- **States:** hover darker border or underlined name · current department filled green, white text, underlined name · "Tutti" tile in the catalogue.

### 3.12 Product shelf

- **Use:** a titled row of products on the home.
- **Look:** `h2` on the left, underlined "Vedi tutti i prodotti" on the right; horizontally scrolling row of "shop" cards, 4 per page (3 on tablets, 2 on phones), snapping to cards; pager below.
- **States:** pager hidden when everything fits · link omitted when there is no page to open ("Già comprati") · scroll position kept when the cart changes.

### 3.13 Drawn icons

- **Use:** departments, delivery, payment and header symbols (requested 2026-12-12). They replaced the emoji everywhere except product images. The "Fai la spesa a modo tuo" band that was here was removed the same day.
- **Look:** inspired by the suits of Neapolitan playing cards — heavy ink outline `#1a1410`, flat red `#d4301f`, yellow `#f4c430`, green `#1f7a43`, blue `#2257a5`, cream `#fff6dd`, engraving-like hatching. Top seller is a cup, Promozioni a coin, Cura della casa a broom drawn like a club.
- **Files:** one editable SVG each in `assets/icons/reparti/` and `assets/icons/interfaccia/`, 96 × 96, parts in named groups. Interface icons have thicker lines and fewer details, so they read at 18px; those used on green buttons have a cream outline.
- **Size:** `.art`, 1.25em: it follows the font size of its container. Always decorative (empty `alt`), with a text next to it.

### 3.14 Account and login page

- **Use:** log in or sign up on one page, `#/accedi` (requested 2026-12-12; it replaces the two-step panel). Accounts live in memory; the ready one is in `data/users.js`.
- **Look:** header, logged out — green "Accedi" pill, a link to the page. Page — centred white sheet, max 30rem: serif `h1`, one sentence, two tabs "Accedi" / "Crea un account" (`#/accedi?modo=registrazione`), one form, full-width primary button. Header, logged in — outline pill with an initial avatar and "Ciao, Nome", opening name, email and "Esci".
- **States:** errors written under each field and announced, focus on the first one · loading: button disabled, "Accesso in corso…" · after login the person goes back to the page they came from and a toast confirms · what was typed is kept when switching tab.
- **Phones:** the logged-in pill shows only the avatar (the name stays in its accessible label); its panel opens under the button across the full header width, with 16px side margins.

### 3.15 Pager

- **Use:** under the hero and the shelves.
- **Look:** ‹ › arrows (44px) around dots; dots have a 24px hit area, the current one is wide and dark.
- **States:** shelf dots are for pointer users only; keyboard users use the arrows.

### 3.16 Address picker

- **Use:** change the delivery address from the header (requested 2026-12-10, layout from the screenshot shared that day). Simulated: streets of the delivery area in `data/content.js` → `addressPicker.streets`; saved addresses and the "current position" in `data/users.js` → `household.savedAddresses`, `household.simulatedLocation`.
- **Look:** the header address chip is a button with a ▾. It opens a white modal (native `<dialog>`, `--radius-lg`, dark backdrop):
  1. Big bold sans title "Dove ti portiamo la spesa?" + round grey ✕.
  2. Recommended row: green "Consigliato" tag · "Condividi la tua posizione" + one line · light green pill "Condividi".
  3. Saved addresses separated by hairlines: drawn icon (3.13) · "Nome - Via, civico" · muted notes for the rider · "✓ In uso" on the current one · round grey ✎ edit button.
  4. Sticky footer, a soft rule above: full-width light green pill "Aggiungi un nuovo indirizzo". The list scrolls under it.
- **Flow:** a saved address applies at once · ✎ opens the form filled in, "Salva" goes back to the list (if it is the address in use, the header updates too) · "Aggiungi" → street search → house number (required), notes, name → "Consegna qui" saves it on top of the list and uses it · "Condividi" waits ("Cerco…") then opens the form with the simulated position.
- **States:** search hint under 2 letters · "not in the delivery area" message (yellow) · missing house number written under the field · ← goes back one step · Esc, ✕ or a click on the backdrop closes it and focus returns to the chip · the page under it does not scroll.
- **Phones:** bottom sheet with rounded top corners, full width.

### 3.17 Cart drawer

- **Use:** the cart (STR-07 / COM-09), opened from the header pill, the "Carrello" nav item and the footer, on every screen, logged in or not (requested 2026-12-10).
- **Look:** native modal `<dialog>` sliding in from the right, full height, 30rem wide, rounded on the left edge, cream background, dark backdrop. White header: serif `h2` "Il tuo carrello" + count + round grey ✕. Scrolling body: guiding sentence · sold-out notice · department labels with cart rows (3.6). Total bar (3.7) fixed at the bottom of the drawer with a full-width CTA.
- **States:** empty cart → empty state "Vai alla lista" · rows update live, scroll and focus kept · removing a row shows the toast with "Annulla" inside the drawer · "Prenota la consegna" closes it and opens the checkout (3.18) · Esc, ✕ or a click on the backdrop closes it and focus returns to the button that opened it · the page under it does not scroll.
- **Phones:** full screen, no rounded edge.

### 3.18 Delivery slot picker

- **Use:** step 1 of the checkout (requested 2026-12-10): choose when the shopping arrives. Data in `data/delivery.js`.
- **Look:** address row with "Cambia" (opens 3.16) · "Il prima possibile" card (⚡, minutes, fee) · day tabs (Oggi, Domani, then short weekday; date; cheapest fee or "Completo" struck through) · grid of slot buttons: time, fee, a tag ("🌿 Fascia verde", "⏳ Ultimi posti").
- **States:** selected = green fill, 2px green border and ✓ · full or too close to now = dashed grey with "Completa" / "Non più prenotabile" (PRE-06) · express disabled outside its hours with the reason written · a day with no free slot shows a yellow message · after choosing, a green box confirms the slot and until when it is held (`holdMinutes`) · "Continua al pagamento" disabled with its reason until a slot is chosen.

### 3.19 Payment

- **Use:** step 2 of the checkout. Nothing is charged and nothing leaves the page; card fields have `autocomplete="off"` so the browser never stores them.
- **Look:** delivery recap with "Cambia" · two method cards with a radio (card, pay on delivery); the chosen one is green with a 2px border · card form in a white box: number (grouped by 4, brand shown on the right), expiry MM/AA, CVC, holder · full-width "🔒 Paga 12,94 €" (or "Conferma l'ordine" on delivery).
- **Flow:** validation (card number with 16 digits, any invented one; 15 for American Express, expiry, CVC, name) → "Pagamento in corso…" → card declined (test card) → red message and back to the form · accepted → summary. A slot no longer held sends the customer back to step 1.

### 3.20 Substitute picker

- **Use:** a product that runs out can be replaced by a similar one, chosen by comparing them (requested 2026-12-10). From a sold-out cart row ("⇄ Scegli un sostituto": replaces it, same quantity and row position, undoable from the toast) and from a sold-out card in the catalogue ("⇄ Vedi alternative": adds the choice). The button appears only when there is at least one alternative.
- **Candidates** (`App.cart.substitutes`): available products of the same type; when some share a word of the name ("lavatrice"), only those. Order: same name (another brand or size) · words in common · bought before · closest price per kg/l. At most 4.
- **Look:** modal (3.16 shell) as wide as its columns, up to 64rem. Products side by side as 11–14rem columns whose rows line up (CSS subgrid): 7.5rem-high photo · eyebrow ("Nel carrello"/"Cercavi" on the sold-out one, "Stesso prodotto, altra marca/altro formato") · name · brand and format · price · price per kg/l (not repeated for loose items) · difference per kg/l against the sold-out one (▼ green "in meno", ▲ yellow "in più") · quantity carried over + "Sostituisci". The sold-out column is dashed and grey with "⊘ Esaurito". Tags on the photo: "€ Più conveniente" (lowest price per kg/l), "✓ Già comprato". Footer: "Togli dal carrello".
- **States:** no alternative → message + "Cerca «…» nel catalogo" · loose ↔ packaged keeps quantity 1 and says so · nothing ever scrolls sideways.
- **Responsive:** over 64rem, columns of 11–14rem that shrink to fit · up to 64rem, a vertical list: the sold-out product on top, compact, then one row per alternative (photo, text, button on the right) · up to 37.5rem, a bottom sheet with the button full width under each product.

---

## 4. Layout

### 4.1 Top bar

- Present on every screen, white, two rows (reference 06; its notice strip was removed on 2026-12-12), sticky:
  1. Header layout requested on 2026-11-30: brand (serif, link to the home) · address chip (📍 delivery address, grey pill, opens the address picker 3.16) · pill search over the catalogue with a green "Cerca" button · account (3.14) · cart pill with total and count, opening the cart drawer (3.17). The "La tua lista" button is gone: row 2 already has "Crea la tua lista".
  2. Pill navigation "Crea la tua lista" · "Catalogo". The "Reparti" dropdown and the loose-items shortcut were removed on 2026-12-12: departments are in the catalogue, loose items are a filter there (3.5).
- Current item: light green background, bold, underline.
- Tablets (up to 72rem), three lines: brand · address (cut with an ellipsis when long) · account · cart / search on its own full-width line / row 2 as on desktop. Up to 48rem the cart pill shows only icon and count, with the total in the label.
- Phones, three lines: ☰ menu button (grey circle) · brand · account · cart (icon and count, total in the label) / address chip / ← back (not on the home) · search · round green search button. Row 2 opens under the menu button and closes on navigation.

### 4.2 Screens

| Screen | Structure, top to bottom |
|---|---|
| Home | Same sequence as reference 06: hero slider (full width) · "Fai la spesa per reparto" showcase · "Già comprati" shelf · shelves for Promozioni, Top seller and the departments marked `shelf` in `data/catalog.js`. Sections spaced 3rem apart |
| "Lista" | Single column, max 32rem: serif `h1` · guiding sentence · text area · primary button · result rows with status |
| "Accedi" | Centred white sheet, see 3.14 |
| "Catalogo" | Large pill search · department selector · subcategories · quick filter for loose items (3.5) · criteria panel · criteria chips · bold result count · groups with `h2` and a card grid |
| "Carrello" | Not a screen: side drawer, see 3.17 |
| "Cassa" | Stepper "Consegna — Pagamento — Fatto" · two columns: step content (3.18 or 3.19) and a sticky white "Il tuo ordine" card (thumbnails, Spesa, Consegna, Totale stimato with a double rule, "Modifica" opens the cart drawer). Tablets and phones: one column, the order card first |
| "Riepilogo" | Centred white sheet with `--radius-lg` · order number · cream box "Quando / Dove / Pagamento" · compact rows without stepper · Spesa and Consegna lines · total with a double rule above · "Nuova spesa" |

- Maximum content width: 72rem (`--container`).

### 4.3 Responsive

| Width | Card grid | Behaviour |
|---|---|---|
| < 600px | 1 column, 2 if cards stay ≥ 10rem | Collapsible criteria, scrollable chips, full-width CTA in the total bar |
| 600–1024px | 2–3 columns | Navigation always visible |
| > 1024px | 4 columns, `minmax(14rem, 1fr)` | Total bar aligned to the container |

- Minimum side margin 16px.
- No horizontal page scrolling (PRE-11).

### 4.4 Footer

- Present on every screen, under the content (requested 2026-12-10). Texts in `data/content.js` → `footer`.
- Dark-cream band (`--color-surface-alt`, like the home bands), four columns: brand + tagline · "Fai la spesa" (Home, Crea la tua lista, Catalogo, Carrello opening the drawer) · "Reparti" (from `data/catalog.js`, in two columns) · "Consegna e aiuto" (plain text).
- Green strip: copyright · prototype note · "↑ Torna su" (scrolls up and moves focus to the brand).
- Current page: bold + underline. Links 44px tall.
- Tablets: brand on its own row, three columns below. Phones: two columns, help across the full width, strip stacked.

---

## 5. Content

### 5.1 Images

- Products without a photo show the emoji in `data/catalog.js`.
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
