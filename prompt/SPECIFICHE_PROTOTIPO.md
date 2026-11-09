# Specifiche del prototipo — Costruire il carrello della spesa online

**Data:** 2026-11-02
**Fonti:** `../tag/research/brief.md` · `../tag/research/notes/all-results/2026-10-25-user-stories-from-features.md` · `../tag/research/notes/all-results/hmw.md` · `../tag/research/notes/all-results/valutazione-concetti.md` · `../tag/research/notes/2026-10-10-interview-note-federica-franco-p1.md` · `../tag/research/notes/2026-10-25-interview-note-luca-volpi-p2.md`

Le specifiche sono agnostiche rispetto alla tecnologia. Struttura (§5), presentazione (§6) e comportamento (§7) si realizzano separatamente.

```
User story (US) → Requisito (RQ) → Struttura (STR) → Presentazione (PRE) → Comportamento (COM) → Verifica (CA)
```

## 1. Persone

| ID | Persona | Fonte |
|----|---------|-------|
| P1 | Turnista senza auto, 30 anni: fa la spesa per sé e il partner con grandi ordini di scorta di prodotti pesanti; lavora con il turno di mattina. | `../tag/research/notes/2026-10-10-interview-note-federica-franco-p1.md` |
| P2 | Padre di due figli con giorni di smart working che cambiano ogni settimana: fa la spesa per quattro, ordina tutta la spesa circa una volta al mese. | `../tag/research/notes/2026-10-25-interview-note-luca-volpi-p2.md` |

## 2. Storie scelte

**Cluster**

| K | Cluster | Momento | HMW | Storie |
|---|---------|---------|-----|--------|
| K-01 | Trovare il prodotto giusto | B | HMW1, HMW2, HMW3 | US-01, US-02, US-03, US-04 |
| K-02 | Capire cosa si sta ordinando | B | HMW4 | US-05, US-06 |
| K-03 | Tenere sotto controllo costo e contenuto del carrello | B | HMW5 | US-07, US-08 |
| K-04 | Prodotti mancanti: disponibilità, sostituzioni, addebito | B/S/R | HMW3 | US-10, US-14, US-15 |
| K-05 | Pagare | S | — | US-09 |
| K-06 | Fascia e luogo di consegna | S/R | HMW6 | US-11, US-12, US-13 |

Momenti del brief: **B** = costruire il carrello · **S** = gestire le sostituzioni, pagamento e conferma · **R** = ricevere la spesa.

Il brief chiede di scegliere **un solo momento**. I quattro concetti [strong] su tutti e tre gli assi (8 La mia dispensa, 9 La lista che si traduce, 14 In pezzi non in grammi, 15 Il peso tradotto) cadono tutti in **B**: il prototipo copre quindi il momento B. Secondo la valutazione, una volta scelto il momento i concetti fuori da quel momento diventano [out].

| US | Cluster | Persona | Momento | Voglio… | …così che | Forza | Scelta | Motivo |
|----|---------|---------|---------|---------|-----------|-------|--------|--------|
| US-01 | K-01 | P2 | B | vedere il prodotto cercato prima dei prodotti che contengono solo la parola | trovo il prodotto senza raffinare la ricerca | strong | sì | Criterio 1: legata ai concetti 8 e 9, [strong] su tutti gli assi. |
| US-02 | K-01 | P2 | B | restringere i risultati ai pochi adatti a ciò che mi serve | scelgo senza scorrere pagine | strong | sì | Criteri 2 e 3: storia [strong]; concetti 2 e 10 [strong] su valuable e feasible, [weak] solo su relevant; sta nella stessa schermata di ricerca di US-01. |
| US-03 | K-01 | P2 | B | sapere se il prodotto non è venduto o se la parola non corrisponde | capisco se ho sbagliato io o se il prodotto non c'è | weak | no | Criterio 2: storia [weak]; concetto 12 [weak] su relevant (ricerca generica). |
| US-04 | K-01 | P1 | B | essere avvisata quando un prodotto nuovo arriva online | lo prendo mentre lo voglio ancora | weak | no | Criteri 1 e 2: storia [weak], nessun concetto valutato. |
| US-05 | K-02 | P1 | B | indicare la quantità di frutta e verdura sfusa in termini che capisco | capisco cosa sto ordinando | strong | sì | Criterio 1: legata ai concetti 14 e 15, [strong] su tutti gli assi. Il concetto 5 è [out] e non si usa. |
| US-06 | K-02 | P1 | B | riconoscere ogni prodotto a colpo d'occhio nel catalogo | fare la spesa dall'app non è più scomodo | strong | sì | Criteri 2 e 3: storia [strong]; il catalogo serve comunque al flusso. Nessun concetto valutato. |
| US-07 | K-03 | P1 | B | vedere quali offerte valgono per il mio carrello, comprese quelle che tolgono il costo di consegna | ottengo la consegna gratuita sull'ordine grande | weak | no | Criteri 1 e 2: storia [weak]; concetti 16 e 17 [weak] su relevant (le offerte non sono un tema del brief). |
| US-08 | K-03 | P2 | B | controllare tutto il carrello velocemente prima di confermare | tolgo ciò che ho aggiunto per entusiasmo, senza perdere tempo | weak | sì | Criterio 3: storia [weak] ma serve a chiudere il flusso (controllo il carrello → confermo). |
| US-09 | K-05 | P1 | S | pagare con i buoni pasto | li uso senza passare a un altro servizio | weak | no | Criterio 1: fuori dal momento B. |
| US-10 | K-04 | P1 | S | segnare i prodotti da non sostituire mai, accettando le sostituzioni per il resto | i prodotti costosi o a cui tengo vengono esclusi, non sostituiti | strong | no | Criterio 1: fuori dal momento B. |
| US-11 | K-06 | P1 | S | tenere una fascia di consegna senza aver ancora completato il carrello | ottengo la fascia che voglio | weak | no | Criterio 1: fuori dal momento B. |
| US-12 | K-06 | P2 | R | ricevere l'ordine, refrigerato, quando non c'è nessuno in casa | non devo essere sicuro di restare a casa ad aspettare | strong | no | Criterio 1: fuori dal momento B; inoltre il concetto 7 è [weak] su feasible (hardware). |
| US-13 | K-06 | P2 | R | spostare la fascia di consegna dopo aver ordinato | la consegna arriva quando sono davvero a casa | weak | no | Criterio 1: fuori dal momento B. |
| US-14 | K-04 | P1 | B | non poter ordinare un prodotto già esaurito nel negozio che prepara l'ordine | non devo accettare il prodotto base come sostituto | strong | sì | Criteri 2 e 4: storia [strong]; concetto 3 [strong] su valuable e relevant (B), [weak] su feasible → **simulazione dichiarata**. |
| US-15 | K-04 | P1 | R | pagare solo ciò che viene consegnato | non devo aspettare il rimborso dopo aver pagato | strong | no | Criterio 1: fuori dal momento B. |

**Limiti e contraddizioni**
- US-14: P1 dice che l'ordine viene preparato nel negozio più vicino (Q21); la desk research dice che Esselunga gestisce i freschi da un magazzino centrale. Il prototipo parla di "punto di preparazione" senza decidere quale dei due sia.
## 3. Requisiti funzionali

| RQ | Da US | Concetto collegato | Requisito | Criteri di accettazione |
|----|-------|--------------------|-----------|-------------------------|
| RQ-01 | US-01 | 8 La mia dispensa · 9 La lista che si traduce | La ricerca mostra i risultati in tre gruppi, in quest'ordine: **Già comprati** (prodotti dello storico della famiglia), **Il prodotto** (prodotti del tipo cercato), **Contiene la parola** (gli altri). La spesa può anche partire da una **lista**: ogni voce diventa il prodotto comprato l'ultima volta. | CA1: cercando "arancia", le arance già comprate compaiono per prime, poi le altre arance, poi succo e cioccolato all'arancia. CA2: ogni gruppo ha il suo titolo; un gruppo vuoto non compare. CA3: inserendo una lista di voci, le voci presenti nello storico finiscono nel carrello con il prodotto comprato l'ultima volta. CA4: le voci senza storico restano "da scegliere" e portano alla ricerca di quella voce. |
| RQ-02 | US-02 | 10 Scegli per criterio · 2 Filtri sulla ricerca | La persona indica cosa conta (marca, formato, prezzo al kg/l) e i risultati si riducono a quelli che lo rispettano; si possono ordinare per prezzo al kg/l. | CA1: ogni criterio attivo riduce la lista e compare come etichetta rimovibile. CA2: il numero dei risultati si aggiorna subito. CA3: togliendo un criterio i risultati tornano come prima. |
| RQ-05 | US-05 | 14 In pezzi, non in grammi · 15 Il peso tradotto | La frutta e verdura sfusa si ordina **a pezzi**; accanto alla quantità compaiono il peso stimato, il prezzo stimato e una frase leggibile ("circa 3 mele, 540 g"). | CA1: cambiando i pezzi, la stima di peso e prezzo si aggiorna subito. CA2: nel carrello la riga mostra pezzi, peso stimato e la nota "il prezzo finale segue il peso reale". |
| RQ-06 | US-06 | — | Ogni prodotto si presenta con una scheda sempre uguale: immagine grande, nome, marca, formato, prezzo, prezzo al kg/l. | CA1: tutte le schede hanno gli stessi elementi nello stesso ordine. CA2: la scheda resta leggibile su uno schermo di telefono. |
| RQ-08 | US-08 | — | Prima della conferma c'è una **revisione rapida** del carrello: una riga per prodotto, raggruppata per reparto, con quantità e rimozione a un solo gesto e il totale sempre visibile. | CA1: rimuovere un prodotto non chiede conferma e si può annullare dal messaggio che compare. CA2: il totale si aggiorna subito a ogni modifica. CA3: da qui si conferma l'ordine e compare un riepilogo. |
| RQ-14 | US-14 | 3 Tag sui prodotti esauriti | I prodotti esauriti nel punto di preparazione hanno l'etichetta **Esaurito** e non si possono aggiungere al carrello. **Simulazione dichiarata:** la disponibilità viene dai dati di prova, non da uno stock reale. | CA1: l'azione Aggiungi è disattivata e il motivo è scritto. CA2: se un prodotto già nel carrello si esaurisce (comando di prova), la revisione rapida lo segnala e lo esclude dal totale. |

## 4. Requisiti non funzionali

| RNF | Requisito | Criterio di accettazione |
|-----|-----------|--------------------------|
| RNF-01 | Agnostico alla tecnologia: le specifiche non nominano linguaggi, framework, librerie, piattaforme, formati di file né API. | Una lettura delle specifiche non trova nomi di tecnologie. |
| RNF-02 | Il prototipo è navigabile e funzionante, con elementi interattivi. | Ogni schermata si raggiunge dalla navigazione; ogni interazione del §7 dà un risultato visibile. |
| RNF-03 | Tre parti separate: struttura, presentazione, comportamento, realizzate separatamente. | Ogni parte del prototipo corrisponde a una sola sezione (§5, §6, §7) e riporta i codici degli elementi che realizza. |
| RNF-04 | Il prototipo funziona da solo, con dati di prova. | Funziona senza connessione e senza servizi esterni. |
| RNF-05 | Accessibilità di base. | Tutto il flusso si completa senza mouse; l'elemento attivo è sempre visibile; ogni campo ha un'etichetta; i messaggi che cambiano vengono annunciati alle tecnologie assistive; gli stati non si distinguono solo dal colore. |
| RNF-06 | Adattabile a schermi piccoli e grandi. | Da telefono a desktop nessun contenuto o funzione si perde e non serve scorrere in orizzontale. |

## 5. Struttura

| ID | Schermata / componente | Contenuto | Soddisfa |
|----|------------------------|-----------|----------|
| STR-01 | Navigazione principale | Voci Lista, Catalogo, Carrello; numero di prodotti nel carrello | RNF-02 |
| STR-02 | Schermata Lista | Campo con etichetta per scrivere le voci, una per riga; azione "Trasforma in carrello"; esito per voce: "aggiunto: <prodotto>" oppure "da scegliere" con collegamento alla ricerca | RQ-01 |
| STR-03 | Schermata Catalogo | Campo di ricerca con etichetta; risultati nei gruppi Già comprati / Il prodotto / Contiene la parola, ognuno con titolo | RQ-01 |
| STR-04 | Pannello criteri (dentro STR-03) | Scelta di marca, formato e ordinamento per prezzo al kg/l; criteri attivi come etichette rimovibili; numero dei risultati | RQ-02 |
| STR-05 | Scheda prodotto | Immagine, nome, marca, formato, prezzo, prezzo al kg/l; etichette di stato (Già comprato, Esaurito); azione Aggiungi con eventuale motivo se disattivata | RQ-01, RQ-06, RQ-14 |
| STR-06 | Selettore quantità sfusi (dentro STR-05 e STR-07) | Azioni − e + in pezzi; stima di peso e prezzo; frase "circa N <prodotto>, X g" | RQ-05 |
| STR-07 | Schermata Carrello — revisione rapida | Righe raggruppate per reparto: nome, quantità, prezzo, rimuovi; avviso sui prodotti esauriti; totale sempre visibile; azione Conferma | RQ-05, RQ-08, RQ-14 |
| STR-08 | Schermata Riepilogo | Prodotti confermati, totale, nota sui prezzi stimati dei prodotti sfusi; azione "Nuova spesa" | RQ-08 |
| STR-09 | Area messaggi | Messaggi temporanei (prodotto rimosso con azione Annulla, conferme), annunciati alle tecnologie assistive | RQ-08, RNF-05 |
| STR-10 | Comando di prova | Azione "Simula esaurimento" che esaurisce un prodotto del carrello; segnata come strumento di prova | RQ-14 |

**Navigazione**
```
Lista → (voce da scegliere) → Catalogo → Carrello → Riepilogo → Lista
Lista ↔ Catalogo ↔ Carrello   (sempre raggiungibili da STR-01)
```

## 6. Presentazione

| ID | Regola | Applica a | Soddisfa |
|----|--------|-----------|----------|
| PRE-01 | Un solo sistema visivo per tutto il prototipo: stessi colori, caratteri e spaziature. | Tutte le STR | RQ-06 |
| PRE-02 | La voce di navigazione corrente è evidenziata; il numero di prodotti nel carrello è sempre visibile. | STR-01 | RNF-02 |
| PRE-03 | I gruppi di risultati sono separati da un titolo e da uno spazio chiaro, sempre nello stesso ordine. | STR-03 | RQ-01 |
| PRE-04 | Scheda prodotto con struttura identica per tutti; l'immagine domina; gerarchia: nome, poi prezzo, poi dettagli. | STR-05 | RQ-06 |
| PRE-05 | Etichette di stato distinguibili per testo e simbolo, non solo per colore. | STR-05, STR-07 | RQ-01, RQ-14, RNF-05 |
| PRE-06 | Azione disattivata riconoscibile, con il motivo scritto accanto. | STR-05 | RQ-14 |
| PRE-07 | Criteri attivi mostrati come etichette con il segno per toglierli; numero dei risultati in evidenza. | STR-04 | RQ-02 |
| PRE-08 | La stima di peso e prezzo sta sulla stessa riga del selettore, con la parola "circa". | STR-06 | RQ-05 |
| PRE-09 | Revisione compatta: una riga per prodotto, reparti come intestazioni, totale fisso e sempre visibile. | STR-07 | RQ-08 |
| PRE-10 | Stati interattivi visibili: elemento attivo (focus), passaggio sopra, premuto, disattivato. | Tutti gli elementi interattivi | RNF-02, RNF-05 |
| PRE-11 | Su schermi piccoli: una colonna, schede impilate, pannello criteri apribile, totale fisso in basso. | STR-03, STR-04, STR-07 | RNF-06 |
| PRE-12 | Il comando di prova è graficamente separato dal resto e indicato come "prova". | STR-10 | RQ-14 |

## 7. Comportamento

| ID | Comportamento | Quando succede | Risultato | Agisce su | Soddisfa |
|----|---------------|----------------|-----------|-----------|----------|
| COM-01 | Navigare | La persona sceglie una voce di navigazione o un collegamento | Compare la schermata scelta; la voce corrente si aggiorna | STR-01, PRE-02 | RNF-02 |
| COM-02 | Trasformare la lista | La persona sceglie "Trasforma in carrello" | Ogni voce viene confrontata con lo storico: se c'è, il prodotto comprato l'ultima volta va nel carrello; se no, la voce resta "da scegliere" | STR-02, STR-09 | RQ-01 |
| COM-03 | Cercare | La persona scrive un termine e avvia la ricerca, o arriva da una voce "da scegliere" | I risultati vengono divisi nei tre gruppi, in ordine | STR-03, PRE-03 | RQ-01 |
| COM-04 | Applicare un criterio | La persona sceglie marca, formato o ordinamento | I risultati si riducono o si riordinano; il numero si aggiorna; compare l'etichetta del criterio | STR-04, PRE-07 | RQ-02 |
| COM-05 | Togliere un criterio | La persona toglie un'etichetta | I risultati tornano come senza quel criterio | STR-04, PRE-07 | RQ-02 |
| COM-06 | Aggiungere al carrello | La persona sceglie Aggiungi | Il prodotto va nel carrello e il numero in navigazione cresce; se il prodotto è esaurito l'azione non fa nulla | STR-01, STR-05, PRE-06 | RQ-08, RQ-14 |
| COM-07 | Stimare la quantità sfusa | La persona cambia i pezzi di un prodotto sfuso | Peso stimato = pezzi × peso medio; prezzo stimato = peso × prezzo al kg; si aggiorna la frase "circa N …" | STR-06, PRE-08 | RQ-05 |
| COM-08 | Modificare il carrello | La persona cambia una quantità o rimuove una riga | La riga cambia o sparisce; compare un messaggio con Annulla che ripristina la riga | STR-07, STR-09, PRE-09 | RQ-08 |
| COM-09 | Calcolare il totale | A ogni modifica del carrello | Totale = somma delle righe disponibili; i prodotti sfusi entrano con il prezzo stimato, quelli esauriti sono esclusi | STR-07, PRE-09 | RQ-05, RQ-08, RQ-14 |
| COM-10 | Simulare un esaurimento | La persona usa "Simula esaurimento" | Un prodotto del carrello diventa Esaurito: la riga viene segnalata ed esclusa dal totale | STR-07, STR-10, PRE-05, PRE-12 | RQ-14 |
| COM-11 | Confermare | La persona sceglie Conferma con almeno un prodotto disponibile | Compare il riepilogo; "Nuova spesa" svuota il carrello e torna alla Lista | STR-07, STR-08 | RQ-08 |
| COM-12 | Annunciare i messaggi | Ogni volta che compare un messaggio o cambia un risultato | Il messaggio viene annunciato alle tecnologie assistive senza spostare il punto in cui si trova la persona | STR-09 | RNF-05 |

**Dati di prova** — non vengono dalla ricerca.

| Dato | Valori di prova |
|------|-----------------|
| Catalogo | ~30 prodotti in 5 reparti (frutta e verdura, latticini, dispensa, bevande, casa). Per ognuno: nome, tipo, reparto, marca, formato, prezzo, prezzo al kg/l, sfuso sì/no, peso medio di un pezzo (solo sfusi), esaurito sì/no. Devono esserci: arance sfuse e confezionate, succo d'arancia, cioccolato all'arancia, mele sfuse, almeno 6 detersivi di marche e formati diversi, almeno 1 prodotto esaurito. |
| Storico della famiglia | ~10 prodotti comprati in passato, con la voce di lista a cui corrispondono (es. "latte" → Latte intero 1 l, marca A). Tra questi: un tipo di arance. |
| Lista di esempio | "latte", "pane", "mele", "limoni" (una voce senza storico). |
| Punto di preparazione | Un solo punto, senza nome di negozio o magazzino reale. |

**Esempi di verifica della logica**

| COM | Ingresso | Uscita attesa |
|-----|----------|---------------|
| COM-02 | Lista "latte, pane, limoni"; storico con latte e pane | Latte e pane nel carrello con il prodotto dello storico; "limoni" da scegliere |
| COM-03 | Termine "arancia"; storico con Arance Tarocco | Già comprati: Arance Tarocco · Il prodotto: le altre arance · Contiene la parola: succo d'arancia, cioccolato all'arancia |
| COM-04 | Termine "detersivo" (6 risultati) + formato "1,5 l" + ordinamento per prezzo al litro | Solo i detersivi da 1,5 l, dal prezzo al litro più basso al più alto; numero aggiornato |
| COM-07 | Mele, 3 pezzi, peso medio 180 g, 2,50 €/kg | "circa 3 mele, 540 g" · ≈ 1,35 € |
| COM-09 | Carrello: latte 1,20 € × 2, mele ≈ 1,35 €, prodotto esaurito 3,00 € | Totale 3,75 €, con nota "prezzo stimato" sulle mele |

**Simulazioni dichiarate**
- Disponibilità dei prodotti (RQ-14): nel servizio reale richiede lo stock del punto di preparazione in tempo reale; qui viene dai dati di prova e dal comando "Simula esaurimento".
- Storico della famiglia (RQ-01): nel servizio reale viene dagli ordini passati; qui è un elenco di prova.
- Pesi medi dei prodotti sfusi (RQ-05): valori di prova, non misurati.

## 8. Matrice di tracciabilità

| US | RQ | STR | PRE | COM | Verifica |
|----|----|-----|-----|-----|----------|
| US-01 | RQ-01 | STR-02, STR-03, STR-05 | PRE-03, PRE-05 | COM-02, COM-03 | RQ-01 CA1–CA4 |
| US-02 | RQ-02 | STR-04 | PRE-07, PRE-11 | COM-04, COM-05 | RQ-02 CA1–CA3 |
| US-05 | RQ-05 | STR-06, STR-07 | PRE-08 | COM-07, COM-09 | RQ-05 CA1–CA2 |
| US-06 | RQ-06 | STR-05 | PRE-01, PRE-04 | — (solo presentazione: la scheda non ha un comportamento suo) | RQ-06 CA1–CA2 |
| US-08 | RQ-08 | STR-07, STR-08, STR-09 | PRE-09 | COM-06, COM-08, COM-09, COM-11 | RQ-08 CA1–CA3 |
| US-14 | RQ-14 | STR-05, STR-07, STR-10 | PRE-05, PRE-06, PRE-12 | COM-06, COM-09, COM-10 | RQ-14 CA1–CA2 |
| — | RNF-01…RNF-06 | STR-01, STR-09 | PRE-02, PRE-10, PRE-11 | COM-01, COM-12 | §4 |

**Conteggio:** 15 storie candidate · 6 scelte · 9 escluse · 6 cluster.

**Manutenzione:** se si aggiunge, toglie o rinomina un elemento, aggiornare la tabella della sua parte e la matrice.
