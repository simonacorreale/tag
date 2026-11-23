# Prototype specification — Building the online grocery basket

**Date:** 2026-11-02
**Sources:** `../tag/research/brief.md` · `../tag/research/notes/all-results/2026-10-25-user-stories-from-features.md` · `../tag/research/notes/all-results/hmw.md` · `../tag/research/notes/all-results/valutazione-concetti.md` · `../tag/research/notes/2026-10-10-interview-note-federica-franco-p1.md` · `../tag/research/notes/2026-10-25-interview-note-luca-volpi-p2.md`

The specification is technology-agnostic. Structure (§5), presentation (§6) and behaviour (§7) are built separately.

UI labels are quoted in Italian, the language of the prototype, followed by an English gloss. Concept names keep their original Italian name in brackets so they can be traced back to the sources.

```
User story (US) → Requirement (RQ) → Structure (STR) → Presentation (PRE) → Behaviour (COM) → Verification (CA)
```

## 1. Personas

| ID | Persona | Source |
|----|---------|--------|
| P1 | Shift worker without a car, 30 years old: shops for herself and her partner with large stock-up orders of heavy products; works the morning shift. | `../tag/research/notes/2026-10-10-interview-note-federica-franco-p1.md` |
| P2 | Father of two whose remote-working days change every week: shops for four and orders all the groceries about once a month. | `../tag/research/notes/2026-10-25-interview-note-luca-volpi-p2.md` |

## 2. Selected stories

**Clusters**

| K | Cluster | Moment | HMW | Stories |
|---|---------|--------|-----|---------|
| K-01 | Finding the right product | B | HMW1, HMW2, HMW3 | US-01, US-02, US-03, US-04 |
| K-02 | Understanding what is being ordered | B | HMW4 | US-05, US-06 |
| K-03 | Keeping basket cost and contents under control | B | HMW5 | US-07, US-08 |
| K-04 | Missing products: availability, substitutions, charges | B/S/R | HMW3 | US-10, US-14, US-15 |
| K-05 | Paying | S | — | US-09 |
| K-06 | Delivery window and place | S/R | HMW6 | US-11, US-12, US-13 |

Brief moments: **B** = building the basket · **S** = handling substitutions, payment and confirmation · **R** = receiving the order.

The brief asks to choose **a single moment**. The four concepts rated [strong] on all three axes (8 My pantry, 9 The list that translates, 14 In pieces not grams, 15 Weight translated) all fall in **B**, so the prototype covers moment B. According to the evaluation, once the moment is chosen, concepts outside that moment become [out].

| US | Cluster | Persona | Moment | I want… | …so that | Strength | Selected | Reason |
|----|---------|---------|--------|---------|----------|----------|----------|--------|
| US-01 | K-01 | P2 | B | to see the product I searched for before products that merely contain the word | I find the product without refining the search | strong | yes | Criterion 1: linked to concepts 8 and 9, [strong] on all axes. |
| US-02 | K-01 | P2 | B | to narrow the results to the few that fit what I need | I choose without scrolling through pages | strong | yes | Criteria 2 and 3: [strong] story; concepts 2 and 10 [strong] on valuable and feasible, [weak] only on relevant; sits on the same search screen as US-01. |
| US-03 | K-01 | P2 | B | to know whether the product is not sold or the word doesn't match | I understand whether I made a mistake or the product isn't there | weak | no | Criterion 2: [weak] story; concept 12 [weak] on relevant (generic search). |
| US-04 | K-01 | P1 | B | to be notified when a new product arrives online | I get it while I still want it | weak | no | Criteria 1 and 2: [weak] story, no evaluated concept. |
| US-05 | K-02 | P1 | B | to enter the quantity of loose fruit and vegetables in terms I understand | I understand what I am ordering | strong | yes | Criterion 1: linked to concepts 14 and 15, [strong] on all axes. Concept 5 is [out] and is not used. |
| US-06 | K-02 | P1 | B | to recognise every product at a glance in the catalogue | shopping in the app is no longer awkward | strong | yes | Criteria 2 and 3: [strong] story; the catalogue is needed by the flow anyway. No evaluated concept. |
| US-07 | K-03 | P1 | B | to see which offers apply to my basket, including those that remove the delivery fee | I get free delivery on the big order | weak | no | Criteria 1 and 2: [weak] story; concepts 16 and 17 [weak] on relevant (offers are not a theme of the brief). |
| US-08 | K-03 | P2 | B | to check the whole basket quickly before confirming | I remove what I added on impulse, without wasting time | weak | yes | Criterion 3: [weak] story but it closes the flow (I check the basket → I confirm). |
| US-09 | K-05 | P1 | S | to pay with meal vouchers | I use them without switching to another service | weak | no | Criterion 1: outside moment B. |
| US-10 | K-04 | P1 | S | to mark the products that must never be substituted, while accepting substitutions for the rest | expensive products or ones I care about are left out, not substituted | strong | no | Criterion 1: outside moment B. |
| US-11 | K-06 | P1 | S | to hold a delivery window before completing the basket | I get the window I want | weak | no | Criterion 1: outside moment B. |
| US-12 | K-06 | P2 | R | to receive the order, refrigerated, when nobody is at home | I don't have to be sure I'll stay home waiting | strong | no | Criterion 1: outside moment B; concept 7 is also [weak] on feasible (hardware). |
| US-13 | K-06 | P2 | R | to move the delivery window after ordering | delivery arrives when I'm actually home | weak | no | Criterion 1: outside moment B. |
| US-14 | K-04 | P1 | B | not to be able to order a product already sold out at the store preparing the order | I don't have to accept the basic product as a substitute | strong | yes | Criteria 2 and 4: [strong] story; concept 3 [strong] on valuable and relevant (B), [weak] on feasible → **declared simulation**. |
| US-15 | K-04 | P1 | R | to pay only for what is delivered | I don't have to wait for the refund after paying | strong | no | Criterion 1: outside moment B. |

**Limits and contradictions**
- US-14: P1 says the order is prepared at the nearest store (Q21); desk research says Esselunga handles fresh products from a central warehouse. The prototype speaks of a "preparation point" without deciding which of the two it is.

## 3. Functional requirements

| RQ | From US | Linked concept | Requirement | Acceptance criteria |
|----|---------|----------------|-------------|---------------------|
| RQ-01 | US-01 | 8 My pantry (La mia dispensa) · 9 The list that translates (La lista che si traduce) | Search shows results in three groups, in this order: **Già comprati** (Already bought: products from the household's history), **Il prodotto** (The product: products of the searched type), **Contiene la parola** (Contains the word: everything else). Shopping can also start from a **list**: each item becomes the product bought last time. | CA1: searching "arancia" (orange), the oranges already bought appear first, then the other oranges, then orange juice and orange chocolate. CA2: each group has its own heading; an empty group is not shown. CA3: when a list of items is entered, items present in the history go into the basket as the product bought last time. CA4: items without history stay "da scegliere" (to choose) and link to a search for that item. |
| RQ-02 | US-02 | 10 Choose by criterion (Scegli per criterio) · 2 Search filters (Filtri sulla ricerca) | The person states what matters (brand, format, price per kg/l) and the results shrink to those that match; results can be sorted by price per kg/l. | CA1: each active criterion narrows the list and appears as a removable label. CA2: the number of results updates immediately. CA3: removing a criterion restores the previous results. |
| RQ-05 | US-05 | 14 In pieces, not grams (In pezzi, non in grammi) · 15 Weight translated (Il peso tradotto) | Loose fruit and vegetables are ordered **by the piece**; next to the quantity, the estimated weight, the estimated price and a readable phrase appear ("circa 3 mele, 540 g" — about 3 apples, 540 g). | CA1: changing the pieces immediately updates the weight and price estimate. CA2: in the basket the line shows pieces, estimated weight and the note "il prezzo finale segue il peso reale" (the final price follows the actual weight). |
| RQ-06 | US-06 | — | Every product is presented with an identical card: large image, name, brand, format, price, price per kg/l. | CA1: all cards have the same elements in the same order. CA2: the card stays readable on a phone screen. |
| RQ-08 | US-08 | — | Before confirming there is a **quick review** of the basket: one line per product, grouped by department, with single-gesture quantity change and removal, and the total always visible. | CA1: removing a product asks for no confirmation and can be undone from the message that appears. CA2: the total updates immediately on every change. CA3: the order is confirmed from here and a summary appears. |
| RQ-14 | US-14 | 3 Sold-out tags (Tag sui prodotti esauriti) | Products sold out at the preparation point carry the **Esaurito** (Sold out) label and cannot be added to the basket. **Declared simulation:** availability comes from test data, not from real stock. | CA1: the Add action is disabled and the reason is written. CA2: if a product already in the basket sells out (test command), the quick review flags it and excludes it from the total. |

## 4. Non-functional requirements

| RNF | Requirement | Acceptance criterion |
|-----|-------------|----------------------|
| RNF-01 | Technology-agnostic: the specification names no languages, frameworks, libraries, platforms, file formats or APIs. | Reading the specification finds no technology names. |
| RNF-02 | The prototype is navigable and working, with interactive elements. | Every screen is reachable from navigation; every interaction in §7 gives a visible result. |
| RNF-03 | Three separate parts: structure, presentation, behaviour, built separately. | Each part of the prototype maps to a single section (§5, §6, §7) and carries the codes of the elements it implements. |
| RNF-04 | The prototype works on its own, with test data. | It works without a connection and without external services. |
| RNF-05 | Basic accessibility. | The whole flow can be completed without a mouse; the active element is always visible; every field has a label; changing messages are announced to assistive technologies; states are not distinguished by colour alone. |
| RNF-06 | Adapts to small and large screens. | From phone to desktop no content or function is lost and no horizontal scrolling is needed. |

## 5. Structure

| ID | Screen / component | Content | Satisfies |
|----|--------------------|---------|-----------|
| STR-01 | Main navigation | Items Lista (List), Catalogo (Catalogue), Carrello (Basket); number of products in the basket | RNF-02 |
| STR-02 | List screen | Labelled field to write items, one per line; action "Trasforma in carrello" (Turn into basket); outcome per item: "aggiunto: <product>" (added) or "da scegliere" (to choose) with a link to the search | RQ-01 |
| STR-03 | Catalogue screen | Labelled search field; results in the groups Già comprati / Il prodotto / Contiene la parola, each with a heading | RQ-01 |
| STR-04 | Criteria panel (inside STR-03) | Choice of brand, format and sorting by price per kg/l; active criteria as removable labels; number of results | RQ-02 |
| STR-05 | Product card | Image, name, brand, format, price, price per kg/l; status labels (Già comprato, Esaurito); Add action with its reason when disabled | RQ-01, RQ-06, RQ-14 |
| STR-06 | Loose quantity selector (inside STR-05 and STR-07) | − and + actions in pieces; weight and price estimate; phrase "circa N <product>, X g" | RQ-05 |
| STR-07 | Basket screen — quick review | Lines grouped by department: name, quantity, price, remove; warning about sold-out products; total always visible; Confirm action | RQ-05, RQ-08, RQ-14 |
| STR-08 | Summary screen | Confirmed products, total, note on the estimated prices of loose products; action "Nuova spesa" (New order) | RQ-08 |
| STR-09 | Message area | Temporary messages (product removed with an Undo action, confirmations), announced to assistive technologies | RQ-08, RNF-05 |
| STR-10 | Test command | Action "Simula esaurimento" (Simulate sell-out) that sells out a product in the basket; marked as a test tool | RQ-14 |

**Navigation**
```
List → (item to choose) → Catalogue → Basket → Summary → List
List ↔ Catalogue ↔ Basket   (always reachable from STR-01)
```

## 6. Presentation

| ID | Rule | Applies to | Satisfies |
|----|------|------------|-----------|
| PRE-01 | A single visual system for the whole prototype: same colours, typefaces and spacing. | All STR | RQ-06 |
| PRE-02 | The current navigation item is highlighted; the number of products in the basket is always visible. | STR-01 | RNF-02 |
| PRE-03 | Result groups are separated by a heading and clear space, always in the same order. | STR-03 | RQ-01 |
| PRE-04 | Product card with identical structure for all; the image dominates; hierarchy: name, then price, then details. | STR-05 | RQ-06 |
| PRE-05 | Status labels distinguishable by text and symbol, not by colour alone. | STR-05, STR-07 | RQ-01, RQ-14, RNF-05 |
| PRE-06 | Disabled action recognisable, with the reason written next to it. | STR-05 | RQ-14 |
| PRE-07 | Active criteria shown as labels with a mark to remove them; number of results prominent. | STR-04 | RQ-02 |
| PRE-08 | The weight and price estimate sits on the same line as the selector, with the word "circa" (about). | STR-06 | RQ-05 |
| PRE-09 | Compact review: one line per product, departments as headings, total fixed and always visible. | STR-07 | RQ-08 |
| PRE-10 | Visible interactive states: active element (focus), hover, pressed, disabled. | All interactive elements | RNF-02, RNF-05 |
| PRE-11 | On small screens: one column, stacked cards, collapsible criteria panel, total fixed at the bottom. | STR-03, STR-04, STR-07 | RNF-06 |
| PRE-12 | The test command is visually separated from the rest and labelled "prova" (test). | STR-10 | RQ-14 |

## 7. Behaviour

| ID | Behaviour | When it happens | Result | Acts on | Satisfies |
|----|-----------|-----------------|--------|---------|-----------|
| COM-01 | Navigate | The person chooses a navigation item or a link | The chosen screen appears; the current item updates | STR-01, PRE-02 | RNF-02 |
| COM-02 | Turn the list into a basket | The person chooses "Trasforma in carrello" | Each item is matched against the history: if present, the product bought last time goes into the basket; if not, the item stays "da scegliere" | STR-02, STR-09 | RQ-01 |
| COM-03 | Search | The person types a term and starts the search, or arrives from a "da scegliere" item | Results are split into the three groups, in order | STR-03, PRE-03 | RQ-01 |
| COM-04 | Apply a criterion | The person chooses brand, format or sorting | Results narrow or are reordered; the number updates; the criterion's label appears | STR-04, PRE-07 | RQ-02 |
| COM-05 | Remove a criterion | The person removes a label | Results return to what they were without that criterion | STR-04, PRE-07 | RQ-02 |
| COM-06 | Add to basket | The person chooses Add | The product goes into the basket and the number in the navigation grows; if the product is sold out the action does nothing | STR-01, STR-05, PRE-06 | RQ-08, RQ-14 |
| COM-07 | Estimate a loose quantity | The person changes the pieces of a loose product | Estimated weight = pieces × average weight; estimated price = weight × price per kg; the phrase "circa N …" updates | STR-06, PRE-08 | RQ-05 |
| COM-08 | Edit the basket | The person changes a quantity or removes a line | The line changes or disappears; a message appears with Undo, which restores the line | STR-07, STR-09, PRE-09 | RQ-08 |
| COM-09 | Calculate the total | On every basket change | Total = sum of available lines; loose products count at their estimated price, sold-out ones are excluded | STR-07, PRE-09 | RQ-05, RQ-08, RQ-14 |
| COM-10 | Simulate a sell-out | The person uses "Simula esaurimento" | A product in the basket becomes Sold out: the line is flagged and excluded from the total | STR-07, STR-10, PRE-05, PRE-12 | RQ-14 |
| COM-11 | Confirm | The person chooses Confirm with at least one available product | The summary appears; "Nuova spesa" empties the basket and returns to the List | STR-07, STR-08 | RQ-08 |
| COM-12 | Announce messages | Whenever a message appears or a result changes | The message is announced to assistive technologies without moving the person's position | STR-09 | RNF-05 |

**Test data** — not taken from the research.

| Data | Test values |
|------|-------------|
| Catalogue | ~30 products in 5 departments (fruit and vegetables, dairy, pantry, drinks, household). For each: name, type, department, brand, format, price, price per kg/l, loose yes/no, average weight of one piece (loose only), sold out yes/no. Must include: loose and packaged oranges, orange juice, orange chocolate, loose apples, at least 6 detergents of different brands and formats, at least 1 sold-out product. |
| Household history | ~10 products bought in the past, with the list item they correspond to (e.g. "latte" → Whole milk 1 l, brand A). Among them: one kind of orange. |
| Sample list | "latte", "pane", "mele", "limoni" (milk, bread, apples, lemons — the last one has no history). |
| Preparation point | A single point, with no real store or warehouse name. |

**Logic verification examples**

| COM | Input | Expected output |
|-----|-------|-----------------|
| COM-02 | List "latte, pane, limoni"; history with milk and bread | Milk and bread in the basket as the history product; "limoni" to choose |
| COM-03 | Term "arancia"; history with Tarocco oranges | Già comprati: Tarocco oranges · Il prodotto: the other oranges · Contiene la parola: orange juice, orange chocolate |
| COM-04 | Term "detersivo" (6 results) + format "1,5 l" + sort by price per litre | Only the 1.5 l detergents, from lowest to highest price per litre; number updated |
| COM-07 | Apples, 3 pieces, average weight 180 g, €2.50/kg | "circa 3 mele, 540 g" · ≈ €1.35 |
| COM-09 | Basket: milk €1.20 × 2, apples ≈ €1.35, sold-out product €3.00 | Total €3.75, with the note "prezzo stimato" (estimated price) on the apples |

**Declared simulations**
- Product availability (RQ-14): in the real service it requires real-time stock at the preparation point; here it comes from test data and the "Simula esaurimento" command.
- Household history (RQ-01): in the real service it comes from past orders; here it is a test list.
- Average weights of loose products (RQ-05): test values, not measured.

## 8. Traceability matrix

| US | RQ | STR | PRE | COM | Verification |
|----|----|-----|-----|-----|--------------|
| US-01 | RQ-01 | STR-02, STR-03, STR-05 | PRE-03, PRE-05 | COM-02, COM-03 | RQ-01 CA1–CA4 |
| US-02 | RQ-02 | STR-04 | PRE-07, PRE-11 | COM-04, COM-05 | RQ-02 CA1–CA3 |
| US-05 | RQ-05 | STR-06, STR-07 | PRE-08 | COM-07, COM-09 | RQ-05 CA1–CA2 |
| US-06 | RQ-06 | STR-05 | PRE-01, PRE-04 | — (presentation only: the card has no behaviour of its own) | RQ-06 CA1–CA2 |
| US-08 | RQ-08 | STR-07, STR-08, STR-09 | PRE-09 | COM-06, COM-08, COM-09, COM-11 | RQ-08 CA1–CA3 |
| US-14 | RQ-14 | STR-05, STR-07, STR-10 | PRE-05, PRE-06, PRE-12 | COM-06, COM-09, COM-10 | RQ-14 CA1–CA2 |
| — | RNF-01…RNF-06 | STR-01, STR-09 | PRE-02, PRE-10, PRE-11 | COM-01, COM-12 | §4 |

**Count:** 15 candidate stories · 6 selected · 9 excluded · 6 clusters.

**Maintenance:** if an element is added, removed or renamed, update the table of its part and the matrix.
