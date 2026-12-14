# Cambio Agent — Documento di Passaggio di Consegne e Storico Modifiche

> **Scopo di questo documento:**  
> Questo file funge da memoria permanente del progetto. Se cambi computer, se la sessione viene resettata o se un nuovo modello/agente AI subentra, questo documento contiene **tutto ciò che serve per comprendere istantaneamente il progetto, le modifiche implementate, l'architettura tecnica e le istruzioni operative**.

### 3.14 Ripristino Azione "Crea la tua lista" a Carrello Vuoto e Cache-Busting ?v=8
* **Cosa è stato modificato:**
  - Nel cassetto del carrello ([cartDrawer.js](file:///Users/SIMONA.CORREALE/Desktop/video%20di%20natale/tag%20final%20project/tag/prototype/js/components/cartDrawer.js)) e nel carrello laterale desktop ([catalogScreen.js](file:///Users/SIMONA.CORREALE/Desktop/video%20di%20natale/tag%20final%20project/tag/prototype/js/components/catalogScreen.js)), quando il carrello risulta vuoto (`lines.length === 0`), il pulsante primario d'azione è stato ripristinato a **"Crea la tua lista"** con collegamento diretto a `#/lista`.
  - Quando invece il carrello contiene articoli, il pulsante *"Crea la tua lista"* non viene mostrato (è presente unicamente l'azione di acquisto *"Prenota la consegna"*).
  - Lo stepper a quantità 1 mostra l'icona del cestino (`🗑️`) e rimuove direttamente il prodotto.
  - Nella cassa, le opzioni di consegna *"Il prima possibile"* e *"Seleziona un orario"* utilizzano radio button nativi mutualmente esclusivi (`name="delivery-mode"`).
  - Aggiornato il parametro di cache-busting su tutti i 71 asset in [index.html](file:///Users/SIMONA.CORREALE/Desktop/video%20di%20natale/tag%20final%20project/tag/prototype/index.html) a `?v=8`.
* **File chiave coinvolti:**
  - `prototype/js/components/cartDrawer.js`
  - `prototype/js/components/catalogScreen.js`
  - `prototype/index.html`

---

## 1. Informazioni Generali sul Progetto

* **Nome Progetto:** TAG Final Project — *Spesa a casa* (Azzicco)
* **Tipo di Applicazione:** Prototipo interattivo Web SPA (Vanilla HTML5, CSS3 modulare, JavaScript ES6 nativo senza build-step/bundler).
* **Repository Git:** `https://github.com/simonacorreale/tag.git`
* **Branch principale:** `main`
* **Ambiente di esecuzione:** Browser desktop moderno (Google Chrome, Safari, Edge, Firefox).
* **Testing:** Test di usabilità focalizzati esclusivamente su **Desktop** (risoluzioni 1280×800, 1440×900, 1920×1080 con mouse e tastiera).

### 3.14 Ripristino Azione "Crea la tua lista" a Carrello Vuoto e Cache-Busting ?v=8
* **Cosa è stato modificato:**
  - Nel cassetto del carrello ([cartDrawer.js](file:///Users/SIMONA.CORREALE/Desktop/video%20di%20natale/tag%20final%20project/tag/prototype/js/components/cartDrawer.js)) e nel carrello laterale desktop ([catalogScreen.js](file:///Users/SIMONA.CORREALE/Desktop/video%20di%20natale/tag%20final%20project/tag/prototype/js/components/catalogScreen.js)), quando il carrello risulta vuoto (`lines.length === 0`), il pulsante primario d'azione è stato ripristinato a **"Crea la tua lista"** con collegamento diretto a `#/lista`.
  - Quando invece il carrello contiene articoli, il pulsante *"Crea la tua lista"* non viene mostrato (è presente unicamente l'azione di acquisto *"Prenota la consegna"*).
  - Lo stepper a quantità 1 mostra l'icona del cestino (`🗑️`) e rimuove direttamente il prodotto.
  - Nella cassa, le opzioni di consegna *"Il prima possibile"* e *"Seleziona un orario"* utilizzano radio button nativi mutualmente esclusivi (`name="delivery-mode"`).
  - Aggiornato il parametro di cache-busting su tutti i 71 asset in [index.html](file:///Users/SIMONA.CORREALE/Desktop/video%20di%20natale/tag%20final%20project/tag/prototype/index.html) a `?v=8`.
* **File chiave coinvolti:**
  - `prototype/js/components/cartDrawer.js`
  - `prototype/js/components/catalogScreen.js`
  - `prototype/index.html`

---

## 2. Come Avviare il Progetto (Quickstart)

1. **Avviare il server HTTP locale** dalla root del progetto:
   ```bash
   python3 -m http.server 8080
   ```
2. **Aprire nel browser Desktop:**
   ```text
   http://localhost:8080/prototype/index.html
   ```
3. **Bypass Cache Browser:**
   - In `prototype/index.html` tutti gli script e fogli di stile hanno il parametro query anti-cache `?v=5`.
   - Durante lo sviluppo o tra sessioni di test, effettuare sempre un hard reload:
     - Mac: `Cmd + Shift + R`
     - Windows/Linux: `Ctrl + Shift + R`

### 3.14 Ripristino Azione "Crea la tua lista" a Carrello Vuoto e Cache-Busting ?v=8
* **Cosa è stato modificato:**
  - Nel cassetto del carrello ([cartDrawer.js](file:///Users/SIMONA.CORREALE/Desktop/video%20di%20natale/tag%20final%20project/tag/prototype/js/components/cartDrawer.js)) e nel carrello laterale desktop ([catalogScreen.js](file:///Users/SIMONA.CORREALE/Desktop/video%20di%20natale/tag%20final%20project/tag/prototype/js/components/catalogScreen.js)), quando il carrello risulta vuoto (`lines.length === 0`), il pulsante primario d'azione è stato ripristinato a **"Crea la tua lista"** con collegamento diretto a `#/lista`.
  - Quando invece il carrello contiene articoli, il pulsante *"Crea la tua lista"* non viene mostrato (è presente unicamente l'azione di acquisto *"Prenota la consegna"*).
  - Lo stepper a quantità 1 mostra l'icona del cestino (`🗑️`) e rimuove direttamente il prodotto.
  - Nella cassa, le opzioni di consegna *"Il prima possibile"* e *"Seleziona un orario"* utilizzano radio button nativi mutualmente esclusivi (`name="delivery-mode"`).
  - Aggiornato il parametro di cache-busting su tutti i 71 asset in [index.html](file:///Users/SIMONA.CORREALE/Desktop/video%20di%20natale/tag%20final%20project/tag/prototype/index.html) a `?v=8`.
* **File chiave coinvolti:**
  - `prototype/js/components/cartDrawer.js`
  - `prototype/js/components/catalogScreen.js`
  - `prototype/index.html`

---

## 3. Riepilogo Dettagliato di Tutte le Modifiche Recenti

### 3.1 Soglia Minimo d'Ordine (15,00 €)
* **Cosa è stato modificato:**
  - Rimosso il vecchio box giallo con barra di avanzamento e rimosso il messaggio di errore duplicato posizionato sotto il pulsante d'ordine.
  - Spostato l'avviso di mancato raggiungimento della soglia (`notice notice--warning cart-min-order-error`) **direttamente sopra il Totale** nel riepilogo del carrello.
  - Il pulsante *"Prenota la consegna"* viene disabilitato (`disabled` + stile non cliccabile) se il totale del carrello è inferiore a 15,00 €.
* **File chiave coinvolti:**
  - `prototype/js/components/totalBar.js`
  - `prototype/css/components/total-bar.css`
  - `prototype/js/components/catalogScreen.js`

### 3.2 Prenotazione Consegna: Fasce fino a 7 Giorni
* **Cosa è stato modificato:**
  - Esteso l'orizzonte temporale della selezione fasce a **7 giorni consecutivi a partire dalla data odierna** (`daysAhead: 7`, per un totale di 8 giorni: *Oggi* + 7 giorni successivi).
  - Generazione dinamica dei giorni della settimana (*Oggi*, *Domani*, *Mer*, *Gio*, *Ven*, *Sab*, *Dom*) con relativo costo minimo di consegna.
  - Supporto visivo alle fasce ecologiche verdi (a minor impatto ambientale con furgone verde).
* **File chiave coinvolti:**
  - `prototype/data/delivery.js`
  - `prototype/js/components/checkoutScreen.js`
  - `prototype/css/components/checkout.css`

### 3.3 Card dell'Ordine & Timer di Sessione (Checkout)
* **Cosa è stato modificato:**
  - Integrato il countdown sincronizzato del timer di sessione (20 minuti di blocco carrello) all'interno dell'aside desktop *"Il tuo ordine"* e nella barra superiore del checkout.
  - Rimosso il pulsante di test/debug *"Simula timer scaduto"* dalla UI per evitare confusione durante i test utente.
* **File chiave coinvolti:**
  - `prototype/js/components/checkoutScreen.js`
  - `prototype/css/components/checkout.css`

### 3.4 Lista della Spesa a Mano Libera & Tasto "Aggiungi al carrello"
* **Cosa è stato modificato:**
  - Nella schermata Lista Spesa (`listScreen.js`), aggiunto sotto l'elenco dei prodotti riconosciuti/abbinati (`Esito`) il pulsante CTA verde **"Aggiungi al carrello"**.
  - Layout desktop a due colonne: a sinistra la lista degli esiti con sostituti configurabili, a destra il form testuale sticky con pulsante di analisi.
  - Cliccando sul pulsante, tutti gli articoli selezionati vengono aggiunti al carrello e l'utente riceve feedback visivo immediato.
* **File chiave coinvolti:**
  - `prototype/js/components/listScreen.js`
  - `prototype/js/components/listRow.js`
  - `prototype/js/components/substitutePicker.js`
  - `prototype/css/styles.css`

### 3.5 Modale Desktop Prodotti Esauriti (`soldOutDialog`)
* **Cosa è stato modificato:**
  - Risolto problema di layout e allineamento della modale su desktop e tablet: backdrop semitrasparente a tutto schermo (`dialog-backdrop`), finestra centrata verticalmente e orizzontalmente con scroll interno (`max-height: 85vh`).
  - Formattazione elegante dell'articolo esaurito: `Nome Prodotto · Brand (Formato)` affiancato dal badge `Esaurito`.
  - Box informativo giallo con spiegazione che gli articoli esauriti sono stati scorporati dal totale.
  - Doppia azione chiara: *"Continua comunque"* (prosegue verso il checkout) e *"Torna al carrello"* (chiude la modale e riapre il carrello).
* **File chiave coinvolti:**
  - `prototype/js/components/soldOutDialog.js`
  - `prototype/css/components/sold-out-dialog.css`

### 3.6 Catalogo & Sidecart Desktop
* **Cosa è stato modificato:**
  - Implementazione del **Sidecart desktop**: carrello fisso laterale a destra visibile durante la navigazione del catalogo.
  - Stepper interattivo (`- 1 +`) con sincronizzazione immediata con lo stato globale dello store senza refresh di pagina.
  - Header desktop con logo, barra di ricerca ad autocompletamento rapido, pulsanti preferenze alimentari / criteri dietetici.
  - Footer desktop con FAQ espandibili a fisarmonica, crediti e collegamenti informativi.
* **File chiave coinvolti:**
  - `prototype/js/components/catalogScreen.js`
  - `prototype/css/components/catalog-sidecart.css`
  - `prototype/js/components/topbar.js`
  - `prototype/css/components/header.css`
  - `prototype/js/components/footer.js`
  - `prototype/css/components/footer.css`

### 3.7 Testbook di Usabilità Esclusivamente Desktop
* **Cosa è stato modificato:**
  - Riscrittura completa di `prototype/tests/guida-ai-test.md` per isolare solo i flussi Desktop ed eliminare ogni elemento o riferimento mobile/responsive/touch.
  - 7 scenari/moduli di test formalizzati:
    1. `TB-01`: Catalogo & Sidecart Desktop
    2. `TB-02`: Soglia Minimo d'ordine (15,00 €)
    3. `TB-03`: Lista della spesa a mano libera & CTA Aggiungi al carrello
    4. `TB-04`: Checkout Desktop: Fasce a 7 giorni & Timer 20 min
    5. `TB-05`: Gestione Prodotti Esauriti & Modale Desktop
    6. `TB-06`: Pagamento con Carta Desktop & Gestione Errori
    7. `TB-07`: Flusso End-to-End Desktop Completo
  - Include scheda credenziali e carte di prova (inclusa carta rifiutata `4000 0000 0000 0002`), metriche SUS e scheda moderatore.
* **File chiave coinvolti:**
  - `prototype/tests/guida-ai-test.md`

### 3.8 Rimozione Pulsante "Crea la tua lista" dal Carrello
* **Cosa è stato modificato:**
  - Rimosso il pulsante secondario *"Crea la tua lista"* dal riepilogo del carrello laterale (sidecart), dal cassetto a scorrimento (`cartDrawer`) e dalla barra totale (`totalBar`).
  - L'azione rimane unicamente presente nella navigazione principale dell'header (`topbar.js`), evitando distrazioni durante il processo di finalizzazione dell'ordine e lasciando *"Prenota la consegna"* come CTA primaria unica nel carrello.
* **File chiave coinvolti:**
  - `prototype/js/components/totalBar.js`
  - `prototype/js/components/catalogScreen.js`
  - `prototype/js/components/cartDrawer.js`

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
  - **Tile "Il prima possibile":** È stata trasformata per utilizzare una **checkbox nativa** (`<input type="checkbox">`), generata **attiva/selezionata per default** (`checked: true`) con pre-selezione automatica dello slot express (entro 40 minuti, 3,90 €).
  - **Tile "Seleziona un orario":** È stata introdotta una seconda tile dedicata alla consegna programmata, con icona calendario, checkbox di stato e tariffa di partenza (*"da 1,90 €"*).
  - **Orizzonte temporale condizionale:** Quando l'utente seleziona la tile *"Seleziona un orario"* (oppure deseleziona la checkbox *"Il prima possibile"*), sotto la tile compare dinamicamente l'orizzonte temporale con i tab dei giorni (Oggi, Domani, ecc.) e la griglia delle fasce orarie.
  - Quando la consegna rapida *"Il prima possibile"* è attiva (default), l'orizzonte temporale rimane nascosto e compatto.
* **File chiave coinvolti:**
  - `prototype/data/delivery.js`
  - `prototype/js/components/checkoutScreen.js`
  - `prototype/css/components/checkout.css`

### 3.11 Azione Attiva "Prenota la consegna" a Carrello Vuoto
* **Cosa è stato modificato:**
  - In precedenza, con il carrello vuoto (`lines.length === 0`), il pulsante *"Prenota la consegna"* nel cassetto (`cartDrawer.js`) e nel carrello laterale del catalogo (`catalogScreen.js`) era disabilitato e privo di azione.
  - È stata **attivata l'azione** su *"Prenota la consegna"* anche quando il carrello è vuoto: al click, il cassetto si chiude e conduce l'utente alla schermata di scelta della consegna in cassa (`#/cassa`).
  - Nella cassa (`checkoutScreen.js`), il primo passaggio (*"Quando ti portiamo la spesa?"*) è ora fruibile anche a carrello vuoto o sotto soglia: l'utente può bloccare e prenotare in anticipo la fascia oraria che rimarrà riservata per 20 minuti con il timer attivo.
  - Se il carrello non ha ancora raggiunto il minimo d'ordine di 15,00 €, sotto le opzioni di consegna viene mostrato l'avviso con la CTA primaria *"Continua la spesa nel catalogo"*, guidando l'utente a riempire il carrello mentre la fascia oraria prescelta resta bloccata.
* **File chiave coinvolti:**
  - `prototype/js/components/cartDrawer.js`
  - `prototype/js/components/catalogScreen.js`
  - `prototype/js/components/checkoutScreen.js`

### 3.12 Sblocco Dialogo Prodotti Esauriti, Rimozione "Crea la tua lista" e Invalidation Cache Asset
* **Cosa è stato modificato:**
  - **Sblocco Modale Prodotti Esauriti (`<sc-sold-out-dialog>`):** In precedenza, in `totalBar.js` e `catalogScreen.js`, il pulsante *"Prenota la consegna"* risultava disabilitato quando il totale dei prodotti disponibili non raggiungeva la soglia minima di 15,00 € (`minReached === false`). Questo impediva l'apertura del dialogo di conferma quando nel carrello erano presenti articoli esauriti (ad esempio carrello con articolo esaurito e subtotale di 0,40 €). Ora, se sono presenti prodotti esauriti (`hasSoldOut === true`), il pulsante *"Prenota la consegna"* rimane attivo e cliccabile: al click si apre immediatamente la modale *"Prodotti esauriti nel carrello"*, che consente di confermare la rimozione automatica degli esauriti dal carrello e proseguire.
  - **Rimozione Tasto "Crea la tua lista" e Icona Cestino a Quantità 1:** Confermato che nel carrello (`cartDrawer.js` e `totalBar.js`) il tasto "Crea la tua lista" non è presente e che l'azione a sinistra dello stepper a quantità 1 è l'icona del cestino (`cestino.svg`), che rimuove immediatamente l'articolo.
  - **Cache-Busting Globale (`?v=7`):** Aggiornati tutti i 71 riferimenti di script e stylesheet in `prototype/index.html` con versione `?v=7` per prevenire il caricamento di versioni obsolete dalla cache del browser (evitando la persistenza visiva del vecchio tasto o del vecchio stepper).
* **File chiave coinvolti:**
  - `prototype/js/components/totalBar.js`
  - `prototype/js/components/catalogScreen.js`
  - `prototype/index.html`

### 3.13 Conversione Opzioni di Consegna da Checkbox a Radio Button
* **Cosa è stato modificato:**
  - In [checkoutScreen.js](file:///Users/SIMONA.CORREALE/Desktop/video%20di%20natale/tag%20final%20project/tag/prototype/js/components/checkoutScreen.js#L238-L300), le opzioni *"Il prima possibile"* e *"Seleziona un orario"* sono state convertite da checkbox a **radio button** con gruppo condiviso `name="delivery-mode"`.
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
  - Nella cassa, le opzioni di consegna *"Il prima possibile"* e *"Seleziona un orario"* utilizzano radio button nativi mutualmente esclusivi (`name="delivery-mode"`).
  - Aggiornato il parametro di cache-busting su tutti i 71 asset in [index.html](file:///Users/SIMONA.CORREALE/Desktop/video%20di%20natale/tag%20final%20project/tag/prototype/index.html) a `?v=8`.
* **File chiave coinvolti:**
  - `prototype/js/components/cartDrawer.js`
  - `prototype/js/components/catalogScreen.js`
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
│   ├── index.html                     # Entry point del prototipo (con ?v=8)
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

### 3.14 Ripristino Azione "Crea la tua lista" a Carrello Vuoto e Cache-Busting ?v=8
* **Cosa è stato modificato:**
  - Nel cassetto del carrello ([cartDrawer.js](file:///Users/SIMONA.CORREALE/Desktop/video%20di%20natale/tag%20final%20project/tag/prototype/js/components/cartDrawer.js)) e nel carrello laterale desktop ([catalogScreen.js](file:///Users/SIMONA.CORREALE/Desktop/video%20di%20natale/tag%20final%20project/tag/prototype/js/components/catalogScreen.js)), quando il carrello risulta vuoto (`lines.length === 0`), il pulsante primario d'azione è stato ripristinato a **"Crea la tua lista"** con collegamento diretto a `#/lista`.
  - Quando invece il carrello contiene articoli, il pulsante *"Crea la tua lista"* non viene mostrato (è presente unicamente l'azione di acquisto *"Prenota la consegna"*).
  - Lo stepper a quantità 1 mostra l'icona del cestino (`🗑️`) e rimuove direttamente il prodotto.
  - Nella cassa, le opzioni di consegna *"Il prima possibile"* e *"Seleziona un orario"* utilizzano radio button nativi mutualmente esclusivi (`name="delivery-mode"`).
  - Aggiornato il parametro di cache-busting su tutti i 71 asset in [index.html](file:///Users/SIMONA.CORREALE/Desktop/video%20di%20natale/tag%20final%20project/tag/prototype/index.html) a `?v=8`.
* **File chiave coinvolti:**
  - `prototype/js/components/cartDrawer.js`
  - `prototype/js/components/catalogScreen.js`
  - `prototype/index.html`

---

## 5. Regole e Convenzioni da Ricordare per l'Agente

1. **Nessun Commit Automatico:**
   - L'utente ha espressamente indicato: *"smetti di lanciare i commit in automatico lo faccio io manualmente"*.
   - **NON** eseguire `git commit` né `git push` in automatico. Lasciare le modifiche nell'albero di lavoro e comunicare chiaramente i file modificati all'utente.
2. **Git Sandbox su macOS:**
   - L'ambiente sandbox di esecuzione potrebbe bloccare la creazione del file lock `.git/index.lock`.
   - Se il comando `git commit` o `git push` fallisce con errore di permessi su `.git/index.lock`, eseguire il comando con `BypassSandbox: true`.
3. **Approccio Prototipale:**
   - Non introdurre framework pesanti (React, Vue, Webpack) a meno di esplicita richiesta: il progetto è pensato come prototipo Vanilla JS leggero, performante e immediatamente avviabile senza dipendenze `npm`.
