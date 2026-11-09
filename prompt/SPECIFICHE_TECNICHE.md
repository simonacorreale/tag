# Istruzioni — Generare le specifiche del prototipo

Questo file contiene istruzioni per il modello che lo legge. Il compito è produrre le **specifiche** di un prototipo interattivo, partendo dalle user story della ricerca.

Le specifiche devono essere **agnostiche rispetto a tutte le tecnologie**: descrivono cosa fa il prototipo e come è organizzato, non con quale linguaggio, framework, libreria o piattaforma viene realizzato. Chi le userà sceglierà la tecnologia dopo.

I percorsi sono relativi alla cartella che contiene questo file.

---

## 1. Compito

1. Leggi le fonti (§2).
2. Raggruppa le user story in cluster, se necessario, e scegli quelle da realizzare (§3).
3. Scrivi il file `prompt/SPECIFICHE_PROTOTIPO.md` seguendo la struttura del §6, rispettando i vincoli (§4) e la catena di tracciabilità (§5).
4. Controlla il risultato con la lista del §7.

Non scrivere codice. Le specifiche descrivono il prototipo; la realizzazione viene dopo.

---

## 2. Fonti

Leggile tutte prima di scrivere. Non inventare bisogni, persone o citazioni che non ci sono.

| Fonte | Percorso | Cosa ricavare |
|-------|----------|---------------|
| Brief | `tag/research/brief.md` | Obiettivo del progetto e i tre momenti: costruire il carrello, gestire le sostituzioni, ricevere la spesa |
| User story | `tag/research/notes/all-results/2026-10-25-user-stories-from-features.md` | Le storie candidate, le persone (P1, P2), la forza [strong]/[weak], i limiti e le contraddizioni |
| Domande e concetti | `tag/research/notes/all-results/hmw.md` | Le domande HMW e i concetti, utili per raggruppare le storie |
| Valutazione dei concetti | `tag/research/notes/all-results/valutazione-concetti.md` | Il giudizio di ogni concetto sui tre assi (valuable, feasible, relevant) e a quali storie rimanda |
| Note delle interviste | `tag/research/notes/2026-10-10-interview-note-federica-franco-p1.md`, `tag/research/notes/2026-10-25-interview-note-luca-volpi-p2.md` | Il contesto delle persone, se una storia non è chiara |

Le fonti sono in inglese e in italiano; scrivi le specifiche in **italiano**.

---

## 3. Raggruppare e scegliere le user story

### Cluster

Se le storie sono molte o si sovrappongono, raggruppale in **cluster** (`K-xx`): storie che rispondono allo stesso bisogno nello stesso momento del brief. Per formarli usa, in quest'ordine: il momento del brief, la domanda HMW collegata (`tag/research/notes/all-results/hmw.md`), il tema della storia. Ogni storia sta in un solo cluster. Se le storie sono poche e distinte, non raggrupparle e scrivilo.

### Scelta

Sei tu a scegliere quali storie realizzare. Le storie candidate sono tutte quelle del file delle user story. Le feature che quel file indica come prive di valore tracciato non sono candidate.

Criteri, in ordine di importanza:

1. **Valutazione dei concetti**: preferisci le storie legate a concetti [strong] su tutti e tre gli assi. Escludi le storie legate solo a concetti [out].
2. **Forza della storia**: a parità di valutazione, scegli [strong] invece di [weak].
3. **Coerenza del flusso**: le storie scelte devono formare un prototipo navigabile, con un percorso completo dall'inizio alla fine (es. cerco → aggiungo → controllo il carrello → confermo).
4. **Fattibilità**: una storia che richiede hardware, dati reali o un cambio dell'organizzazione si può scegliere solo come **simulazione dichiarata** nelle specifiche.

Per ogni storia candidata scrivi nella tabella "Storie scelte" se l'hai scelta e il motivo in una riga, citando il criterio usato.

Riporta senza modificarli i limiti e le contraddizioni che la fonte indica per le storie scelte.

---

## 4. Vincoli del prototipo

Includili nelle specifiche come requisiti non funzionali `RNF-xx`, ognuno con un criterio di accettazione.

| ID | Vincolo |
|----|---------|
| RNF-01 | **Agnostico alla tecnologia**: le specifiche non nominano linguaggi, framework, librerie, piattaforme, formati di file né API. Descrivono schermate, componenti, stati, dati e comportamenti. |
| RNF-02 | Il prototipo è **navigabile e funzionante**, con elementi interattivi: ogni schermata si raggiunge dalla navigazione e ogni interazione descritta dà un risultato visibile. |
| RNF-03 | Il prototipo è organizzato in **tre parti separate**: **struttura** (schermate, componenti e contenuti), **presentazione** (aspetto grafico e stati visivi), **comportamento** (logica e risposta alle azioni). Ogni parte si realizza separatamente, a partire dalla propria sezione delle specifiche. |
| RNF-04 | Il prototipo funziona da solo, senza servizi esterni: usa **dati di prova** descritti nelle specifiche. |
| RNF-05 | Accessibilità di base: tutto si usa senza mouse, l'elemento attivo è sempre visibile, ogni campo ha un'etichetta, i messaggi che cambiano vengono comunicati anche alle tecnologie assistive. |
| RNF-06 | Adattabile: si usa su schermi piccoli (telefono) e grandi (desktop) senza perdere contenuti o funzioni. |

I dati di prova (prodotti, prezzi, fasce, soglie…) non vengono dalla ricerca: dichiaralo nelle specifiche.

---

## 5. Catena di tracciabilità

Ogni elemento delle specifiche ha un codice e rimanda all'anello precedente:

```
User story (US) → Requisito (RQ) → Struttura (STR) → Presentazione (PRE) → Comportamento (COM) → Verifica (CA)
```

| Codice | Cos'è | Regola |
|--------|-------|--------|
| `US-xx` | User story | Usa il numero della storia nel file delle user story (storia 5 → `US-05`), anche se non scegli tutte le storie. |
| `RQ-xx` | Requisito funzionale | Stesso numero della storia da cui deriva (`US-05` → `RQ-05`). |
| `CA` | Criterio di accettazione | Numerato dentro il requisito (`RQ-05 CA1`). Deve essere verificabile a mano usando il prototipo. |
| `RNF-xx` | Requisito non funzionale | Quelli del §4. |
| `STR-xx` | Elemento di struttura: schermata, componente, contenuto | Numerazione progressiva. |
| `PRE-xx` | Regola di presentazione: aspetto, stato visivo | Numerazione progressiva. |
| `COM-xx` | Comportamento: azione, logica, risposta | Numerazione progressiva. |

Regole:
- Ogni storia scelta ha un requisito; ogni requisito ha almeno un elemento STR, uno PRE e uno COM, oppure una motivazione scritta se uno dei tre non serve.
- Ogni elemento STR, PRE e COM indica i requisiti che soddisfa. Un elemento senza requisito non va inserito.
- Nelle specifiche stabilisci che, nella realizzazione, ogni parte riporta il codice dell'elemento che implementa, così la catena resta leggibile anche nel prototipo finito.

---

## 6. Struttura del file da produrre

Scrivi `SPECIFICHE_PROTOTIPO.md` nella cartella `prompt/` (creala se non esiste). Nel file, scrivi i percorsi delle fonti relativi a quella cartella (es. `../tag/research/brief.md`).

**Il file deve avere la struttura del template qui sotto.** Copia il template e riempilo:
- mantieni titoli, numerazione e ordine delle sezioni;
- mantieni le colonne delle tabelle, nello stesso ordine;
- sostituisci ogni `<segnaposto>` con il contenuto; ripeti le righe d'esempio per quante ne servono;
- togli le righe `> Istruzione:` dopo averle seguite;
- non aggiungere né togliere sezioni. Se una sezione non ha contenuto, lasciala con la frase "Nessun elemento" e il motivo.

````markdown
# Specifiche del prototipo — <titolo del progetto>

**Data:** <AAAA-MM-GG>
**Fonti:** <percorso di ogni fonte usata>

Le specifiche sono agnostiche rispetto alla tecnologia. Struttura (§5), presentazione (§6) e comportamento (§7) si realizzano separatamente.

```
User story (US) → Requisito (RQ) → Struttura (STR) → Presentazione (PRE) → Comportamento (COM) → Verifica (CA)
```

## 1. Persone

| ID | Persona | Fonte |
|----|---------|-------|
| P<n> | <chi è, in una riga> | <percorso della nota> |

## 2. Storie scelte

**Cluster**

| K | Cluster | Momento | HMW | Storie |
|---|---------|---------|-----|--------|
| K-<nn> | <nome del bisogno comune> | <B / S / R> | <HMWn, o —> | <US-nn, US-nn> |

> Istruzione: se non hai raggruppato, scrivi "Nessun cluster" e il motivo.

| US | Cluster | Persona | Momento | Voglio… | …così che | Forza | Scelta | Motivo |
|----|---------|---------|---------|---------|-----------|-------|--------|--------|
| US-<nn> | K-<nn> | P<n> | <B / S / R> | <bisogno> | <valore> | <strong / weak> | <sì / no> | <criterio usato, in una riga> |

> Istruzione: elenca tutte le storie candidate, scelte e non scelte.

**Limiti e contraddizioni**
- US-<nn>: <limite o contraddizione riportata dalla fonte>

## 3. Requisiti funzionali

| RQ | Da US | Concetto collegato | Requisito | Criteri di accettazione |
|----|-------|--------------------|-----------|-------------------------|
| RQ-<nn> | US-<nn> | <n. e nome del concetto, o —> | <cosa deve fare il prototipo> | CA1: <verifica>. CA2: <verifica>. |

> Istruzione: solo per le storie scelte.

## 4. Requisiti non funzionali

| RNF | Requisito | Criterio di accettazione |
|-----|-----------|--------------------------|
| RNF-<nn> | <requisito> | <verifica> |

> Istruzione: tutti i vincoli RNF-01…RNF-06 delle istruzioni.

## 5. Struttura

| ID | Schermata / componente | Contenuto | Soddisfa |
|----|------------------------|-----------|----------|
| STR-<nn> | <nome> | <cosa contiene> | <RQ-nn, RNF-nn> |

**Navigazione**
```
<schermata> → <schermata> → …
```

## 6. Presentazione

| ID | Regola | Applica a | Soddisfa |
|----|--------|-----------|----------|
| PRE-<nn> | <aspetto o stato visivo> | <STR-nn> | <RQ-nn, RNF-nn> |

## 7. Comportamento

| ID | Comportamento | Quando succede | Risultato | Agisce su | Soddisfa |
|----|---------------|----------------|-----------|-----------|----------|
| COM-<nn> | <nome> | <azione o evento> | <cosa cambia> | <STR-nn, PRE-nn> | <RQ-nn, RNF-nn> |

**Dati di prova** — non vengono dalla ricerca.

| Dato | Valori di prova |
|------|-----------------|
| <nome> | <valori> |

**Esempi di verifica della logica**

| COM | Ingresso | Uscita attesa |
|-----|----------|---------------|
| COM-<nn> | <ingresso> | <risultato atteso> |

**Simulazioni dichiarate**
- <funzione simulata e perché>

## 8. Matrice di tracciabilità

| US | RQ | STR | PRE | COM | Verifica |
|----|----|-----|-----|-----|----------|
| US-<nn> | RQ-<nn> | <STR-nn> | <PRE-nn> | <COM-nn> | <RQ-nn CA1–CAn> |
| — | RNF-01…RNF-06 | <STR-nn> | <PRE-nn> | <COM-nn> | §4 |

**Conteggio:** <n> storie candidate · <n> scelte · <n> escluse.

**Manutenzione:** se si aggiunge, toglie o rinomina un elemento, aggiornare la tabella della sua parte e la matrice.
````

---

## 7. Controllo finale

Prima di consegnare, verifica:

- [ ] Il file segue il template del §6: stesse sezioni, stesso ordine, stesse colonne, nessun `<segnaposto>` o `> Istruzione:` rimasto.
- [ ] Nelle specifiche non compare il nome di nessuna tecnologia (linguaggi, framework, librerie, piattaforme, formati di file, API).
- [ ] Ogni storia candidata compare nel §2 con scelta e motivo.
- [ ] Ogni storia scelta ha un requisito nel §3 e una riga nel §8.
- [ ] Ogni requisito ha criteri di accettazione verificabili usando il prototipo.
- [ ] Ogni codice STR, PRE e COM citato nella matrice esiste nella tabella della sua parte, e viceversa.
- [ ] Nessun elemento STR, PRE o COM è senza requisito.
- [ ] I requisiti non funzionali RNF-01…RNF-06 ci sono tutti.
- [ ] I dati di prova e le funzioni simulate sono dichiarati come tali.
- [ ] Nessuna citazione, persona o bisogno è stato inventato.

Alla fine, rispondi con: le storie scelte, quelle escluse con il motivo, e le simulazioni dichiarate.
