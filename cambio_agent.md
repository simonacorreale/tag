# Cambio Agent — Documento di Passaggio di Consegne e Storico Modifiche

> **Scopo di questo documento:**  
> Questo file funge da memoria permanente del progetto. Se cambi computer, se la sessione viene resettata o se un nuovo modello/agente AI subentra, questo documento contiene **tutto ciò che serve per comprendere istantaneamente il progetto, le modifiche implementate, l'architettura tecnica e le istruzioni operative**.

---

## 1. Informazioni Generali sul Progetto

* **Nome Progetto:** TAG Final Project — *Spesa a casa* (Azzicco)
* **Tipo di Applicazione:** Prototipo interattivo Web SPA (Vanilla HTML5, CSS3 modulare, JavaScript ES6 nativo senza build-step/bundler).
* **Repository Git:** `https://github.com/simonacorreale/tag.git`
* **Branch principale:** `main`
* **Ambiente di esecuzione:** Browser desktop moderno (Google Chrome, Safari, Edge, Firefox).
* **Testing:** Test di usabilità focalizzati esclusivamente su **Desktop** (risoluzioni 1280×800, 1440×900, 1920×1080 con mouse e tastiera).

---

## 2. Come Avviare il Progetto (Quickstart)

1. **Avvio server locale:**  
   Dalla root del repository (`/Users/SIMONA.CORREALE/Desktop/video di natale/tag final project/tag`), lanciare:
   ```bash
   python3 -m http.server 8080
   ```
2. **Accesso da Browser:**  
   Aprire [http://127.0.0.1:8080/prototype/](http://127.0.0.1:8080/prototype/)  
3. **Hard Reload obbligatorio:**  
   Dato che il browser memorizza nella cache i file `.js` e `.css`, dopo ogni modifica eseguire sempre un hard reload:
   - Mac: `Cmd + Shift + R`
   - Windows/Linux: `Ctrl + Shift + R`

---

## 3. Riepilogo Dettagliato di Tutte le Modifiche Recenti

### 3.1 Introduzione del Carrello Fisso Laterale (Sidecart Desktop)
* **Cosa è stato modificato:**
  - Nel layout desktop della schermata catalogo (`catalogScreen.js`), il carrello non è più unicamente un cassetto a scomparsa, ma una colonna fissa laterale sempre visibile sulla destra (`<aside class="catalog__sidecart">`).
  - Questo permette all'utente di avere costante visibilità sui prodotti inseriti, sulle quantità, sul subtotale e sullo stato di raggiungimento della soglia minima senza dover aprire e chiudere modali.
* **File chiave coinvolti:**
  - `prototype/js/components/catalogScreen.js`
  - `prototype/css/components/catalog-sidecart.css`
  - `prototype/css/styles.css`

### 3.2 Blocco Soglia Minima d'Ordine (< 15,00 €) e Messaggio di Spiegazione
* **Cosa è stato modificato:**
  - Implementata una soglia minima di spesa di **15,00 €** per poter procedere al checkout (`minOrder = 15`).
  - Se il subtotale degli articoli disponibili nel carrello è inferiore a 15,00 €:
    - Il pulsante primario per procedere alla cassa (*"Prenota la consegna"*) è disabilitato (`disabled`, stato visivo attenuato e cursore `not-allowed`).
    - Viene mostrato un avviso esplicativo con icona di attenzione (`⚠`), evidenziato visivamente sopra il totale, indicante l'importo mancante: *"Serve una spesa di almeno 15,00 € per procedere con l'ordine (mancano X,XX €)"*.
    - Questo soddisfa i requisiti di test di usabilità (Task 2) permettendo all'utente di capire immediatamente perché il carrello non è confermabile.
* **File chiave coinvolti:**
  - `prototype/js/components/totalBar.js`
  - `prototype/js/components/cartDrawer.js`
  - `prototype/js/components/catalogScreen.js`
  - `prototype/css/components/total-bar.css`

### 3.3 Gestione Prodotti Esauriti con Modale di Conferma
* **Cosa è stato modificato:**
  - Quando un articolo presente nel carrello risulta esaurito (es. disponibilità zero a magazzino):
    - Nella riga del carrello compare un badge/avviso chiaro con il suggerimento di un prodotto sostitutivo (`substitutePicker.js`).
    - Se l'utente clicca su *"Prenota la consegna"*, il sistema intercetta la presenza di prodotti non disponibili e apre la modale di blocco/conferma `<sc-sold-out-dialog>` (*"Prodotti esauriti nel carrello"*).
    - L'utente può scegliere tra due strade: sostituire l'articolo con l'alternativa proposta oppure confermare la rimozione automatica dal carrello dell'articolo esaurito per poter procedere immediatamente all'ordine con i soli articoli disponibili.
* **File chiave coinvolti:**
  - `prototype/js/components/soldOutDialog.js`
  - `prototype/js/components/cartRow.js`
  - `prototype/css/components/sold-out-dialog.css`

### 3.4 Card Fissa "Il tuo ordine" e Timer di Prenotazione nel Checkout
* **Cosa è stato modificato:**
  - Nella schermata di checkout (`checkoutScreen.js`), il carrello e il riepilogo dell'ordine sono stati spostati in una **card fissa laterale destra** (`<aside class="checkout__summary-card">`), garantendo continuità visiva tra catalogo e cassa.
  - La card mostra:
    - Le anteprime dei prodotti ordinati con conteggio articoli e link di modifica rapida al carrello.
    - Il **timer di prenotazione della fascia oraria** (20 minuti a partire dalla selezione), ben visibile in un box dedicato con icona cronometro.
    - Il riepilogo economico (Spesa, Costo di consegna, Totale stimato).
* **File chiave coinvolti:**
  - `prototype/js/components/checkoutScreen.js`
  - `prototype/css/components/checkout.css`

### 3.5 Fasce Orarie su Orizzonte Temporale a 7 Giorni
* **Cosa è stato modificato:**
  - L'orizzonte temporale per la selezione della consegna è stato esteso a **7 giorni completi** (da `Oggi` a +6 giorni successivi).
  - La navigazione avviene tramite pill/tab orizzontali per i giorni della settimana con indicazione della tariffa minima giornaliera (*"da 1,90 €"*).
  - La griglia delle fasce orarie mostra con chiarezza le fasce disponibili, quelle esaurite e quelle consigliate con badge "Fascia green".
* **File chiave coinvolti:**
  - `prototype/data/delivery.js`
  - `prototype/js/components/checkoutScreen.js`

### 3.6 Header Desktop con Pill di Navigazione Diretta
* **Cosa è stato modificato:**
  - Nella barra superiore (`topbar.js` / `header.css`), per gli utenti desktop sono state aggiunte le pill di navigazione diretta con icone:
    - *"Crea la tua lista"* (collegamento rapido a `#/lista`)
    - *"Catalogo"* (collegamento a `#/catalogo`)
  - Questo ha migliorato drasticamente l'orientamento dei tester nei test di usabilità, consentendo il rapido passaggio tra la scrittura della lista e la navigazione nel catalogo.
* **File chiave coinvolti:**
  - `prototype/js/components/topbar.js`
  - `prototype/css/components/header.css`

### 3.7 Footer Desktop con Sezione FAQ e Link Istituzionali
* **Cosa è stato modificato:**
  - Implementato il componente `<sc-footer>` alla base di tutte le schermate principali, con layout a 4 colonne contenente FAQ rapide (come ordinare, tempi di consegna, resi e sostituzioni), contatti, orari e note sul prototipo.
* **File chiave coinvolti:**
  - `prototype/js/components/footer.js`
  - `prototype/css/components/footer.css`

### 3.8 Feedback Visivo per il Pulsante "Aggiungi" nella Lista Spesa
* **Cosa è stato modificato:**
  - Nella schermata della lista a mano libera (`listScreen.js`), il pulsante di conferma inserimento lista `#list-add-to-cart` ha ricevuto stili dedicati, padding generoso, stato hover chiaro e id univoci per i test automatizzati con Selenium/Playwright.
* **File chiave coinvolti:**
  - `prototype/js/components/listScreen.js`
  - `prototype/css/styles.css`

### 3.9 Azione Cestino nello Stepper Quantità del Carrello a Quantità 1
* **Cosa è stato modificato:**
  - Quando un articolo nel carrello ha quantità pari a 1 (`qty === 1`), l'azione a sinistra dello stepper (`sc-qty-stepper`) non è più un pulsante "−" disabilitato: si trasforma dinamicamente nell'icona di un **cestino** (`cestino.svg`), perfettamente integrata nello stile grafico napoletano/carte da gioco.
  - Cliccando sul cestino, l'elemento viene immediatamente rimosso dal carrello con feedback sonoro/accessibile e notifica toast con possibilità di annullamento.
  - Quando la quantità è maggiore di 1 (es. 2), il pulsante mostra il normale segno "−" per decrementare la quantità.
* **File chiave coinvolti:**
  - `prototype/assets/icons/interfaccia/cestino.svg`
  - `prototype/js/components/qtyStepper.js`
  - `prototype/js/components/cartRow.js`
  - `prototype/css/components/qty-stepper.css`

### 3.10 Opzioni di Consegna nel Checkout: Checkbox "Il prima possibile" e Tile "Seleziona un orario"
* **Cosa è stato modificato:**
  - Inizialmente introdotta la suddivisione tra consegna immediata entro 40 minuti ed orizzonte temporale programmato. Successivamente rifinita in radio button (vedi 3.13).
* **File chiave coinvolti:**
  - `prototype/data/delivery.js`
  - `prototype/js/components/checkoutScreen.js`
  - `prototype/css/components/checkout.css`

### 3.11 Azione Attiva "Prenota la consegna" a Carrello Vuoto
* **Cosa è stato modificato:**
  - Permesso all'utente di bloccare in anticipo la fascia oraria di consegna prima di riempire il carrello, con timer attivo per 20 minuti e guida al catalogo per raggiungere la spesa minima di 15,00 €.
* **File chiave coinvolti:**
  - `prototype/js/components/cartDrawer.js`
  - `prototype/js/components/catalogScreen.js`
  - `prototype/js/components/checkoutScreen.js`

### 3.12 Sblocco Dialogo Prodotti Esauriti
* **Cosa è stato modificato:**
  - In `totalBar.js` e `catalogScreen.js`, se sono presenti prodotti esauriti (`hasSoldOut === true`), il pulsante *"Prenota la consegna"* rimane attivo e cliccabile: al click si apre immediatamente la modale *"Prodotti esauriti nel carrello"*, che consente di confermare la rimozione automatica degli esauriti dal carrello e proseguire.
* **File chiave coinvolti:**
  - `prototype/js/components/totalBar.js`
  - `prototype/js/components/catalogScreen.js`
  - `prototype/index.html`

### 3.13 Conversione Opzioni di Consegna da Checkbox a Radio Button
* **Cosa è stato modificato:**
  - In [checkoutScreen.js](file:///Users/SIMONA.CORREALE/Desktop/video%20di%20natale/tag%20final%20project/tag/prototype/js/components/checkoutScreen.js), le opzioni *"Il prima possibile"* e *"Seleziona un orario"* sono state convertite in **radio button** con gruppo condiviso `name="delivery-mode"`.
  - Entrambe le card/tile sono implementate come `<label>` cliccabili su tutta la loro superficie, con indicatore circolare radio (`slot__radio`) con stile coerente e bordi arrotondati.
  - La selezione di *"Il prima possibile"* attiva la modalità express e nasconde la griglia oraria; la selezione di *"Seleziona un orario"* mostra immediatamente sotto l'orizzonte temporale dei 7 giorni e delle fasce orarie.
* **File chiave coinvolti:**
  - `prototype/js/components/checkoutScreen.js`
  - `prototype/css/components/checkout.css`

### 3.14 Ripristino Azione "Crea la tua lista" a Carrello Vuoto e Cache-Busting ?v=8
* **Cosa è stato modificato:**
  - Nel cassetto del carrello ([cartDrawer.js](file:///Users/SIMONA.CORREALE/Desktop/video%20di%20natale/tag%20final%20project/tag/prototype/js/components/cartDrawer.js)) e nel carrello laterale desktop ([catalogScreen.js](file:///Users/SIMONA.CORREALE/Desktop/video%20di%20natale/tag%20final%20project/tag/prototype/js/components/catalogScreen.js)), quando il carrello risulta vuoto (`lines.length === 0`), il pulsante primario d'azione è stato ripristinato a **"Crea la tua lista"** con collegamento diretto a `#/lista`.
  - Quando invece il carrello contiene articoli, il pulsante *"Crea la tua lista"* non viene mostrato (è presente unicamente l'azione di acquisto *"Prenota la consegna"*).
  - Lo stepper a quantità 1 mostra l'icona del cestino (`🗑️`) e rimuove direttamente il prodotto.
  - Aggiornato il parametro di cache-busting su tutti i 71 asset in [index.html](file:///Users/SIMONA.CORREALE/Desktop/video%20di%20natale/tag%20final%20project/tag/prototype/index.html) a `?v=8`.
* **File chiave coinvolti:**
  - `prototype/js/components/cartDrawer.js`
  - `prototype/js/components/catalogScreen.js`
  - `prototype/index.html`

### 3.15 Spostamento del Login a Valle della Compilazione della Lista Spesa e Cache ?v=9
* **Cosa è stato modificato:**
  - **Accesso Libero alla Creazione Lista (`<sc-list-screen>`):** Rimosso il blocco di autenticazione iniziale in [listScreen.js](file:///Users/SIMONA.CORREALE/Desktop/video%20di%20natale/tag%20final%20project/tag/prototype/js/components/listScreen.js) che mostrava l'empty state *"Accedi per usare la tua lista"* impedendo agli utenti non autenticati (o durante i test di usabilità) di digitare la propria lista.
  - **Login Spostato dopo la Compilazione:** L'utente non autenticato può ora accedere liberamente a `#/lista`, digitare i propri articoli a mano libera e cliccare *"Genera lista"*. Solo una volta che la lista è stata compilata ed elaborata con gli abbinamenti del catalogo:
    - Viene mostrato l'avviso informativo: *"Lista compilata! Accedi o registrati per salvare la tua spesa nel profilo e confermare la consegna."*
    - Il pulsante primario diventa *"Aggiungi al carrello e accedi"* (`#list-add-to-cart`), che salva i prodotti nel carrello e reindirizza alla schermata di login/registrazione (`#/accedi?modo=registrazione&next=%23%2Flista`), consentendo di tornare alla lista con il carrello popolato una volta effettuato l'accesso.
    - Viene inoltre reso disponibile il pulsante *"Vedi carrello"* (`#list-view-cart`) per consentire ai tester di osservare subito il carrello popolato anche come ospite prima del login finale al checkout.
  - **Cache-Busting Globale (`?v=9`):** Aggiornati tutti i 71 riferimenti di script e stylesheet in [index.html](file:///Users/SIMONA.CORREALE/Desktop/video%20di%20natale/tag%20final%20project/tag/prototype/index.html) alla versione `?v=9`.
* **File chiave coinvolti:**
  - `prototype/js/components/listScreen.js`
  - `prototype/css/styles.css`
  - `prototype/index.html`

---

## 4. Architettura dei File del Progetto

```text
tag/
├── cambio_agent.md                    # Questo documento di handover
├── index.html                         # Redirect / entry point generale
├── specifications/                    # Specifiche di progetto e requisiti tecnici
│   ├── prototype_specification.md
│   └── technical_specification.md
├── prototype/
│   ├── index.html                     # Entry point del prototipo (con ?v=9)
│   ├── assets/                        # Immagini, icone e logo del brand
│   ├── css/
│   │   ├── styles.css                 # Stili globali, reset, layout base
│   │   └── components/
│   │       ├── catalog-sidecart.css   # Carrello fisso laterale desktop
│   │       ├── checkout.css           # Schermata checkout, card "Il tuo ordine", slot fasce
│   │       ├── header.css             # Header desktop e topbar di navigazione
│   │       ├── footer.css             # Footer desktop con link e FAQ
│   │       ├── sold-out-dialog.css    # Modale centrata prodotti esauriti
│   │       ├── total-bar.css          # Barra subtotale e avvisi soglia minima 15€
│   │       ├── search-bar.css         # Stili barra di ricerca
│   │       └── product-card.css       # Schede prodotto, badge sconti e stepper
│   ├── js/
│   │   ├── main.js                    # Inizializzazione applicazione e router
│   │   ├── components/
│   │   │   ├── catalogScreen.js       # Schermata catalogo e sidecart desktop
│   │   │   ├── checkoutScreen.js      # Checkout, slot 7gg, card ordine con timer
│   │   │   ├── listScreen.js          # Lista spesa a mano libera + CTA Aggiungi al carrello
│   │   │   ├── listRow.js             # Singola riga prodotto della lista
│   │   │   ├── soldOutDialog.js       # Gestione modale prodotti esauriti
│   │   │   ├── totalBar.js            # Calcolo totali e blocco soglia < 15€
│   │   │   ├── topbar.js              # Header desktop e navigazione rapida
│   │   │   ├── footer.js              # Footer desktop
│   │   │   └── substitutePicker.js    # Selezione prodotti sostitutivi
│   │   ├── data/
│   │   │   ├── content.js             # Catalogo prodotti, categorie e descrizioni
│   │   │   └── delivery.js            # Configurazione slot consegna (daysAhead: 7)
│   │   └── services/
│   │       ├── store.js               # State manager reattivo in memoria
│   │       └── search.js              # Motore di ricerca e fuzzy matching per lista spesa
│   ├── tests/
│   │   └── guida-ai-test.md           # Protocollo e schede di test di usabilità Desktop
│   └── tokens/                        # Design tokens e integrazione Figma
```

---

## 5. Regole e Convenzioni da Ricordare per l'Agente

1. **Nessun Commit Automatico:**
   - L'utente ha espressamente indicato: *"smetti di lanciare i commit in automatico lo faccio io manualmente"*.
   - **NON** eseguire `git commit` né `git push` in automatico se non esplicitamente richiesto dall'utente.
2. **Git Sandbox su macOS:**
   - L'ambiente sandbox di esecuzione potrebbe bloccare la creazione del file lock `.git/index.lock`.
   - Se il comando `git commit` o `git push` fallisce con errore di permessi su `.git/index.lock`, eseguire il comando con `BypassSandbox: true`.
3. **Approccio Prototipale:**
   - Non introdurre framework pesanti (React, Vue, Webpack) a meno di esplicita richiesta: il progetto è pensato come prototipo Vanilla JS leggero, performante e immediatamente avviabile senza dipendenze `npm`.
