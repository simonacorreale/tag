# Spesa a casa — prototipo interattivo

Prototipo solo front-end del **momento B: costruire il carrello della spesa**, realizzato da `../specifications/prototype_specification.md` (US-01, 02, 05, 06, 08, 14). HTML, CSS e JavaScript vanilla: nessun framework, nessuna libreria, nessun Node.js, nessun server.

## Avvio

Doppio clic su **`index.html`**. Funziona offline, direttamente da disco.

Test della logica: doppio clic su **`tests/index.html`** (esegue gli "Esempi di verifica" delle specifiche sui dati reali).

## Flusso

`Home → Lista → (voce da scegliere) → Catalogo → Carrello → Cassa (fascia di consegna → pagamento simulato) → Riepilogo → Lista`. Lista e Catalogo sono sempre raggiungibili dalla navigazione; il Carrello è un pannello laterale che si apre sopra qualsiasi schermata (pulsante 🛒, voce "Carrello", footer), anche senza accesso; il marchio porta alla Home. Le rotte usano l'hash: `#/` (Home), `#/lista`, `#/catalogo?q=arancia`, `#/catalogo?reparto=latticini`, `#/accedi`, `#/accedi?modo=registrazione`, `#/cassa`, `#/cassa?passo=pagamento`, `#/riepilogo`; `#/carrello` apre il pannello sopra la Home.

**Test con le persone:** credenziali, carte di prova, compiti e tipi di test sono in [tests/guida-ai-test.md](tests/guida-ai-test.md). Nell'interfaccia non compaiono strumenti o suggerimenti di prova.

## Struttura

```
index.html           scheletro della pagina; ogni testo visibile viene da data/
css/variables.css    token di design (colori, caratteri, spaziature)
css/styles.css       base, layout, griglia, stili delle schermate
css/components/      un foglio di stile per componente UI: button, form-field, header, account, login, hero, pager, category-nav, shopping-modes, product-shelf, search-bar, criteria-panel, chip, status-tag, product-card, qty-stepper, row, total-bar, notice, empty-state, toast, footer, address-picker, cart-drawer, checkout, substitute-picker
js/main.js           avvio, router a hash, ciclo di render, gestione del focus
js/services/         store.js (stato), search.js + cart.js + delivery.js (logica pura: ricerca, prezzi, fasce e carta)
js/components/       un web component per file: schermate (<sc-home-screen>, <sc-list-screen>, <sc-catalog-screen>, <sc-login-screen>, <sc-checkout-screen>, <sc-summary-screen>) ed elementi (<sc-topbar>, <sc-footer>, <sc-address-picker>, <sc-cart-drawer>, <sc-substitute-picker>, <sc-account>, <sc-hero>, <sc-category-nav>, <sc-shopping-modes>, <sc-product-shelf>, <sc-product-card>, <sc-qty-stepper>, <sc-status-tag>, <sc-chip>, <sc-search-bar>, <sc-criteria-panel>, <sc-list-row>, <sc-cart-row>, <sc-total-bar>, <sc-notice>, <sc-empty-state>, <sc-toast>); soldOutScenario.js fa esaurire un prodotto durante la spesa
js/utils/dom.js      h() per creare elementi, t() per i testi, money(), icon(), createDialog(), searchHref(), focus
data/                tutti i contenuti — vedi data/README.md
tests/               pagina di test della logica e guida ai test con le persone
instructions/        istruzioni del progetto
styleguide-design.md colori, tipografia, elementi e strutture delle schermate
reference/           reference visive (.jpg) con un file di note .md con lo stesso nome
```

**Script:** script classici caricati in ordine da `index.html` (i moduli ES non funzionano da `file://`). Ogni file si registra in `window.App` (es. `App.search`, `App.cart`). Un nuovo file va aggiunto a `index.html` dopo quelli da cui dipende.

**Render:** ogni modifica allo stato chiama `notify()`; `main.js` ridisegna la schermata corrente e rimette il focus sull'elemento che lo aveva (per `id`). La navigazione porta il focus sul titolo della schermata.

**Web component:** ogni elemento della UI è un custom element `sc-…` in light DOM (niente Shadow DOM: il CSS condiviso, il focus per `id` e l’accessibilità restano invariati). Estende `App.dom.AppElement`: i dati arrivano come proprietà (`h("sc-product-card", { product })`), `render()` restituisce i figli, `rendered()` (facoltativo) misura dopo il disegno, i cambiamenti escono come eventi (`qty-change`, `chip-remove`, `search-submit`, `criteria-change`, `toast-action`), ascoltati con `h(..., { "onqty-change": fn })`. Pulsanti, campi e link restano nativi dentro i componenti.

**Tracciabilità:** commenti come `// STR-05 / COM-07` indicano quale elemento delle specifiche realizza un file o un blocco.

## Simulazioni dichiarate

- Disponibilità nel punto di preparazione: `soldOut` in `data/catalog.js`; in più, dopo alcune interazioni con il carrello, un prodotto si esaurisce da solo (una volta per ordine). Quando succede si regola in `data/scenario.js`.
- Storico della famiglia: `data/users.js`.
- Pesi medi degli sfusi: `avgWeightG`, valori di prova.
- Accesso e registrazione: l'account pronto è in `data/users.js` (`account`), quelli creati durante la sessione durano fino al ricaricamento; nessuna autenticazione reale. Ogni account usa lo stesso storico acquisti. Senza accesso la Lista è bloccata; uscendo si svuotano carrello e lista.
- Indirizzo di consegna: la modale cerca tra le vie di prova in `data/content.js` (`addressPicker.streets`); gli indirizzi salvati e la posizione simulata sono in `data/users.js` (`savedAddresses`, `simulatedLocation`); modifiche e nuovi indirizzi durano fino al ricaricamento.
- Prenotazione e pagamento: fasce, prezzi, fasce complete e "ultimi posti" in `data/delivery.js`. Il pagamento è finto: nessun addebito, nessun dato esce dalla pagina; le carte con un esito fisso sono in `data/delivery.js` (`payment`).
- Lo stato vive solo in memoria: ricaricando la pagina si ricomincia.
