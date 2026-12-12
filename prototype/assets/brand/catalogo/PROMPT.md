# Prompt per le foto del catalogo

Prompt per generare, con Midjourney, DALL·E, Firefly o simili, le foto dei prodotti del catalogo.

**Stato (12 dicembre 2026):** i primi 36 prodotti hanno la foto. Gli 88 aggiunti il 12 dicembre 2026 mostrano ancora l'emoji: i loro prompt sono in [Prodotti senza foto](#prodotti-senza-foto). I file `*_alternativa` sono versioni di riserva, non collegate a nessuna card.

**Come usarli**
1. Per ogni prodotto copia lo **stile comune** e aggiungi in coda la riga del prodotto.
2. Salva l'immagine in questa cartella **con il nome indicato**: lettere minuscole e trattini bassi, formato `.png` o `.webp`. Se cambi formato, aggiorna l'estensione nel campo `photo` di `data/catalog.js`.
3. Ricarica il prototipo. La card mostra la foto al posto dell'emoji. I primi 36 prodotti hanno già il percorso in `data/catalog.js`; per quelli senza foto aggiungi `"photo": "assets/brand/catalogo/nome_file.png"` alla riga del prodotto.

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

## Prodotti senza foto

### Cura della casa

| File | Prodotto | Da aggiungere allo stile comune + etichetta |
|---|---|---|
| `ammorbidente.png` | Ammorbidente lavanda (1,5 l) | `Front view of a 1.5 litre lilac plastic fabric softener bottle with a built-in handle, label on the pack, on a sage green background (#8FA58A).` |
| `pastiglie_lavastoviglie.png` | Pastiglie lavastoviglie (30 pastiglie) | `Front view of a stand-up pouch of dishwasher tablets with two tablets in front, label on the pack, on a mustard yellow background (#E3B04B).` |
| `spugne.png` | Spugne da cucina (3 pezzi) | `Front view of a pack of three yellow and green kitchen sponges with a cardboard band, label on the pack, on a burnt orange background (#D2642C).` |
| `sgrassatore.png` | Sgrassatore universale (750 ml) | `Front view of a 750 ml white spray bottle of degreaser, label on the pack, on a sage green background (#8FA58A).` |
| `carta_cucina.png` | Carta da cucina (4 rotoli) | `Front view of a 4-roll pack of white kitchen paper in transparent wrapping, label on the pack, on a mustard yellow background (#E3B04B).` |
| `sacchetti_umido.png` | Sacchetti per l'umido (20 pezzi) | `Front view of a roll of pale green compostable bags with a paper band, label on the pack, on a burnt orange background (#D2642C).` |

### Frutta e verdura

| File | Prodotto | Da aggiungere allo stile comune + etichetta |
|---|---|---|
| `fragole.png` | Fragole (vaschetta 500 g) | `Front view of a clear punnet full of ripe strawberries, seen from above, label on the pack, on a sage green background (#8FA58A).` |
| `uva_bianca.png` | Uva bianca (vaschetta 500 g) | `Front view of a clear punnet holding one bunch of white grapes, seen from above, label on the pack, on a mustard yellow background (#E3B04B).` |
| `insalata_mista.png` | Insalata mista (busta 200 g) | `Front view of a clear bag of mixed green and red salad leaves, label on the pack, on a burnt orange background (#D2642C).` |
| `carote.png` | Carote (busta 1 kg) | `Front view of a clear bag of fresh orange carrots, label on the pack, on a sage green background (#8FA58A).` |
| `patate.png` | Patate (rete 2 kg) | `Front view of a net bag of yellow potatoes with a cardboard header, label on the pack, on a mustard yellow background (#E3B04B).` |
| `cipolle_ramate.png` | Cipolle ramate (rete 1 kg) | `Front view of a net bag of golden brown onions with a cardboard header, label on the pack, on a burnt orange background (#D2642C).` |

### Frutta: aggiunta

| File | Prodotto | Da aggiungere allo stile comune + etichetta |
|---|---|---|
| `castagne.png` | Castagne (rete 500 g) | `Front view of a net bag of shiny brown chestnuts with a cardboard header, label on the pack, on a sage green background (#8FA58A).` |

### Latticini, formaggi e uova

| File | Prodotto | Da aggiungere allo stile comune + etichetta |
|---|---|---|
| `yogurt_greco.png` | Yogurt greco (170 g) | `Front view of a single white pot of thick Greek yogurt with a foil lid, label on the pack, on a sage green background (#8FA58A).` |
| `parmigiano.png` | Parmigiano Reggiano 24 mesi (300 g) | `Front view of a vacuum-packed wedge of aged Parmesan cheese, label on the pack, on a mustard yellow background (#E3B04B).` |
| `provola.png` | Provola affumicata (250 g) | `Front view of a small smoked provola cheese with an amber rind, tied with string, label on the pack, on a burnt orange background (#D2642C).` |
| `ricotta.png` | Ricotta fresca (250 g) | `Front view of a white tub with fresh ricotta turned out beside it, label on the pack, on a sage green background (#8FA58A).` |
| `burro.png` | Burro (250 g) | `Front view of a 250 g block of butter in parchment paper, one end open, label on the pack, on a mustard yellow background (#E3B04B).` |
| `uova_biologiche.png` | Uova biologiche (6 uova) | `Front view of a closed cardboard box for six organic eggs, one egg in front, label on the pack, on a burnt orange background (#D2642C).` |

### Carne e pesce

| File | Prodotto | Da aggiungere allo stile comune + etichetta |
|---|---|---|
| `petto_pollo.png` | Petto di pollo a fette (500 g) | `Front view of a clear tray of sliced raw chicken breast, label on the pack, on a sage green background (#8FA58A).` |
| `cosce_pollo.png` | Cosce di pollo (600 g) | `Front view of a clear tray of four raw chicken drumsticks, label on the pack, on a mustard yellow background (#E3B04B).` |
| `fesa_tacchino.png` | Fesa di tacchino (400 g) | `Front view of a clear tray of sliced raw turkey breast, label on the pack, on a burnt orange background (#D2642C).` |
| `macinato_manzo.png` | Macinato di manzo (400 g) | `Front view of a clear tray of minced beef, label on the pack, on a sage green background (#8FA58A).` |
| `fettine_vitello.png` | Fettine di vitello (300 g) | `Front view of a clear tray of thin veal slices, label on the pack, on a mustard yellow background (#E3B04B).` |
| `salsicce.png` | Salsicce fresche (400 g) | `Front view of a clear tray of four fresh pork sausages, label on the pack, on a burnt orange background (#D2642C).` |
| `salmone.png` | Filetto di salmone (250 g) | `Front view of a clear tray with one fresh salmon fillet, label on the pack, on a sage green background (#8FA58A).` |
| `orata.png` | Orata pulita (600 g) | `Front view of a clear tray with one whole cleaned sea bream, label on the pack, on a mustard yellow background (#E3B04B).` |
| `cozze.png` | Cozze fresche (rete 1 kg) | `Front view of a net bag of fresh black mussels, label on the pack, on a burnt orange background (#D2642C).` |

### Salumi e affettati

| File | Prodotto | Da aggiungere allo stile comune + etichetta |
|---|---|---|
| `prosciutto_crudo.png` | Prosciutto crudo dolce (100 g) | `Front view of a flat clear tray of thin cured ham slices, label on the pack, on a sage green background (#8FA58A).` |
| `prosciutto_cotto.png` | Prosciutto cotto (120 g) | `Front view of a flat clear tray of pink cooked ham slices, label on the pack, on a mustard yellow background (#E3B04B).` |
| `salame_napoli.png` | Salame Napoli (100 g) | `Front view of a flat clear tray of sliced Naples salami, label on the pack, on a burnt orange background (#D2642C).` |
| `mortadella.png` | Mortadella (120 g) | `Front view of a flat clear tray of mortadella slices, label on the pack, on a sage green background (#8FA58A).` |
| `bresaola.png` | Bresaola (90 g) | `Front view of a flat clear tray of dark red bresaola slices, label on the pack, on a mustard yellow background (#E3B04B).` |
| `tacchino_arrosto.png` | Tacchino arrosto a fette (120 g) | `Front view of a flat clear tray of roast turkey slices, label on the pack, on a burnt orange background (#D2642C).` |

### Gastronomia e piatti pronti

| File | Prodotto | Da aggiungere allo stile comune + etichetta |
|---|---|---|
| `lasagna.png` | Lasagna alla bolognese (350 g) | `Front view of a kraft ready-meal tray with one portion of lasagna, label on the pack, on a sage green background (#8FA58A).` |
| `gnocchi_sorrentina.png` | Gnocchi alla sorrentina (350 g) | `Front view of a kraft ready-meal tray of gnocchi with tomato and melted mozzarella, label on the pack, on a mustard yellow background (#E3B04B).` |
| `parmigiana.png` | Parmigiana di melanzane (300 g) | `Front view of a kraft ready-meal tray of aubergine parmigiana, label on the pack, on a burnt orange background (#D2642C).` |
| `polpette.png` | Polpette al sugo (300 g) | `Front view of a kraft ready-meal tray of meatballs in tomato sauce, label on the pack, on a sage green background (#8FA58A).` |
| `zuppa_legumi.png` | Zuppa di legumi (500 g) | `Front view of a clear tub of fresh bean and lentil soup, label on the pack, on a mustard yellow background (#E3B04B).` |
| `insalata_farro.png` | Insalata di farro (250 g) | `Front view of a clear tub of spelt salad with cherry tomatoes, label on the pack, on a burnt orange background (#D2642C).` |

### Panetteria e pasticceria

| File | Prodotto | Da aggiungere allo stile comune + etichetta |
|---|---|---|
| `pane_integrale.png` | Pane integrale (500 g) | `Front view of a rustic wholemeal loaf with a paper band, label on the pack, on a sage green background (#8FA58A).` |
| `focaccia.png` | Focaccia al rosmarino (300 g) | `Front view of a golden slab of rosemary focaccia in a paper sleeve, label on the pack, on a mustard yellow background (#E3B04B).` |
| `casatiello.png` | Casatiello napoletano (400 g) | `Front view of a ring-shaped Neapolitan casatiello bread with eggs on top, label on the pack, on a burnt orange background (#D2642C).` |
| `cornetti.png` | Cornetti (4 pezzi) | `Front view of a paper bag with four golden croissants, label on the pack, on a sage green background (#8FA58A).` |
| `sfogliatelle.png` | Sfogliatelle ricce (2 pezzi) | `Front view of two shell-shaped flaky sfogliatelle pastries dusted with icing sugar, label on the pack, on a mustard yellow background (#E3B04B).` |
| `pastiera.png` | Pastiera napoletana (600 g) | `Front view of a round Neapolitan pastiera tart with a lattice crust, label on the pack, on a burnt orange background (#D2642C).` |

### Dispensa salata

| File | Prodotto | Da aggiungere allo stile comune + etichetta |
|---|---|---|
| `paccheri.png` | Paccheri (500 g) | `Front view of a paper bag of paccheri pasta with a clear window, label on the pack, on a sage green background (#8FA58A).` |
| `riso_carnaroli.png` | Riso Carnaroli (1 kg) | `Front view of a 1 kg vacuum-packed block of Carnaroli rice, label on the pack, on a mustard yellow background (#E3B04B).` |
| `pomodori_pelati.png` | Pomodori pelati (400 g) | `Front view of a 400 g tin of peeled plum tomatoes, label on the pack, on a burnt orange background (#D2642C).` |
| `aceto_balsamico.png` | Aceto balsamico (500 ml) | `Front view of a 500 ml dark glass bottle of balsamic vinegar, label on the pack, on a sage green background (#8FA58A).` |
| `sale_marino.png` | Sale marino fino (1 kg) | `Front view of a 1 kg cardboard box of fine sea salt, label on the pack, on a mustard yellow background (#E3B04B).` |
| `ceci.png` | Ceci lessati (400 g) | `Front view of a 400 g tin of chickpeas with a few chickpeas in front, label on the pack, on a burnt orange background (#D2642C).` |
| `tonno.png` | Tonno all'olio di oliva (3 × 80 g) | `Front view of a pack of three small tins of tuna in a cardboard sleeve, label on the pack, on a sage green background (#8FA58A).` |

### Acqua, bevande e succhi

| File | Prodotto | Da aggiungere allo stile comune + etichetta |
|---|---|---|
| `acqua_frizzante.png` | Acqua frizzante (6 × 1,5 l) | `Front view of a six-pack of sparkling water bottles in green-tinted plastic, label on the pack, on a mustard yellow background (#E3B04B).` |
| `succo_mela.png` | Succo di mela 100% (1 l) | `Front view of a 1 litre glass bottle of clear golden apple juice, label on the pack, on a burnt orange background (#D2642C).` |
| `te_freddo_limone.png` | Tè freddo al limone (1,5 l) | `Front view of a 1.5 litre bottle of lemon iced tea, label on the pack, on a sage green background (#8FA58A).` |
| `cola.png` | Cola senza zuccheri (1,5 l) | `Front view of a 1.5 litre bottle of dark sugar-free cola, label on the pack, on a mustard yellow background (#E3B04B).` |

### Superalcolici e ghiaccio

| File | Prodotto | Da aggiungere allo stile comune + etichetta |
|---|---|---|
| `gin.png` | Gin agli agrumi (700 ml) | `Front view of a 700 ml clear glass bottle of citrus gin, label on the pack, on a burnt orange background (#D2642C).` |
| `rum_scuro.png` | Rum scuro (700 ml) | `Front view of a 700 ml glass bottle of dark amber rum, label on the pack, on a sage green background (#8FA58A).` |
| `grappa.png` | Grappa bianca (700 ml) | `Front view of a tall 700 ml clear glass bottle of grappa, label on the pack, on a mustard yellow background (#E3B04B).` |
| `limoncello.png` | Limoncello (500 ml) | `Front view of a 500 ml glass bottle of bright yellow limoncello, label on the pack, on a burnt orange background (#D2642C).` |
| `amaro.png` | Amaro alle erbe (700 ml) | `Front view of a 700 ml dark glass bottle of herbal amaro, label on the pack, on a sage green background (#8FA58A).` |
| `ghiaccio_cubetti.png` | Ghiaccio a cubetti (2 kg) | `Front view of a 2 kg clear bag of ice cubes, label on the pack, on a mustard yellow background (#E3B04B).` |
| `ghiaccio_tritato.png` | Ghiaccio tritato (1 kg) | `Front view of a 1 kg clear bag of crushed ice, label on the pack, on a burnt orange background (#D2642C).` |

### Colazione e cereali

| File | Prodotto | Da aggiungere allo stile comune + etichetta |
|---|---|---|
| `caffe_decaffeinato.png` | Caffè decaffeinato macinato (250 g) | `Front view of a 250 g vacuum-packed brick of decaffeinated ground coffee, label on the pack, on a sage green background (#8FA58A).` |
| `te_verde.png` | Tè verde (20 bustine) | `Front view of a small cardboard box of green tea bags, one bag in front, label on the pack, on a mustard yellow background (#E3B04B).` |
| `corn_flakes.png` | Corn flakes (375 g) | `Front view of a cardboard box of corn flakes with a few flakes in front, label on the pack, on a burnt orange background (#D2642C).` |
| `muesli.png` | Muesli alla frutta (500 g) | `Front view of a stand-up pouch of fruit muesli with a clear window, label on the pack, on a sage green background (#8FA58A).` |
| `biscotti_integrali.png` | Biscotti integrali (350 g) | `Front view of a paper bag of round wholemeal biscuits, two in front, label on the pack, on a mustard yellow background (#E3B04B).` |
| `fette_biscottate.png` | Fette biscottate (315 g) | `Front view of a transparent pack of golden rusks, label on the pack, on a burnt orange background (#D2642C).` |
| `miele.png` | Miele di acacia (400 g) | `Front view of a glass jar of pale acacia honey with a gold lid, label on the pack, on a sage green background (#8FA58A).` |
| `crema_nocciole.png` | Crema di nocciole (350 g) | `Front view of a glass jar of hazelnut and cocoa spread, label on the pack, on a mustard yellow background (#E3B04B).` |

### Snack dolci e salati

| File | Prodotto | Da aggiungere allo stile comune + etichetta |
|---|---|---|
| `cioccolato_latte.png` | Cioccolato al latte (100 g) | `Front view of a milk chocolate bar in matte paper wrapping with one corner open, label on the pack, on a burnt orange background (#D2642C).` |
| `caramelle.png` | Caramelle alla frutta (150 g) | `Front view of a small clear bag of colourful fruit sweets, label on the pack, on a sage green background (#8FA58A).` |
| `merendine.png` | Merendine allo yogurt (6 pezzi) | `Front view of a box of six small sponge snack cakes, one in front, label on the pack, on a mustard yellow background (#E3B04B).` |
| `patatine.png` | Patatine classiche (150 g) | `Front view of a matte pillow bag of crisps, label on the pack, on a burnt orange background (#D2642C).` |
| `taralli.png` | Taralli al finocchietto (250 g) | `Front view of a clear bag of small fennel taralli, label on the pack, on a sage green background (#8FA58A).` |
| `popcorn.png` | Popcorn salato (100 g) | `Front view of a matte pillow bag of salted popcorn, label on the pack, on a mustard yellow background (#E3B04B).` |
| `mandorle.png` | Mandorle sgusciate (200 g) | `Front view of a stand-up pouch of shelled almonds with a clear window, label on the pack, on a burnt orange background (#D2642C).` |
| `noci.png` | Noci sgusciate (150 g) | `Front view of a stand-up pouch of shelled walnuts with a clear window, label on the pack, on a sage green background (#8FA58A).` |

### Surgelati e pizza

| File | Prodotto | Da aggiungere allo stile comune + etichetta |
|---|---|---|
| `pizza_margherita.png` | Pizza margherita surgelata (350 g) | `Front view of a frozen margherita pizza in clear film on a round cardboard base, label on the pack, on a mustard yellow background (#E3B04B).` |
| `pizza_verdure.png` | Pizza alle verdure surgelata (380 g) | `Front view of a frozen grilled vegetable pizza in clear film on a round cardboard base, label on the pack, on a burnt orange background (#D2642C).` |
| `piselli_surgelati.png` | Piselli fini surgelati (450 g) | `Front view of a matte bag of frozen peas with a few peas in front, label on the pack, on a sage green background (#8FA58A).` |
| `spinaci_surgelati.png` | Spinaci a cubetti surgelati (450 g) | `Front view of a matte bag of frozen spinach portions, label on the pack, on a mustard yellow background (#E3B04B).` |
| `bastoncini_pesce.png` | Bastoncini di pesce (300 g) | `Front view of a cardboard box of breaded fish fingers, two in front, label on the pack, on a burnt orange background (#D2642C).` |
| `merluzzo.png` | Filetti di merluzzo surgelati (400 g) | `Front view of a matte bag of frozen cod fillets, label on the pack, on a sage green background (#8FA58A).` |
| `gelato_vaniglia.png` | Gelato alla vaniglia (500 g) | `Front view of a round tub of vanilla ice cream, label on the pack, on a mustard yellow background (#E3B04B).` |
| `ghiaccioli.png` | Ghiaccioli alla frutta (6 pezzi) | `Front view of a box of six fruit ice lollies, one in front, label on the pack, on a burnt orange background (#D2642C).` |

## Esempio completo (Midjourney)

```
Minimal studio product photography for an Italian grocery brand. One single subject, perfectly centred, occupying about 45% of the frame height, on a seamless solid matte background in one flat colour. Soft diffused daylight from the top left, one soft natural shadow falling to the bottom right. Clean, calm, premium, editorial look, slightly desaturated warm tones, no props, no hands, no text other than the label described, no reflections on the background. Horizontal 4:3 composition. The packaging has a deep forest-green rectangular label (#1F4D2E) with the word "Azzicco" in a flowing cream-coloured handwritten script and, below it, "Neapolitan Street Grocery" in small cream sans-serif capitals. Front view of a glass jar of bitter orange marmalade, translucent amber colour with thin peel strips visible, gold metal lid, label on the jar, on a sage green background (#8FA58A). --ar 4:3
```
