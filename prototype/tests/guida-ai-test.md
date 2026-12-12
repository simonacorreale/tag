# Guida ai test del prototipo

Quali test puoi fare con le persone sul prototipo "Spesa a casa", con quali compiti e cosa osservare.

Se puoi farne uno solo, scegli il **test di usabilità moderato** (test 1): copre tutto il percorso e ti dice anche il perché dei problemi.

## Prima di iniziare

**Apri** `prototype/index.html` con un doppio clic. Tra una persona e l'altra **ricarica la pagina**: si azzerano carrello, accesso, account creati, indirizzi e ordine.

### Dati da dare ai partecipanti

Nell'interfaccia non c'è più nessun suggerimento di prova: questi dati li dai tu, su un foglio.

| Cosa | Dato |
|---|---|
| Account già pronto | `giulia.rossi@esempio.it` · password `spesa2026` |
| Lista della spesa | latte, pane, mele, limoni |
| Carta che funziona | 16 cifre a caso, per esempio 1234 5678 9012 3456 · scadenza futura, per esempio 12/28 · CVC 123 · intestatario Giulia Rossi |
| Carta rifiutata dalla banca | 4000 0000 0000 0002 (solo questo numero) · stessi altri dati |

> **Non far usare dati personali veri.** Niente esce dalla pagina e nessun importo viene addebitato, e il numero della carta può essere inventato: bastano 16 cifre. Chiedi di non scrivere mai quello vero e di usare i dati del foglio anche per la registrazione.

### Cosa succede da solo durante la spesa

Dopo **3 interazioni con il carrello** un prodotto si esaurisce, una volta per ordine. Contano: aggiungere, cambiare quantità, togliere, aprire il carrello. Una lista intera trasformata in carrello vale 1. Servono almeno 2 prodotti nel carrello.

- Il prodotto scelto è il primo aggiunto che ha un'alternativa. Con la lista qui sopra è il latte.
- Non succede mentre la persona scrive, accede o paga: aspetta che abbia finito.
- Per anticiparlo, ritardarlo o spegnerlo cambia `afterActions` in `prototype/data/scenario.js` (`0` lo spegne).

Non avvisare i partecipanti: la reazione spontanea è quello che vuoi vedere.

### Da sapere per non falsare i risultati

- **Ogni account ha gli stessi acquisti passati e gli stessi indirizzi**, anche uno appena creato. Dai quindi un ruolo: "Sei Giulia, fai già la spesa qui". Usa la registrazione solo quando vuoi testare la registrazione.
- Diventano prodotti da soli solo queste voci: latte, pane, mele, arance, uova, yogurt, pasta, acqua, caffè, detersivo. Le altre restano "da scegliere".
- Il catalogo ha 124 prodotti in 13 reparti, più Promozioni e Top seller. Quasi tutti esistono in tre marche, per un totale di 364 schede: se un compito chiede qualcosa che non c'è, misuri il catalogo e non l'interfaccia.
- **88 prodotti su 124 non hanno ancora la foto** e mostrano un'emoji. Le altre marche usano la stessa foto del prodotto di partenza. Nei test su estetica o fiducia tienine conto: le persone potrebbero commentare quello.
- "Condividi la tua posizione" restituisce sempre Via Chiaia, 18.

## I test che puoi fare

| # | Test | Risponde a | Persone (indicative) | Durata |
|---|---|---|---|---|
| 1 | Usabilità moderato | Dove si bloccano le persone, e perché? | 5–6 | 45 min |
| 2 | Esaurimento e sostituzione | Capiscono cosa è successo e si fidano dell'alternativa? | 5–6 | 20 min |
| 3 | Comprensione degli sfusi | Capiscono peso e prezzo stimati? | 5–8 | 10 min |
| 4 | Primo clic | Sanno da dove partire? | 15–20 | 5 min |
| 5 | Cinque secondi | Cosa capiscono della home a colpo d'occhio? | 15–20 | 5 min |
| 6 | Confronto tra percorsi | Lista o ricerca: quale è più semplice? | 10–12 | 30 min |
| 7 | Accesso, consegna e pagamento | Arrivano in fondo e sanno rimediare a un errore? | 5–6 | 20 min |
| 8 | Accessibilità | Si completa anche senza mouse o con uno screen reader? | 2–3, più un controllo tuo | 45 min |
| 9 | Non moderato a distanza | I problemi trovati si ripetono su più persone? | 15–20 | 15 min |

I test 2, 3 e 7 possono essere parti del test 1, se hai poco tempo.

### 1. Usabilità moderato

La persona svolge i compiti pensando ad alta voce; tu osservi e non aiuti.

**Scenario da leggere:** "Sei Giulia. Fai la spesa online per la tua famiglia e oggi ti servono le cose scritte su questo foglio."

1. Entra nel tuo account.
2. Metti nel carrello quello che c'è sul foglio.
3. Trova il detersivo da 1,5 litri che costa meno al litro.
4. Controlla il carrello e sistema quello che non va. *(qui di solito si è già esaurito un prodotto)*
5. Fatti portare la spesa domani e paga.

**Osserva:** compito completato da solo, con aiuto o no · primo punto di esitazione · ritorni indietro · parole che usa la persona al posto delle tue.

**Chiedi alla fine:** "Cosa ti aspettavi che succedesse?" · "Qual è stata la parte più faticosa?"

### 2. Esaurimento e sostituzione

1. Fai aggiungere due prodotti dal catalogo, Latte intero e Uova fresche, poi fai aprire il carrello: sono 3 interazioni.
2. Aspetta un paio di secondi e non dire nulla quando il prodotto si esaurisce.
3. Chiedi: "Cosa è successo?" e poi "Cosa faresti adesso?"

**Osserva:** se nota il messaggio · se capisce che il prodotto è escluso dal totale · se apre "Scegli un sostituto" · cosa guarda nel confronto (prezzo, marca, formato) · se preferisce togliere il prodotto.

**Da provare anche:** "Annulla" dopo una sostituzione, e "Vedi alternative" su un prodotto già esaurito nel catalogo.

### 3. Comprensione degli sfusi

**Compito:** "Ti servono circa 700 grammi di mele. Mettile nel carrello."

**Chiedi:** "Quanto pagherai di preciso?" La risposta corretta è che il prezzo è stimato e segue il peso reale.

**Osserva:** se ragiona in pezzi o in grammi · se legge l'etichetta "circa" · se si fida della stima · se nel reparto "Frutta e verdura" nota il filtro "Solo sfusi, a prezzo stimato" e cosa si aspetta che faccia.

### 4. Primo clic

Mostra la home, dai un compito e registra solo il primo clic.

| Compito | Primo clic atteso |
|---|---|
| "Hai già scritto la lista della spesa: da dove inizi?" | "Crea la tua lista" nel menu o "Scrivi la tua lista" nella home |
| "Vuoi ricomprare quello che prendi sempre." | "Già comprati" |
| "Vuoi cambiare l'indirizzo di consegna." | L'indirizzo nell'header |
| "Cerchi un prodotto preciso, il caffè." | "Cerca prodotto" nella home o la ricerca in alto |
| "Vuoi vedere cosa è in offerta." | "Promozioni" tra i reparti |
| "Vuoi solo frutta e verdura." | Il reparto nella home o "Catalogo" |

### 5. Cinque secondi

Mostra la home per cinque secondi, poi coprila e chiedi: "Che servizio è?", "Cosa ci puoi fare?", "Cosa ricordi?". Puoi ripeterlo sul confronto tra prodotti o sulla scelta della fascia oraria.

### 6. Confronto tra percorsi

Ogni persona riempie il carrello in due modi: dalla lista e cercando i prodotti uno a uno. Metà inizia dalla lista e metà dalla ricerca, così l'ordine non influenza il risultato. Ricarica la pagina tra i due e metti `afterActions` a `0`, perché l'esaurimento non disturbi il confronto.

**Misura:** tempo · errori · preferenza dichiarata e motivo.

Con 10–12 persone vedi una tendenza, non una prova statistica.

### 7. Accesso, consegna e pagamento

| Compito | Cosa verifica |
|---|---|
| "È la prima volta che usi il servizio: crea un account." | Registrazione, messaggi di errore |
| Dai una password sbagliata, poi quella giusta | Recupero dall'errore |
| "Fatti consegnare nel modo più economico." | Fasce verdi, prezzi per giorno |
| Dai la carta rifiutata | Se capisce che non ha pagato e cosa può fare |

### 8. Accessibilità

**Controllo tuo:** completa la spesa solo con la tastiera (Tab, Invio, Esc) · ingrandisci la pagina al 200% · usa la larghezza di un telefono · attiva VoiceOver sul Mac (Cmd + F5).

**Con le persone:** ripeti i compiti del test 1 con chi usa ogni giorno uno screen reader, l'ingrandimento o la sola tastiera.

**Osserva:** se i messaggi vengono annunciati, soprattutto quello di esaurimento · se è sempre chiaro dove si trova il cursore.

### 9. Non moderato a distanza

Serve il prototipo online e uno strumento esterno che mostri i compiti e registri lo schermo: il prototipo non raccoglie nessun dato. Usa 3–4 compiti brevi presi dal test 1 e scrivi credenziali e carta nelle istruzioni.

## Cosa misurare

| Misura | Come |
|---|---|
| Completamento | Da solo = 1 · con aiuto = 0,5 · non completato = 0 |
| Tempo | Dalla fine della lettura del compito; non confrontarlo se la persona pensa ad alta voce |
| Facilità percepita | Dopo ogni compito: "Da 1 a 7, quanto è stato facile?" |
| Giudizio complessivo | Questionario SUS, 10 domande, a fine sessione |
| Gravità dei problemi | Blocca · rallenta · infastidisce, e quante persone lo incontrano |

## Cosa il prototipo non può dirti

- **Se le persone comprerebbero davvero:** non spendono soldi propri.
- **Come vivono la consegna:** ritardi, freschezza e rapporto con il rider non ci sono.
- **Se lo storico è utile nella loro vita:** gli acquisti passati sono di Giulia, non i loro.
- **Quanto è veloce il servizio:** le attese sono finte.

## Prova generale

Prima del primo partecipante apri `tests/index.html`: tutti i controlli devono essere superati. Poi fai una sessione completa con una persona che non conosce il progetto, per verificare compiti e tempi.
