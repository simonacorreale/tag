# Testbook di Usabilità — Piattaforma Desktop "Spesa a casa" (Azzicco)

Protocollo e scheda di conduzione dei **test di usabilità dedicati esclusivamente all'esperienza Desktop** (risoluzioni consigliate: monitor 1280×800, 1440×900 o 1920×1080 con mouse e tastiera).

---

## 1. Guida per il Moderatore (Desktop Setup)

### Configurazione della postazione
1. Avvia il server locale del prototipo:
   ```bash
   python3 -m http.server 8080
   ```
2. Apri Google Chrome o Safari su desktop a schermo intero all'indirizzo:  
   **`http://localhost:8080/prototype/index.html`**
3. Assicurati che la finestra sia a grandezza desktop (larghezza > 1024px, ideale 1280px–1440px).
4. Tra una sessione e l'altra **ricarica la pagina con hard reload** (`Cmd + Shift + R` su Mac o `Ctrl + Shift + R` su Windows) per azzerare lo stato di carrello, storico e ordini.

### Dati da consegnare al partecipante su scheda cartacea

> **Regola per il partecipante:** "Non userai dati personali o carte reali: il sistema è un prototipo interattivo e non effettua alcun addebito reale."

| Campo | Valore di test pronto |
|---|---|
| **Account già configurato** | `giulia.rossi@esempio.it` · password: `spesa2026` |
| **Lista della spesa a mano libera** | `pane`, `pasta`, `latte`, `formaggio` |
| **Carta di credito valida** | `4242 4242 4242 4242` · scadenza futura (es. `12/28`) · CVC: `123` · Intestatario: `Giulia Rossi` |
| **Carta di prova rifiutata (test errore)** | `4000 0000 0000 0002` (stessi altri campi) |

---

## 2. Indice dei Testbook Desktop

| ID | Modulo Desktop | Flusso & Componenti Desktop verificati | Durata |
|---|---|---|---|
| **TB-01** | **Catalogo & Sidecart Desktop** | Griglia prodotti a 3 colonne, Sidecart sticky a destra, stepper e avviso soglia minima | 10 min |
| **TB-02** | **Soglia Minimo d'ordine (15,00 €)** | Visualizzazione errore rosso sopra al totale, blocco/sblocco del pulsante cassa | 10 min |
| **TB-03** | **Lista a mano libera & CTA Aggiungi al carrello** | Form a 2 colonne, matching automatico, picker sostituti e tasto "Aggiungi al carrello" | 15 min |
| **TB-04** | **Checkout: Fasce a 7 giorni & Timer 20 min** | Schede giorno a 1 settimana, fasce ecologiche verdi, countdown sincronizzato (header + aside) | 15 min |
| **TB-05** | **Gestione Esauriti & Modale Desktop** | Modale centrata prodotti esauriti, esclusione dal totale, opzioni "Continua" vs "Torna al carrello" | 10 min |
| **TB-06** | **Pagamento con Carta & Recupero errori** | Validazione campi carta desktop, rilevamento circuito Visa/Mastercard, gestione rifiuto banca | 15 min |
| **TB-07** | **Test End-to-End Desktop Completo** | Percorso continuativo: Home → Catalogo → Lista → Checkout → Conferma ordine | 30 min |

---

## 3. Schede operative del Testbook

---

### TB-01: Catalogo & Sidecart Desktop

* **Obiettivo:** Verificare l'usabilità del layout a due colonne (griglia prodotti a sinistra + carrello laterale fisso a destra), l'interazione con gli stepper di quantità e la visibilità del subtotale.
* **Precondizioni:** Utente sulla home page o catalogo, carrello inizialmente vuoto.

#### Script per il moderatore:
> *"Sei nella schermata del catalogo. Vorresti fare la spesa cercando un paio di prodotti per la cena: trova del pane casereccio e aggiungi 2 confezioni al carrello, poi cerca una confezione di spaghetti."*

#### Task dell'utente:
1. Usa la barra di ricerca desktop in alto per cercare *"pane"*.
2. Individua la scheda di *"Pane casereccio"* e clicca sul pulsante *"Aggiungi"*.
3. Usa lo stepper `+` per portare la quantità a 2.
4. Osserva la colonna di destra (**Sidecart**).
5. Aggiungi anche *"Spaghetti"* direttamente dai risultati o dal reparto Pasta.

#### Cosa verificare sull'interfaccia Desktop:
- [ ] La barra di ricerca desktop è immediatamente individuabile senza dover aprire menu.
- [ ] Al primo click su *"Aggiungi"*, la card si aggiorna mostrando lo stepper (`- 1 +`) e l'etichetta *"Nel carrello: 1"*.
- [ ] La colonna destra del carrello (*Sidecart*) si aggiorna istantaneamente mostrando le righe con immagine, nome, prezzo e subtotale complessivo senza ricaricare la pagina.
- [ ] Il carrello laterale rimane ancorato a destra (sticky) durante lo scroll della pagina dei prodotti.

---

### TB-02: Gestione Soglia Minimo d'ordine (15,00 €)

* **Obiettivo:** Verificare che l'utente comprenda chiaramente la presenza del limite di spesa minima per la consegna (15,00 €), il motivo del blocco del pulsante e la trasparenza delle cifre mancanti.
* **Precondizioni:** Carrello con importo inferiore a 15,00 € (es. 3,80 €).

#### Script per il moderatore:
> *"Hai inserito solo pane e pasta nel carrello per un totale di circa 4 €. Prova ora a procedere per farti consegnare la spesa a casa."*

#### Task dell'utente:
1. Guarda la colonna del carrello a destra.
2. Prova a cliccare su *"Prenota la consegna"*.
3. Leggi il messaggio visualizzato a schermo.
4. Aggiungi prodotti dal catalogo fino a raggiungere o superare i 15,00 €.
5. Verifica nuovamente lo stato del carrello.

#### Cosa verificare sull'interfaccia Desktop:
- [ ] Il pulsante *"Prenota la consegna"* risulta disabilitato (`disabled`, non cliccabile).
- [ ] Sopra alla riga del *Totale* compare in modo chiaro l'avviso rosso di warning:  
  **`⚠ Serve una spesa di almeno 15,00 € per procedere con l'ordine (mancano X,XX €).`**
- [ ] **Nessun elemento duplicato:** non è presente alcuna progress bar gialla né messaggi ridondanti sotto al pulsante.
- [ ] Non appena il subtotale supera i 15,00 €, il messaggio di errore scompare immediatamente e il pulsante *"Prenota la consegna"* diventa verde scuro attivo.

---

### TB-03: Lista della spesa a mano libera & Tasto "Aggiungi al carrello"

* **Obiettivo:** Testare l'efficacia del layout a due colonne della schermata Lista (`#/lista`), il riconoscimento automatico dei prodotti dallo storico e l'azione di caricamento nel carrello.
* **Precondizioni:** Utente autenticato come Giulia Rossi (`giulia.rossi@esempio.it`).

#### Script per il moderatore:
> *"Hai una lista della spesa scritta su un foglio: pane, pasta, latte e formaggio. Invece di cercare i prodotti uno alla volta nel catalogo, usa la funzione 'Crea la tua lista' per generare la spesa."*

#### Task dell'utente:
1. Clicca su **"Crea la tua lista"** nella barra di navigazione desktop.
2. Nel box di testo a destra incolla o digita una voce per riga:
   ```text
   pane
   pasta
   latte
   formaggio
   ```
3. Clicca su **"Genera lista"**.
4. Esamina a sinistra la colonna **Esito**.
5. Per la voce *"formaggio"* (non presente nello storico), clicca su *"Cerca alternativa «formaggio»"* e seleziona una delle opzioni disponibili nella modale.
6. Clicca sul pulsante verde **"Aggiungi al carrello"** posizionato sotto la lista degli esiti.

#### Cosa verificare sull'interfaccia Desktop:
- [ ] Il layout a 2 colonne desktop è chiaro: campo di inserimento sticky a destra, esiti a sinistra.
- [ ] Le righe riconosciute dallo storico riportano il tag verde chiaro *«✓ aggiunto: [Nome]»*.
- [ ] La voce senza corrispondenza riporta *«? da scegliere»* con i pulsanti per cercare alternative o rimuovere la voce.
- [ ] Il pulsante **"Aggiungi al carrello"** sotto la lista è ben visibile, proporzionato e con stile primario.
- [ ] Al click su *"Aggiungi al carrello"*, si apre il cassetto laterale del carrello confermando tutti i prodotti aggiunti.

---

### TB-04: Checkout Desktop: Scelta Fascia a 7 giorni & Timer Countdown

* **Obiettivo:** Valutare la prenotazione della consegna su desktop, la navigazione tra le date (fino a 7 giorni successivi) e la percezione del timer di prenotazione della fascia oraria.
* **Precondizioni:** Carrello con spesa >= 15,00 €, utente nella schermata Checkout (`#/cassa`).

#### Script per il moderatore:
> *"Sei nella schermata di prenotazione della consegna. Desideri ricevere la spesa a casa tra 4 giorni, scegliendo la fascia oraria più economica o sostenibile. Completa la scelta della fascia."*

#### Task dell'utente:
1. Esamina le schede dei giorni disponibili (disposte in riga orizzontale da **Oggi** fino a **7 giorni successivi**, es. da Lunedì 14 a Lunedì 21).
2. Seleziona il quarto o quinto giorno futuro.
3. Individua tra le fasce orarie quella contrassegnata come **Consegna Verde 🍃** (tariffa scontata a 1,90 €).
4. Clicca sulla fascia per bloccarla.
5. Osserva i due indicatori del timer a schermo:
   - Nel paragrafo introduttivo in alto (`19:59`, `19:58`...)
   - Nella card laterale destra *"Il tuo ordine"* accanto al riepilogo della consegna.

#### Cosa verificare sull'interfaccia Desktop:
- [ ] Tutti i 7 giorni successivi a oggi sono visibili e selezionabili con chiarezza visiva.
- [ ] I giorni o le fasce esaurite riportano la dicitura barrata *"Completo"* e risultano disabilitate.
- [ ] La fascia oraria selezionata assume il bordo verde scuro con segno di spunta `✓`.
- [ ] I due countdown (in alto e nella card destra) scorrono i secondi all'unisono in tempo reale.
- [ ] L'utente comprende che la fascia gli viene tenuta da parte per 20 minuti per consentirgli di completare il pagamento.

---

### TB-05: Gestione Prodotti Esauriti & Modale Desktop

* **Obiettivo:** Verificare come l'utente reagisce alla notifica di esaurimento scorte e alla modale di conferma prima del pagamento.
* **Precondizioni:** Nel carrello sono presenti almeno 2 prodotti; l'evento di esaurimento automatico scatta dopo 3 azioni nel carrello.

#### Script per il moderatore:
> *"Mentre stavi controllando il carrello, uno dei prodotti scelti è terminato. Clicca su 'Prenota la consegna' per procedere e decidi come gestire la situazione."*

#### Task dell'utente:
1. Clicca su *"Prenota la consegna"*.
2. All'apertura della modale centrata **"Prodotti esauriti nel carrello"**, leggi l'avviso.
3. Verifica quale prodotto è esaurito e la nota informativa (*"I prodotti esauriti non saranno consegnati e sono già stati esclusi dal totale"*).
4. Prova il pulsante **"Torna al carrello"** per visualizzare il prodotto esaurito con l'opzione *"Vedi alternative"*.
5. Riapri la modale e clicca su **"Continua comunque"** per procedere direttamente alla cassa.

#### Cosa verificare sull'interfaccia Desktop:
- [ ] Su desktop la modale si apre centrata a schermo, con overlay oscurato (`backdrop`) e focus immediato sul pulsante di chiusura o azione.
- [ ] Il testo del prodotto esaurito è impaginato correttamente: il nome, la marca e il formato (es. `(1 l)`) non presentano troncature o caratteri a capo errati.
- [ ] La scelta tra i due pulsanti (*Continua comunque* vs *Torna al carrello*) è intuitiva e non induce all'abbandono del carrello.

---

### TB-06: Pagamento con Carta Desktop & Gestione Errori

* **Obiettivo:** Verificare la compilazione dei campi carta, il feedback visivo sul circuito della carta e la gestione del recupero da rifiuto della transazione.
* **Precondizioni:** Utente allo Step 2 del Checkout (*Come vuoi pagare?*).

#### Script per il moderatore:
> *"Seleziona 'Carta di credito' e inserisci i dati della prima carta di prova presente sul foglietto per procedere con il pagamento."*

#### Task dell'utente:
1. Seleziona l'opzione radio *"Carta di credito o debito"*.
2. Inserisci il numero di carta di test rifiutata: `4000 0000 0000 0002`.
3. Inserisci scadenza (`12/28`), CVC (`123`) e nome (`Giulia Rossi`).
4. Clicca su **"Conferma e paga"**.
5. All'esito di errore, leggi la notifica di rifiuto della banca.
6. Sostituisci il numero con la carta valida: `4242 4242 4242 4242`.
7. Clicca nuovamente su **"Conferma e paga"**.

#### Cosa verificare sull'interfaccia Desktop:
- [ ] Durante la digitazione delle 16 cifre, gli spazi ogni 4 numeri vengono formattati automaticamente.
- [ ] Il circuito (Visa) viene riconosciuto in automatico a partire dalle prime cifre.
- [ ] In caso di rifiuto della banca, compare un avviso di errore chiaro e il campo numero rimane modificabile senza perdere gli altri dati.
- [ ] Al secondo invio con carta valida, l'ordine va a buon fine e reindirizza alla schermata `#/riepilogo`.

---

### TB-07: Flusso Desktop End-to-End Completo

* **Obiettivo:** Valutare fluidità, tempo di completamento e carico cognitivo dell'intero processo d'acquisto desktop.
* **Scenario completo:**
  1. Login iniziale con account Giulia Rossi.
  2. Aggiunta rapida di 4 prodotti (da Catalogo o da Lista).
  3. Verifica del superamento della soglia minima di 15,00 €.
  4. Selezione di una fascia oraria a 3 giorni con tariffa verde scontata.
  5. Pagamento con carta e atterraggio sulla ricevuta finale dell'ordine.

---

## 4. Griglia di Valutazione e Metriche per Sessione

Compila questa scheda per ogni partecipante desktop:

| Parametro misurato | Metodo di rilevazione | Valore registrato |
|---|---|---|
| **Completamento Task** | 1 = Autonomo · 0.5 = Con piccolo aiuto · 0 = Fallito | _____ / 7 |
| **Tempo sul compito TB-01 (Catalogo)** | Cronometro dall'avvio alla visualizzazione nel carrello | _____ min / sec |
| **Tempo sul compito TB-03 (Lista)** | Cronometro dalla digitazione all'aggiunta al carrello | _____ min / sec |
| **Comprensione Minimo d'ordine** | Ha capito subito perché il tasto era disabilitato? (Sì/No) | _____ |
| **Comprensione Timer 20 min** | Ha notato il timer e compreso il suo significato? (Sì/No) | _____ |
| **Errori / Clic a vuoto** | Numero di clic su elementi non interattivi o esitazioni | _____ |
| **Punteggio SUS (1–100)** | Calcolato dalle 10 domande standard a fine sessione | _____ / 100 |

### Domande qualitative finali da rivolgere al partecipante:
1. *"Quale parte dell'esperienza desktop hai trovato più comoda o veloce?"*
2. *"C'è stato un momento in cui non sapevi cosa fare o ti sei sentito bloccato?"*
3. *"Cosa ne pensi della combinazione tra lista a mano libera e carrello laterale fisso?"*
