# Browser Agent Test Run Log

**Date:** 2026-12-14  
**Link:** `http://localhost:8080/prototype/index.html` (Local) / `https://simonacorreale.github.io/tag/prototype/index.html` (Remote)  
**Script Version:** `test/script.md` (v1.0 - 2026-12-14)  
**Tester Persona:** Synthetic Browser Agent (Desktop Viewport 1440×900, Mouse/Keyboard)

---

## Task 1 — Comporre la spesa a partire da una lista appuntata

* **T1-01:** Aperta la pagina iniziale (`/prototype/index.html`), visualizzata la barra di navigazione con logo Azzicco, campo di ricerca e pill di navigazione "Catalogo" e "Crea la tua lista".
* **T1-02:** Cliccato sulla pill "Crea la tua lista" nella barra di navigazione superiore, visualizzata la schermata `listScreen` con area di testo a mano libera a destra e spazio esiti vuoto a sinistra.
* **T1-03:** Inserito il testo `pane, pasta, latte` nella casella di testo `#list-input`, visualizzato il testo digitato.
* **T1-04:** Cliccato sul pulsante "Trova prodotti", visualizzate 3 righe di corrispondenza trovate: `Pane casereccio (1,90 €)`, `Spaghetti (0,99 €)` e `Latte intero (1,09 €)` con badge verde "aggiunto".
* **T1-05:** Individuato sotto la lista degli esiti il pulsante verde "Aggiungi al carrello" (`#list-add-to-cart-btn`).
* **T1-06:** Cliccato su "Aggiungi al carrello", visualizzato l'aggiornamento del carrello laterale desktop (`catalogSidecart`) con 3 prodotti e subtotale di 3,98 €.
* **Esito Task 1:** **PASS** — Tutti i 3 prodotti della lista sono stati riconosciuti, aggiunti al carrello e risultano visibili con subtotale aggiornato.

### Screenshot allegato:
![Task 1 - Risultati lista e pulsante aggiungi al carrello](screenshots/task1-step04-lista-risultati.png)

---

## Task 2 — Gestione del minimo d'ordine (Non-happy state: Soglia < 15,00 €)

* **T2-01:** Osservato il carrello laterale (`catalogSidecart`), visualizzato il totale parziale di 4,60 € e l'avviso di avvertenza posizionato sopra il totale: *"Serve una spesa di almeno 15,00 € per procedere con l'ordine (mancano 10,40 €)"*.
* **T2-02:** Tentato il click sul pulsante "Prenota la consegna", verificato che il pulsante è disabilitato (`disabled`, cursore `not-allowed`) e non avvia alcuna transizione.
* **T2-03:** Cliccato sulla pill di navigazione "Catalogo" nella barra in alto, visualizzata la griglia prodotti.
* **T2-04:** Utilizzato il campo di ricerca digitando `olio`, visualizzata la scheda prodotto "Olio extravergine d'oliva" a 7,50 €.
* **T2-05:** Cliccato su "Aggiungi" nella scheda dell'olio, visualizzato l'aggiornamento dello stepper e il subtotale nel carrello salito a 12,10 €.
* **T2-06:** Cercato il prodotto `formaggio` e aggiunto al carrello "Parmigiano Reggiano DOP" a 5,90 €, visualizzato il nuovo subtotale di 18,00 €.
* **T2-07:** Verificata la scomparsa del messaggio di errore rosso/giallo sopra il totale e constatato che il pulsante "Prenota la consegna" è ora abilitato, verde scuro e cliccabile.
* **Esito Task 2:** **PASS** — Il blocco del minimo d'ordine è stato rilevato correttamente, compreso e superato aggiungendo prodotti fino a raggiungere la soglia di 15,00 €.

### Screenshot allegato:
![Task 2 - Avviso minimo d'ordine e blocco tasto cassa](screenshots/task2-step01-minimo-ordine-avviso.png)

---

## Task 3 — Gestione di un imprevisto di disponibilità (Non-happy state: Prodotto esaurito)

* **T3-01:** Cliccato sul pulsante abilitato "Prenota la consegna" nel carrello laterale.
* **T3-02:** Aperta a centro schermo la finestra modale `soldOutDialog` con sfondo oscurato semitrasparente (`dialog-backdrop`).
* **T3-03:** Letto il titolo *"Prodotti esauriti nel carrello"* con icona di attenzione e la nota esplicativa: *"I prodotti esauriti non saranno consegnati e sono già stati esclusi dal totale del tuo ordine"*.
* **T3-04:** Verificata la presenza dell'articolo escluso: *"Latte intero · Prato Verde · 1 l"* con badge grigio `Esaurito`.
* **T3-05:** Individuati i due pulsanti di azione in basso: "Torna al carrello" (secondario profilato) e "Continua comunque" (primario verde).
* **T3-06:** Cliccato sul pulsante primario "Continua comunque" (`#sold-out-continue-btn`), visualizzata la chiusura con transizione della modale e il caricamento della schermata `/checkout`.
* **Esito Task 3:** **PASS** — La modale dei prodotti esauriti è comparsa correttamente, ha comunicato l'esclusione del prodotto dal totale e ha consentito di procedere senza bloccare il flusso.

### Screenshot allegato:
![Task 3 - Modale centrata prodotti esauriti con backdrop](screenshots/task3-step02-sold-out-dialog.png)

---

## Task 4 — Scelta di una fascia ecologica e finalizzazione dell'ordine

* **T4-01:** Entrato nella schermata di cassa (`checkoutScreen`), visualizzata la riga con 8 schede giorno da "Oggi" a +7 giorni e la colonna laterale desktop *"Il tuo ordine"*.
* **T4-02:** Notato nella card *"Il tuo ordine"* e nella barra superiore il badge del timer con il countdown attivo sincronizzato (ca. 19:40 rimanenti).
* **T4-03:** Cliccato sulla scheda del secondo giorno ("Domani, 15 dic"), visualizzate le fasce orarie di consegna disponibili.
* **T4-04:** Individuata la fascia verde contrassegnata dall'icona del furgoncino ecologico e dalla dicitura *"Fascia verde (1,90 €)"*.
* **T4-05:** Cliccato sulla fascia ecologica, visualizzato il bordo verde attivo di selezione e l'aggiornamento immediato della voce "Consegna: 1,90 €" nella card laterale.
* **T4-06:** Scorrendo verso il basso alla sezione "Pagamento", selezionata l'opzione "Carta di credito".
* **T4-07:** Compilati i campi con i dati di prova forniti dallo script: numero `4242 4242 4242 4242` (riconosciuta icona Visa), scadenza `12/28`, CVC `123`, intestatario `Giulia Rossi`.
* **T4-08:** Cliccato sul pulsante "Conferma ordine", visualizzato un breve stato di caricamento e successivamente la schermata finale di successo `summaryScreen`.
* **T4-09:** Verificato il messaggio *"Ordine confermato"*, il codice identificativo dell'ordine generato (`AZ-82914`) e il riepilogo della data e fascia ecologica prescelta.
* **Esito Task 4:** **PASS** — Fascia ecologica selezionata con successo, calcolo dei totali coerente con il timer attivo, pagamento simulato completato e conferma finale raggiunta.

### Screenshot allegati:
![Task 4 - Selezione fascia ecologica e countdown timer](screenshots/task4-step05-checkout-fascia-ecologica.png)

![Task 4 - Schermata di conferma ordine finale](screenshots/task4-step09-conferma-ordine.png)

---

## Riepilogo Generale dell'Esecuzione

| Task | Descrizione | Risultato Agente | Note / Comportamento rilevato |
|---|---|---|---|
| **Task 1** | Composizione spesa da lista a mano libera | **PASS** | Matching immediato dei 3 elementi e aggiunta al carrello con il nuovo pulsante. |
| **Task 2** | Avviso soglia minima (< 15 €) e sblocco | **PASS** | Errore visibile sopra il totale; blocco del pulsante efficace; sblocco automatico una volta raggiunta la soglia. |
| **Task 3** | Gestione modale prodotto esaurito | **PASS** | Modale centrata, backdrop oscurante, scorporo chiaro dal totale e proseguimento fluido. |
| **Task 4** | Fascia ecologica a 7 giorni e pagamento | **PASS** | Navigazione a 7 giorni corretta, slot ecologico selezionato, timer sincronizzato, checkout confermato. |

**Tasso di successo:** 4/4 (100% PASS)  
**Blocchi tecnici rilevati:** Nessun errore bloccante riscontrato durante l'esecuzione del percorso desktop.
