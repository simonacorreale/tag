# Spesa a casa — prototipo interattivo

Prototipo solo front-end del **momento B: costruire il carrello della spesa**, realizzato da `../prompt/prototype_specification.md` (US-01, 02, 05, 06, 08, 14). HTML, CSS e JavaScript vanilla: nessun framework, nessuna libreria, nessun Node.js, nessun server.

## Avvio

Doppio clic su **`index.html`**. Funziona offline, direttamente da disco.

Test della logica: doppio clic su **`tests/index.html`** (esegue gli "Esempi di verifica" delle specifiche sui dati reali).

## Flusso

`Home → Lista → (voce da scegliere) → Catalogo → Carrello → Riepilogo → Lista`. Lista, Catalogo e Carrello sono sempre raggiungibili dalla navigazione; il marchio porta alla Home. Le rotte usano l'hash: `#/` (Home), `#/lista`, `#/catalogo?q=arancia`, `#/catalogo?reparto=latticini`, `#/carrello`, `#/riepilogo`.

**Prova:** "Accedi" nella header (account di prova: giulia.rossi@esempio.it · spesa2026) → "Usa la lista di esempio" → "Trasforma in carrello" → "Cerca «limoni»" → cerca "arancia" o "detersivo" e usa i criteri → Carrello → "Simula esaurimento" → rimuovi una riga e annulla → Conferma.

## Struttura

```
index.html           scheletro della pagina; ogni testo visibile viene da data/
css/variables.css    token di design (colori, caratteri, spaziature)
css/styles.css       base, layout, griglia, stili delle schermate
css/components/      un foglio di stile per componente UI: button, form-field, header, account, hero, pager, category-nav, shopping-modes, product-shelf, search-bar, criteria-panel, chip, status-tag, product-card, qty-stepper, row, total-bar, notice, empty-state, toast, test-tool
js/main.js           avvio, router a hash, ciclo di render, gestione del focus
js/services/         store.js (stato), search.js + cart.js (logica pura)
js/components/       un web component per file: schermate (<sc-home-screen>, <sc-list-screen>, <sc-catalog-screen>, <sc-cart-screen>, <sc-summary-screen>) ed elementi (<sc-topbar>, <sc-account>, <sc-hero>, <sc-category-nav>, <sc-shopping-modes>, <sc-product-shelf>, <sc-product-card>, <sc-qty-stepper>, <sc-status-tag>, <sc-chip>, <sc-search-bar>, <sc-criteria-panel>, <sc-list-row>, <sc-cart-row>, <sc-total-bar>, <sc-test-tool>, <sc-notice>, <sc-empty-state>, <sc-toast>)
js/utils/dom.js      h() per creare elementi, t() per i testi, money(), focus
data/                tutti i contenuti — vedi data/README.md
tests/               pagina di test della logica
instructions/        istruzioni del progetto
styleguide-design.md colori, tipografia, elementi e strutture delle schermate
reference/           reference visive (.jpg) con un file di note .md con lo stesso nome
```

**Script:** script classici caricati in ordine da `index.html` (i moduli ES non funzionano da `file://`). Ogni file si registra in `window.App` (es. `App.search`, `App.cart`). Un nuovo file va aggiunto a `index.html` dopo quelli da cui dipende.

**Render:** ogni modifica allo stato chiama `notify()`; `main.js` ridisegna la schermata corrente e rimette il focus sull'elemento che lo aveva (per `id`). La navigazione porta il focus sul titolo della schermata.

**Web component:** ogni elemento della UI è un custom element `sc-…` in light DOM (niente Shadow DOM: il CSS condiviso, il focus per `id` e l’accessibilità restano invariati). Estende `App.dom.AppElement`: i dati arrivano come proprietà (`h("sc-product-card", { product })`), `render()` restituisce i figli, `rendered()` (facoltativo) misura dopo il disegno, i cambiamenti escono come eventi (`qty-change`, `chip-remove`, `search-submit`, `criteria-change`, `toast-action`), ascoltati con `h(..., { "onqty-change": fn })`. Pulsanti, campi e link restano nativi dentro i componenti.

**Tracciabilità:** commenti come `// STR-05 / COM-07` indicano quale elemento delle specifiche realizza un file o un blocco.

## Simulazioni dichiarate

- Disponibilità nel punto di preparazione: `soldOut` in `data/catalog.js` più lo strumento "Simula esaurimento".
- Storico della famiglia: `data/users.js`.
- Pesi medi degli sfusi: `avgWeightG`, valori di prova.
- Login simulato: l'account di prova è in `data/users.js` (`account`), nessuna autenticazione reale. Senza accesso la Lista è bloccata; uscendo si svuotano carrello e lista.
- Lo stato vive solo in memoria: ricaricando la pagina si ricomincia.
