# User Test Script — Spesa a casa (Azzicco / TAG)

**Context:** Prototype repo, `prototype_specification.md`, `technical_specification.md`, `cambio_agent.md`.  
**Duration:** 12 minutes max per session, tester speaking aloud.  
**Device:** Desktop (mouse + keyboard, monitor 1280×800 or larger).

---

## Goal of the Test
> "Can a desktop user compose a grocery basket from a freeform text list, understand and recover from threshold and availability constraints, and book a delivery slot without feeling lost or blocked?"

---

## 1. Intro (Moderator Script)

*"Grazie per essere qui oggi ad aiutarci a valutare questo prototipo di spesa online. Vogliamo chiarire fin da subito che stiamo testando l'interfaccia e non le tue capacità: non esistono risposte giuste o sbagliate, e qualsiasi intoppo o dubbio incontrerai sarà un'indicazione preziosa per noi. Ti chiediamo di pensare ad alta voce durante tutte le azioni, descrivendo ciò che stai guardando, quello che cerchi di fare e cosa ti aspetti che accada a ogni click. Utilizzeremo dati e carte di credito di prova fittizie che ti forniremo su un foglio, quindi non dovrai inserire alcuna informazione personale reale."*

---

## 2. Tasks

### Task 1 — Comporre la spesa a partire da una lista appuntata
* **Scenario text (as read by the moderator):**  
  > *"Immagina di dover fare la spesa settimanale e di avere già un appunto scritto con tre cose essenziali che ti servono: pane, pasta e latte. Vorresti inserire questi prodotti tutti insieme nella piattaforma per aggiungerli rapidamente alla tua spesa."*
* **Expected path:**  
  1. Dalla schermata iniziale (`catalogScreen`), l'utente individua l'accesso alla lista della spesa.
  2. Entra in `listScreen`.
  3. Digita o incolla `pane, pasta, latte` nella casella di testo a mano libera (`#list-input`).
  4. Avvia l'elaborazione della lista.
  5. Controlla gli abbinamenti proposti nelle righe di esito (`listRow`).
  6. Conferma l'inserimento cliccando sul pulsante dedicato sotto l'elenco (`#list-add-to-cart-btn`).
  7. I prodotti confluiscono nel carrello laterale (`catalogSidecart`).
* **Success criterion:**  
  I 3 articoli della lista risultano aggiunti al carrello e visibili con quantità e subtotale aggiornati.

---

### Task 2 — Gestione del minimo d'ordine (Non-happy state: Soglia < 15,00 €)
* **Scenario text (as read by the moderator):**  
  > *"I prodotti della tua lista sono ora nel carrello. Vorresti procedere subito a prenotare la consegna per ricevere questi articoli a casa tua."*
* **Expected path:**  
  1. L'utente esamina il carrello laterale (`catalogSidecart`) o la barra di riepilogo (`totalBar`).
  2. Rileva l'avviso di soglia minima posizionato sopra il totale (`.notice--warning.cart-min-order-error`) che indica l'importo mancante per raggiungere i 15,00 €.
  3. Constata che il pulsante per procedere alla cassa è disabilitato/bloccato.
  4. Riconosce la necessità di aggiungere altri articoli per sbloccare l'ordine.
  5. Torna al catalogo (`catalogScreen`) o usa la barra di ricerca (`topbar`) per aggiungere uno o più prodotti fino a superare 15,00 €.
  6. L'avviso scompare e il pulsante per procedere alla cassa diventa attivo.
* **Success criterion:**  
  Il tester identifica autonomamente il motivo del blocco, integra il carrello con prodotti sufficienti a raggiungere la soglia di 15,00 € e sblocca il pulsante di prenotazione consegna.

---

### Task 3 — Gestione di un imprevisto di disponibilità (Non-happy state: Prodotto esaurito)
* **Scenario text (as read by the moderator):**  
  > *"Ora che il tuo carrello è pronto, procedi verso la conferma. Il sistema ti avvisa che uno degli articoli scelti non è attualmente disponibile in magazzino: decidi come comportarti per proseguire con la tua spesa."*
* **Expected path:**  
  1. L'utente clicca sul pulsante per prenotare la consegna.
  2. Compare a schermo la modale centrata dei prodotti esauriti (`soldOutDialog` con `.dialog-backdrop`).
  3. L'utente legge il messaggio informativo e nota quale articolo è esaurito ed escluso dal totale.
  4. Valuta le opzioni a disposizione e sceglie di proseguire cliccando su *"Continua comunque"* (`#sold-out-continue-btn`).
  5. La modale si chiude e l'utente atterra correttamente nella schermata di cassa (`checkoutScreen`).
* **Success criterion:**  
  Il tester comprende che il prodotto esaurito non verrà consegnato né addebitato, non abbandona il flusso e supera la modale raggiungendo la schermata di checkout.

---

### Task 4 — Scelta di una fascia ecologica e finalizzazione dell'ordine
* **Scenario text (as read by the moderator):**  
  > *"Sei nella schermata di prenotazione. Vorresti farti consegnare la spesa a casa nei prossimi giorni scegliendo una fascia oraria a minor impatto ambientale (ecologica), e completare l'ordine utilizzando i dati della carta di prova che hai sulla scheda."*
* **Expected path:**  
  1. In `checkoutScreen`, l'utente naviga tra le schede dei giorni disponibili (`.checkout__day-tab`, fino a 7 giorni).
  2. Individua e seleziona una fascia oraria contrassegnata come ecologica (`.slot-item--eco`).
  3. Verifica l'aggiornamento del totale nella card laterale *"Il tuo ordine"* e nota la presenza del timer di riserva.
  4. Inserisce i dati di pagamento di prova nel form carta (`.checkout__payment`).
  5. Clicca sul pulsante di conferma definitiva dell'ordine.
  6. Viene reindirizzato alla schermata di riepilogo/conferma finale (`summaryScreen`).
* **Success criterion:**  
  L'utente seleziona con successo una fascia con icona verde/ecologica, compila correttamente i campi della carta e visualizza il messaggio di ordine confermato con codice riepilogativo.

---

## 3. Follow-up (Domande conclusive post-test)

1. *"C'è stato un momento specifico durante il percorso in cui hai avuto dubbi su cosa fare o in cui l'interfaccia non si è comportata come ti aspettavi?"*
2. *"Come hai valutato la chiarezza degli avvisi relativi al minimo di spesa di 15 € e al prodotto esaurito?"*
3. *"Se dovessi fare la tua reale spesa settimanale con questa applicazione, quale funzionalità o passaggio vorresti vedere migliorato o reso più immediato?"*

---

## 4. Not Testable Yet (Requisiti da specifica non presenti nel codice)

I seguenti elementi, citati nella documentazione preliminare o nei concept, non sono implementati nel prototipo corrente e **non devono essere oggetto di compiti durante il test**:
* Inserimento vocale (speech-to-text) per la compilazione della lista della spesa a mano libera.
* Pagamento tramite buoni pasto (US-09).
* Modifica dell'ordine o aggiunta di articoli successiva alla conferma d'acquisto.
