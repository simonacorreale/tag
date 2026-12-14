# Guida ai test del prototipo "Spesa a casa" (Azzicco)

Guida pratica su **quali test condurre con gli utenti**, quali compiti assegnare, cosa osservare e come verificare ciascun flusso e componente dell'interfaccia.

---

## 1. Prima di iniziare

Apri il prototipo nel browser:
- Se usi il server locale: **`http://localhost:8080/prototype/index.html`**
- Oppure fai doppio clic su **`prototype/index.html`**

> **Importante:** Tra una sessione di test e l'altra **ricarica la pagina con un hard refresh** (`Cmd + Shift + R` su Mac o `Ctrl + Shift + R` su Windows): si azzerano carrello, sessione utente, indirizzi e fasce prenotate.

### Dati pronti da fornire al partecipante (su un foglietto)

Nessun suggerimento compare a schermo: fornisci questi dati pronti per non far usare dati personali.

| Cosa | Dato da fornire |
|---|---|
| **Account di prova** | `giulia.rossi@esempio.it` · password: `spesa2026` |
| **Lista della spesa a mano libera** | `latte`, `pane`, `pasta`, `mele`, `limoni` |
| **Carta di credito valida** | `4242 4242 4242 4242` · scadenza futura (es. `12/28`) · CVC: `123` · Intestatario: `Giulia Rossi` |
| **Carta rifiutata (per test errore)** | `4000 0000 0000 0002` (stessi altri dati) |

---

## 2. Panoramica dei Test eseguibili sull'UI

| # | Test UI | Cosa verifica sull'interfaccia | Durata | Dispositivo |
|---|---|---|---|---|
| **A** | **Soglia Minimo d'ordine (15,00 €)** | Comprensione dell'avviso di spesa minima, blocco e sblocco del checkout | 10 min | Desktop / Mobile |
| **B** | **Lista della spesa & CTA "Aggiungi al carrello"** | Scrittura libera, matching automatico, risoluzione alternative e aggiunta al carrello | 15 min | Desktop / Mobile |
| **C** | **Scelta fascia fino a 7 giorni & Timer 20 min** | Scelta dei giorni a 1 settimana, countdown in tempo reale e gestione della scadenza | 15 min | Desktop / Mobile |
| **D** | **Modale prodotti esauriti & Sostituzioni** | Dialogo esauriti (bottom sheet mobile), esclusione dal totale e scelta del sostituto | 15 min | Mobile / Desktop |
| **E** | **Esperienza Mobile & Header interattivo** | Ricerca a scomparsa, carrello floating, scroll header e adattamento tile catalogo | 15 min | Mobile |
| **F** | **Percorso Completo End-to-End** | Dal primo accesso alla conferma dell'ordine con pagamento | 30 min | Desktop / Mobile |
| **G** | **Accessibilità da tastiera e Screen Reader** | Focus management, annunci live regions (aria-live) e contrasti | 20 min | Desktop (Tab/VoiceOver) |

---

## 3. Schede di dettaglio dei Test

---

### Test A — Soglia Minimo d'ordine (15,00 €)

**Obiettivo:** Verificare se l'utente comprende perché il pulsante *Prenota la consegna* è disabilitato e come raggiungere la soglia minima senza frustrazione.

#### Scenario & Compiti per l'utente:
1. Accedi al catalogo e aggiungi un solo prodotto economico (es. *Pane casereccio* da 1,90 €).
2. Apri il carrello (cassetto laterale o carrello fisso a destra nel catalogo).
3. Prova a procedere con l'ordine.
4. Completa la spesa per raggiungere o superare i 15,00 € (es. aggiungendo altri prodotti) e controlla di nuovo il carrello.

#### Cosa osservare:
- **Chiarezza dell'errore:** L'utente nota subito il banner rosso/avviso posizionato sopra al Totale:  
  *«Serve una spesa di almeno 15,00 € per procedere con l'ordine (mancano X,XX €)»*?
- **Stato del pulsante:** Nota che *Prenota la consegna* ha uno stile disabilitato prima di raggiungere la soglia?
- **Reazione:** Cerca spontaneamente altri prodotti dal catalogo o clicca su *"Crea la tua lista"* per raggiungere la cifra?
- **Sblocco immediato:** Appena il totale supera i 15,00 €, il messaggio di errore scompare e il pulsante diventa verde e cliccabile?

---

### Test B — Lista della spesa a mano libera & Tasto "Aggiungi al carrello"

**Obiettivo:** Testare l'efficacia della lista a testo libero, il riconoscimento automatico dei prodotti dallo storico e l'azione finale di aggiunta al carrello.

#### Scenario & Compiti per l'utente:
1. Clicca su **"Crea la tua lista"** nella barra di navigazione.
2. Incolla o digita 3-4 prodotti, uno per riga:
   ```text
   pane
   pasta
   latte
   formaggio
   ```
3. Clicca su **"Genera lista"**.
4. Esamina la sezione **Esito** con l'elenco dei prodotti riconosciuti.
5. Se c'è un prodotto non presente nello storico (es. *formaggio*), clicca su **"Cerca alternativa"** o **"Procedi con la rimozione"**.
6. Clicca sul nuovo pulsante verde **"Aggiungi al carrello"** posto subito sotto la lista.

#### Cosa osservare:
- L'utente capisce al primo sguardo la distinzione tra i prodotti già associati (*✓ aggiunto: Pane casereccio*) e quelli da scegliere?
- Il tasto **"Aggiungi al carrello"** sotto la lista è immediatamente visibile e invitante?
- Al clic su *Aggiungi al carrello*, il carrello si apre confermando visivamente l'inserimento di tutti i prodotti della lista?

---

### Test C — Prenotazione della fascia (7 giorni) & Countdown Timer (20 min)

**Obiettivo:** Verificare l'usabilità della scelta data/ora su una settimana completa e la comprensione del tempo di blocco della fascia oraria.

#### Scenario & Compiti per l'utente:
1. Con un carrello di almeno 15,00 €, clicca su **"Prenota la consegna"** ed entra nel Checkout.
2. Esamina i giorni disponibili per la consegna: scorri la riga orizzontale dei giorni da **Oggi** fino a **7 giorni avanti** (ad es. da Lunedì a Lunedì successivo).
3. Seleziona un giorno futuro (es. tra 3 o 4 giorni) e scegli una fascia oraria ecologica (*Consegna Verde 🍃* a 1,90 €).
4. Guarda in alto: nota il badge con il **timer in tempo reale** (`19:58`, `19:57`...)?
5. Guarda la card a destra *"Il tuo ordine"*: nota lo stesso timer sincronizzato vicino al riepilogo?

#### Cosa osservare:
- **Scorrimento giorni:** L'utente scorre agevolmente tra i 7 giorni disponibili? Su mobile lo swipe orizzontale dei giorni è naturale?
- **Fasce piene o quasi esaurite:** Riconosce i giorni o le fasce con *"Completo"* o con l'icona della clessidra (*"Ultimi posti"* vs *"Fascia Verde"* con sconto)?
- **Comprensione del timer:** Capisce che la fascia selezionata gli viene riservata per 20 minuti mentre inserisce il pagamento?

---

### Test D — Modale Prodotti Esauriti & Bottom-Sheet Mobile

**Obiettivo:** Verificare come l'utente gestisce un prodotto esaurito durante il checkout (scenario simulato dopo 3 azioni col carrello).

#### Scenario & Compiti per l'utente:
1. Aggiungi due prodotti dal catalogo (es. *Latte intero* e *Uova fresche*).
2. Effettua 3 modifiche nel carrello per far scattare lo scenario di esaurimento (il latte risulterà esaurito).
3. Clicca su **"Prenota la consegna"**.
4. Si aprirà la modale **"Prodotti esauriti nel carrello"**.
5. Leggi l'avviso e prova le due opzioni:
   - Prima prova: clicca su **"Torna al carrello"** per visualizzare e cercare un sostituto disponibile.
   - Seconda prova: clicca su **"Continua comunque"** per escludere il prodotto e andare al pagamento.

#### Cosa osservare:
- **Mobile vs Desktop:** Su schermo stretto/smartphone, la modale compare come un native **bottom sheet** ancorato al fondo con bordi arrotondati, comodo da usare con il pollice?
- **Chiarezza dei testi:** È chiaro che il prodotto esaurito non verrà consegnato ed è già stato sottratto dal totale?
- **Formattazione etichette:** Il nome del prodotto esaurito e la sua quantità/formato (es. `(1 l)`) sono disposti in modo pulito senza stringhe spezzate o sovrapposizioni?

---

### Test E — Esperienza Mobile & Header Interattivo

**Obiettivo:** Testare l'ergonomia mobile, l'interazione con la barra di ricerca, il carrello flottante e la responsività delle card prodotto.

#### Come impostare il test:
- Apri i Developer Tools del browser (`F12` o `Cmd + Option + I`), attiva la modalità dispositivo mobile (es. iPhone 14 o Pixel 7 con larghezza 390px).

#### Scenario & Compiti per l'utente:
1. **Navigazione & Header:**
   - Guarda l'header in alto su mobile: nota l'icona della lente di ingrandimento vicino all'indirizzo.
   - Tocca la lente: compare il campo di ricerca espanso con autofocus e tasto "Indietro" per richiuderlo.
   - Scorri verso il basso nel catalogo: i pulsanti *"Crea la tua lista"* e *"Catalogo"* si nascondono per dare spazio ai prodotti; riscorri verso l'alto o fermati e ricompaiono.
2. **Carrello Mobile Floating:**
   - Nota il pulsante flottante circolare del carrello in basso a destra con il badge del conteggio articoli.
   - Aprilo con un tap con il pollice: il cassetto si apre fluidamente a tutta altezza.
3. **Card Prodotto (Tile):**
   - Osserva le tessere dei prodotti affiancate a due colonne: i testi (marca, prezzo, formato, disponibilità e pulsante *Aggiungi*) sono proporzionati e non collassano né si tagliano?

---

### Test F — Percorso Completo End-to-End (Acquisto reale)

**Obiettivo:** Verificare l'intero funnel di acquisto senza intoppi né disorientamento.

#### Percorso suggerito:
1. **Home:** L'utente esplora le categorie o usa la ricerca.
2. **Catalogo:** Aggiunge almeno 3-4 prodotti assortiti (incluso un prodotto sfuso a peso stimato come le *Mele Golden*).
3. **Carrello:** Verifica il superamento del minimo d'ordine di 15,00 €.
4. **Login / Checkout:**
   - Se non autenticato, inserisce le credenziali `giulia.rossi@esempio.it` / `spesa2026`.
   - Sceglie l'indirizzo di consegna.
   - Sceglie la data (tra i 7 giorni) e la fascia oraria preferita.
5. **Pagamento:**
   - Prima prova: inserisce la carta rifiutata (`4000 0000 0000 0002`) e verifica la reazione dell'UI (messaggio chiaro della banca, possibilità di reinserire).
   - Seconda prova: inserisce la carta corretta (`4242 4242 4242 4242`) e completa l'ordine.
6. **Riepilogo:** Raggiunge la pagina finale `#/riepilogo` con riepilogo orario, mappa/indirizzo, totale e pulsante per iniziare una nuova spesa.

---

## 4. Questionario SUS post-test (System Usability Scale)

Al termine di una sessione di test, chiedi all'utente di esprimere un voto da 1 (*Fortemente in disaccordo*) a 5 (*Fortemente d'accordo*) su queste 10 affermazioni:

1. Penso che mi piacerebbe usare questo servizio regolarmente.
2. Ho trovato il prototipo inutilmente complesso.
3. Ho trovato il prototipo facile da usare.
4. Penso che avrei bisogno dell'aiuto di un tecnico per poter usare questo servizio.
5. Ho trovato le varie funzionalità ben integrate tra loro.
6. Ho trovato che ci fosse troppa incoerenza in questo prototipo.
7. Immagino che la maggior parte delle persone imparerebbe a usare questo servizio molto rapidamente.
8. Ho trovato il prototipo molto farraginoso / difficile da usare.
9. Mi sono sentito molto sicuro nell'usare il prototipo.
10. Ho dovuto imparare molte cose prima di poter utilizzare questo prototipo.

---

## 5. Checklist rapida di collaudo tecnico (Prima del test)

- [ ] Apri [tests/index.html](file:///Users/SIMONA.CORREALE/Desktop/video%20di%20natale/tag%20final%20project/tag/prototype/tests/index.html) nel browser per confermare che tutti gli unit test automatici siano verdi (`✓`).
- [ ] Ricarica la home con `Cmd + Shift + R`.
- [ ] Verifica che su schermo piccolo (mobile 375px) la vista sia nitida e senza scroll orizzontale anomalo.
- [ ] Controlla che il timer della fascia oraria scali i secondi in modo fluido.
- [ ] Verifica che il tasto "Aggiungi al carrello" nella schermata lista inserisca correttamente i prodotti selezionati.
