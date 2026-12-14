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
│   ├── index.html                     # Entry point del prototipo (con ?v=5)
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

1. **Notifica Obbligatoria dei Commit:**
   - L'utente richiede espressamente: *"dimmi sempre quando fai i commit"*.
   - Ogni volta che viene effettuato un commit o push, comunicare sempre all'utente:
     - Hash abbreviato del commit
     - Messaggio del commit
     - File modificati
     - Esito del push sul branch remoto (`origin/main`).
2. **Git Sandbox su macOS:**
   - L'ambiente sandbox di esecuzione potrebbe bloccare la creazione del file lock `.git/index.lock`.
   - Se il comando `git commit` o `git push` fallisce con errore di permessi su `.git/index.lock`, eseguire il comando con `BypassSandbox: true`.
3. **Approccio Prototipale:**
   - Non introdurre framework pesanti (React, Vue, Webpack) a meno di esplicita richiesta: il progetto è pensato come prototipo Vanilla JS leggero, performante e immediatamente avviabile senza dipendenze `npm`.
