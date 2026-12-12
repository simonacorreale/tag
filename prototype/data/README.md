# Dati

Ogni testo e contenuto del prototipo viene da questi file. Modifica un file, ricarica la pagina e l'interfaccia si aggiorna ovunque quel dato è usato. Sono tutti **dati di prova**: non vengono dalla ricerca (vedi `specifications/prototype_specification.md` §7, "Test data").

## Formato

Ogni file è un oggetto JSON preceduto da una riga che lo registra in `window.APP_DATA`:

```js
// Dati del prototipo: modifica solo i valori. La riga seguente registra il file in APP_DATA.
(window.APP_DATA = window.APP_DATA || {}).users = {
  "household": { ... }
};
```

Sono `.js` e non `.json` perché il browser non permette di leggere file JSON aprendo la pagina da disco (`file://`). Il contenuto dopo il `=` resta JSON valido: virgolette doppie, niente commenti, niente virgole finali.

| File | Contiene | Usato da |
|------|----------|----------|
| `content.js` | Tutte le etichette, i messaggi e i titoli. I segnaposto `{name}` si riempiono a runtime. | `t('percorso.chiave')` in JS, `data-text="percorso.chiave"` in `index.html` |
| `catalog.js` | `departments` (reparti con `subcategories`) e `products` | catalogo, schede, carrello |
| `users.js` | `account` (account già pronto: nome, email, password) e la famiglia: `address` (indirizzo di consegna iniziale), `savedAddresses` (indirizzi salvati nella modale: `label`, `icon`, `street`, `number`, `notes`), `simulatedLocation` (via e civico restituiti da "Condividi la posizione") e `history` (storico acquisti) | header (indirizzo), schermata Lista, gruppo "Già comprati" |
| `delivery.js` | Prenotazione della consegna e pagamento: `daysAhead` (giorni prenotabili oltre oggi), `leadMinutes` (preavviso minimo per le fasce di oggi), `holdMinutes` (per quanto la fascia resta riservata), `express` (consegna rapida: minuti, costo, orari), `windows` (fasce con orari, costo, `green`), `full` e `fewLeft` (fasce complete o con ultimi posti: `day` = giorni da oggi, `from` = inizio fascia), `payment` (`testCards`: carte con esito fisso, ogni altra carta valida va a buon fine; `processingMs`: attesa) | schermata Cassa, riepilogo |
| `scenario.js` | `soldOut`: l'esaurimento durante la spesa. `afterActions` = dopo quante interazioni con il carrello (aggiungere, cambiare quantità, togliere, aprire il carrello; una lista intera vale 1; `0` lo disattiva), `minProducts` = prodotti minimi nel carrello, `delayMs` = attesa dopo l'ultima interazione | `js/components/soldOutScenario.js` |

## `catalog.js` → `departments[]`

L'ordine dell'elenco è l'ordine in pagina.

| Campo | Note |
|-------|------|
| `id`, `name`, `image` | Identificativo usato nell'indirizzo (`?reparto=`), nome, icona SVG (`assets/icons/reparti/`) |
| `subcategories` | `{ id, name }`: pillole sotto i reparti nel catalogo (`&sotto=`) |
| `only` | Solo Promozioni e Top seller: raccolgono i prodotti di ogni reparto che hanno il campo indicato (`oldPrice`, `topSeller`) |
| `shelf` | `true` = ha uno scaffale nella home |

## `catalog.js` → `products[]`

| Campo | Tipo | Note |
|-------|------|------|
| `id` | testo | Unico, usato da `users.js` |
| `name` | testo | Nome in scheda; cercato da "Contiene la parola" |
| `type` / `typePlural` | testo | Cosa *è* il prodotto ("arancia"/"arance"). Un termine uguale a uno dei due → gruppo "Il prodotto". Usato anche nella frase "circa 3 mele". |
| `department` | testo | Uno dei `departments[].id` (non Promozioni né Top seller); raggruppa la revisione del carrello |
| `variantOf` | testo, facoltativo | `id` del prodotto di cui è la versione di un'altra marca: stesso nome e formato, marca e prezzo diversi. Compare nel catalogo e tra i sostituti, non negli scaffali della home |
| `subcategory` | testo | Uno dei `subcategories[].id` del reparto |
| `oldPrice` | numero, facoltativo | Prezzo prima dello sconto, più alto di `price`: mette il prodotto in Promozioni |
| `topSeller` | sì, facoltativo | Mette il prodotto in Top seller |
| `brand`, `format` | testo | In scheda; offerti come criteri di ricerca |
| `price` | numero | € a confezione. Per gli sfusi, € al kg (uguale a `unitPrice`) |
| `unitPrice`, `unit` | numero, `"kg"`/`"l"`/`"pz"` | Prezzo al kg/l, usato per l'ordinamento |
| `loose` | sì/no | Venduto a pezzi con peso stimato |
| `avgWeightG` | numero | Solo sfusi: peso medio di un pezzo in grammi |
| `soldOut` | sì/no | Esaurito nel punto di preparazione: non si può aggiungere |
| `image` | testo | Emoji usata come immagine del prodotto quando manca la foto, e nelle miniature (carrello, riepilogo) |
| `photo` | testo, facoltativo | Percorso della foto nella scheda prodotto, es. `assets/brand/catalogo/arancia.png` (4:3). Se il file non c'è ancora, la scheda mostra l'emoji. I prompt per generare le foto mancanti sono in `assets/brand/catalogo/PROMPT.md` |

## `users.js` → `household`

| Campo | Note |
|-------|------|
| `history[]` | `{ listItem, productId, qty }` — una riga di lista uguale a `listItem` (maiuscole e accenti ignorati) diventa `qty` × quel prodotto |

## Aggiungere

- **Prodotto:** aggiungi un oggetto a `products` con tutti i campi. Poi apri `tests/index.html` per controllare che storico e pesi medi siano ancora validi.
- **Etichetta:** aggiungi una chiave a `content.js` e usala con `t('sezione.chiave')` o `data-text="sezione.chiave"`.
