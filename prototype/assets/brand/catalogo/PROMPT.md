# Prompt per le foto del catalogo

Prompt per generare, con Midjourney, DALL·E, Firefly o simili, le foto dei prodotti del catalogo.

**Stato (10 dicembre 2026):** tutti i 36 prodotti hanno la foto. I file `*_alternativa` sono versioni di riserva, non collegate a nessuna card.

**Come usarli**
1. Per ogni prodotto copia lo **stile comune** e aggiungi in coda la riga del prodotto.
2. Salva l'immagine in questa cartella **con il nome indicato**: lettere minuscole e trattini bassi, formato `.png` o `.webp`. Se cambi formato, aggiorna l'estensione nel campo `photo` di `data/catalog.js`.
3. Ricarica il prototipo. La card mostra la foto al posto dell'emoji, senza toccare il codice: i percorsi sono già in `data/catalog.js`.

**Formato:** orizzontale **4:3**, almeno 1600 × 1200 px (Midjourney: `--ar 4:3`). Gli angoli possono restare dritti, perché la card li arrotonda da sola.

## Stile comune

Da incollare all'inizio di ogni prompt:

```
Minimal studio product photography for an Italian grocery brand. One single subject, perfectly centred, occupying about 45% of the frame height, on a seamless solid matte background in one flat colour. Soft diffused daylight from the top left, one soft natural shadow falling to the bottom right. Clean, calm, premium, editorial look, slightly desaturated warm tones, no props, no hands, no text other than the label described, no reflections on the background. Horizontal 4:3 composition.
```

**Etichetta delle confezioni:** le foto esistenti usano tutte la stessa etichetta del marchio. Per i prodotti confezionati aggiungi:

```
The packaging has a deep forest-green rectangular label (#1F4D2E) with the word "Azzicco" in a flowing cream-coloured handwritten script and, below it, "Neapolitan Street Grocery" in small cream sans-serif capitals.
```

I generatori sbagliano spesso le scritte. Se il testo esce deformato, rigenera l'immagine, oppure chiedi un'etichetta verde senza testo e aggiungi il logo dopo in un programma di grafica.

**Colori di sfondo** (gli stessi delle foto esistenti):

| Nome | Hex | Usato in |
|---|---|---|
| Senape | `#E3B04B` | arancia, latte, pasta |
| Arancio bruciato | `#D2642C` | pelata, datterini |
| Salvia | `#8FA58A` | lime, olio |
| Verde bosco | `#12291D` | cuore di bue |

Sui prodotti chiari conviene uno sfondo pieno (senape o arancio). Su quelli rossi o arancioni uno sfondo freddo (salvia o verde bosco), così il prodotto stacca.

## Frutta e verdura sfusa (vista dall'alto, senza etichetta)

| File | Prodotto | Da aggiungere allo stile comune |
|---|---|---|
| `mela_golden.png` | Mele Golden | `Top-down view of one ripe yellow Golden Delicious apple with a short stem and a small leaf, on a sage green background (#8FA58A).` |
| `mela_fuji.png` | Mele Fuji | `Top-down view of one red-and-yellow streaked Fuji apple with a short stem, on a sage green background (#8FA58A).` |
| `banane.png` | Banane | `Top-down view of a small bunch of three ripe yellow bananas, gently curved, on a sage green background (#8FA58A).` |
| `limoni_sicilia.png` | Limoni di Sicilia | `Top-down view of one large bright yellow Sicilian lemon with a small green leaf attached, on a deep forest green background (#12291D).` |
| `zucchine.png` | Zucchine | `Top-down view of two fresh dark green zucchini lying diagonally side by side, on a burnt orange background (#D2642C).` |

## Frutta e verdura confezionata

| File | Prodotto | Da aggiungere allo stile comune + etichetta |
|---|---|---|
| `limoni_rete.png` | Limoni in rete (500 g) | `Front view of about five yellow lemons packed in a red mesh net bag closed by a forest-green cardboard header tag carrying the label, on a sage green background (#8FA58A).` |

## Latticini e uova

| File | Prodotto | Da aggiungere allo stile comune + etichetta |
|---|---|---|
| `yogurt.png` | Yogurt bianco (4 × 125 g) | `Front three-quarter view of a pack of four small white yogurt cups joined two by two, foil lids, label wrapped around the cups, on a mustard yellow background (#E3B04B).` |
| `uova.png` | Uova fresche (6 uova) | `Top-down view of an open recycled grey-beige cardboard egg box holding six brown eggs, the label printed on the inside of the lid, on a mustard yellow background (#E3B04B).` |
| `mozzarella.png` | Mozzarella (125 g) | `Front view of one fresh white mozzarella ball, glossy and soft, resting in a clear transparent pillow bag with a little milky liquid, label on the bag, on a sage green background (#8FA58A).` |

## Pane e dispensa

| File | Prodotto | Da aggiungere allo stile comune + etichetta |
|---|---|---|
| `pane_casereccio.png` | Pane casereccio (500 g) | `Front three-quarter view of a round rustic Italian country loaf with a thick floured golden crust and a cross cut on top, a narrow paper band with the label around it, on a sage green background (#8FA58A).` |
| `pane_cassetta.png` | Pane in cassetta (400 g) | `Front view of a soft sliced white sandwich loaf in a clear plastic bag closed with a twist tie, label on the bag, on a burnt orange background (#D2642C).` |
| `cioccolato_arancia.png` | Cioccolato fondente all'arancia (100 g) | `Front view of a flat rectangular dark chocolate bar in matte paper wrapping, a corner unwrapped to show dark chocolate squares, a thin slice of candied orange beside it, label on the wrapper, on a mustard yellow background (#E3B04B).` |
| `marmellata_arancia.png` | Marmellata di arancia amara (340 g) | `Front view of a glass jar of bitter orange marmalade, translucent amber colour with thin peel strips visible, gold metal lid, label on the jar, on a sage green background (#8FA58A).` |

## Bevande

| File | Prodotto | Da aggiungere allo stile comune + etichetta |
|---|---|---|
| `acqua.png` | Acqua naturale (6 × 1,5 l) | `Front view of a six-pack of clear plastic still water bottles wrapped in transparent film with a carry handle, label on each bottle, on a sage green background (#8FA58A).` |
| `succo_arancia.png` | Succo d'arancia 100% (1 l) | `Front view of a 1 litre glass bottle of orange juice, bright opaque orange liquid, gold cap, label on the bottle, on a deep forest green background (#12291D).` |
| `aranciata.png` | Bevanda gassata all'arancia (1,5 l) | `Front view of a 1.5 litre clear PET bottle of sparkling orange soda with small bubbles, orange cap, label on the bottle, on a sage green background (#8FA58A).` |
| `caffe.png` | Caffè macinato (250 g) | `Front view of a 250 g vacuum-packed brick of ground coffee in matte kraft-brown packaging, a few roasted coffee beans in front of it, label on the pack, on a burnt orange background (#D2642C).` |

## Casa

| File | Prodotto | Da aggiungere allo stile comune + etichetta |
|---|---|---|
| `detersivo_lavatrice_bianco_puro.png` | Detersivo lavatrice Bianco Puro (1,5 l) | `Front view of a 1.5 litre white plastic laundry detergent bottle with a built-in handle and a white cap, label with the small word "Bianco Puro" under the logo, on a sage green background (#8FA58A).` |
| `detersivo_lavatrice_fresco.png` | Detersivo lavatrice Fresco (1,5 l) | `Front view of a 1.5 litre light blue plastic laundry detergent bottle with a built-in handle, label with the small word "Fresco" under the logo, on a mustard yellow background (#E3B04B).` |
| `detersivo_lavatrice_eco.png` | Detersivo lavatrice Eco Casa (1,5 l) | `Front view of a 1.5 litre recycled kraft-coloured plastic laundry detergent bottle with a built-in handle, label with the small word "Eco Casa" under the logo, on a burnt orange background (#D2642C).` |
| `detersivo_lavatrice_3l.png` | Detersivo lavatrice Bianco Puro (3 l) | `Front view of a large 3 litre white plastic laundry detergent jug, wider and taller, with a built-in handle and white cap, label with the small word "Bianco Puro" under the logo, on a sage green background (#8FA58A).` |
| `detersivo_piatti.png` | Detersivo piatti (1 l) | `Front view of a 1 litre slim transparent bottle of green dish soap with a flip-top cap, label on the bottle, on a mustard yellow background (#E3B04B).` |
| `detersivo_pavimenti.png` | Detersivo pavimenti (1 l) | `Front view of a 1 litre white plastic floor cleaner bottle with a measuring cap, label on the bottle, on a burnt orange background (#D2642C).` |
| `carta_igienica.png` | Carta igienica (12 rotoli) | `Front view of a 12-roll pack of white toilet paper in transparent plastic wrapping, rolls stacked in two layers, label on the wrapping, on a sage green background (#8FA58A).` |

## Esempio completo (Midjourney)

```
Minimal studio product photography for an Italian grocery brand. One single subject, perfectly centred, occupying about 45% of the frame height, on a seamless solid matte background in one flat colour. Soft diffused daylight from the top left, one soft natural shadow falling to the bottom right. Clean, calm, premium, editorial look, slightly desaturated warm tones, no props, no hands, no text other than the label described, no reflections on the background. Horizontal 4:3 composition. The packaging has a deep forest-green rectangular label (#1F4D2E) with the word "Azzicco" in a flowing cream-coloured handwritten script and, below it, "Neapolitan Street Grocery" in small cream sans-serif capitals. Front view of a glass jar of bitter orange marmalade, translucent amber colour with thin peel strips visible, gold metal lid, label on the jar, on a sage green background (#8FA58A). --ar 4:3
```
