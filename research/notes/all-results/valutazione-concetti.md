---
title: "Concept evaluation — valuable, feasible, relevant for grocery delivery"
date: 2026-10-27
activity: interview
source: "notes/all-results/hmw.md; notes/all-results/2026-10-25-user-stories-from-features.md; brief.md"
author: "Simona Correale"
channel: video
method: concept evaluation on three axes
tags: [concepts, evaluation, hmw, user-stories, grocery-delivery, basket-building, substitutions, order-receiving, delivery-windows, freshness]
confidence: medium
grade: secondary
status: draft
related: [index.md, brief.md, notes/all-results/hmw.md, notes/all-results/2026-10-25-user-stories-from-features.md]
---

# Valutazione dei concetti

Estratta da [hmw.md](hmw.md): i numeri dei concetti rimandano alla tabella "Quadro d'insieme" di quel file. Le righe seguono l'ordine delle famiglie in hmw.md, non una classifica.

Proposte, non decisioni. Tre assi, ognuno **[strong]**, **[weak]** o **[out]**. Un solo [out] basta a mettere fuori il concetto: non si fa la media. Nessun concetto è indicato come vincitore: la scelta resta alla ricercatrice.

## Gli assi

| Asse | Domanda | [strong] | [weak] | [out] |
|------|---------|----------|--------|-------|
| valuable | Serve il "so that" della storia, con una traccia nelle note? | Serve il "so that" o una citazione. | Lo serve solo in parte, o la traccia è sottile. | Così com'è scritto, va contro il "so that". |
| feasible | Si può prototipare come un solo flusso, in questo corso, con le mie mani e l'agente? | Basta un flusso con dati finti. | Servono hardware, dati reali in tempo reale o un'organizzazione che cambia. | — |
| relevant | Sta nel momento scelto del brief? | Sta in un solo momento e su un tema del brief. | Sta in un momento ma su un tema generico (ricerca, offerte), o cade tra due momenti. | Fuori dal momento scelto. |

**Il momento non è ancora scelto.** L'asse relevant segna in quale momento del brief cade ogni concetto: **B** = costruire il carrello, **S** = gestire le sostituzioni, **R** = ricevere la spesa. Quando il momento sarà scelto, i concetti fuori da quel momento diventano [out].

Storie usate per l'asse valuable (in [2026-10-25-user-stories-from-features.md](2026-10-25-user-stories-from-features.md)): HMW1 → storia 1 · HMW2 → storia 2 · HMW3 → storie 3 e 14 · HMW4 → storia 5 · HMW5 → storia 7 · HMW6 → storie 12 e 13.

## Valutazione

| concept | valuable | feasible | relevant | the one-line reasons |
|---|---|---|---|---|
| **Memoria della casa** · 1 Bundle di prodotti già acquistati [me] | [weak] | [strong] | [strong] | **V:** non serve la storia 1 ("find the product I need without refining"); unico appiglio i pacchetti di P2 Q22, senza touchpoint. · **F:** un flusso con storico finto. · **R:** B, acquisti ricorrenti. |
| **Memoria della casa** · 8 La mia dispensa | [strong] | [strong] | [strong] | **V:** storia 1. P2 Q8: "products we always buy, bread, milk, water, eggs". · **F:** storico finto. · **R:** B, acquisti ricorrenti. |
| **Restringere il campo** · 2 Filtri sulla ricerca con suggerimenti [me] | [strong] | [strong] | [weak] | **V:** storia 2, "choose one without scrolling through pages". · **F:** un flusso di ricerca. · **R:** B, ma ricerca generica. |
| **Restringere il campo** · 10 Scegli per criterio | [strong] | [strong] | [weak] | **V:** storia 2. P2 Q4 apprezza il prezzo al chilo come criterio. · **F:** un flusso di ricerca. · **R:** B, ricerca generica. |
| **Tradurre come si esprime la persona** · 4 Ricerca intelligente con AI [me] | [weak] | [strong] | [weak] | **V:** la storia 3 vuole sapere "whether it's me who wrote the wrong word or the product really isn't there"; un risultato vicino corregge la parola ma non dice quale dei due casi era. · **F:** l'agente lo fa su un catalogo finto. · **R:** B, ricerca generica. |
| **Tradurre come si esprime la persona** · 14 In pezzi, non in grammi | [strong] | [strong] | [strong] | **V:** storia 5, "so that I understand what I am ordering". P1 Q21: "you could not understand anything". · **F:** conversione su dati finti. · **R:** B, freschi e deperibili. |
| **Etichette sul catalogo** · 3 Tag sui prodotti esauriti [me] | [strong] | [weak] | [strong] | **V:** storia 14, "so that I don't have to accept the basic Esselunga product". P1 Q21: "as items run out […] you take them off the app". · **F:** la promessa richiede lo stock reale del negozio; nel prototipo è solo simulato. · **R:** B, rivolto a S (sostituzioni, disponibilità). |
| **Etichette sul catalogo** · 6 Elementi in evidenza con tag [me] | [weak] | [strong] | [weak] | **V:** la storia 7 vuole "which offers apply to my basket"; i tag mostrano le offerte, non quali valgono per il carrello. P2 Q6 sostiene l'evidenza in generale ("I'm guided by what is highlighted"). · **F:** un flusso. · **R:** B, le offerte non sono un tema del brief. |
| **Il servizio risponde a ciò che fai** · 12 Si chiama così | [strong] | [strong] | [weak] | **V:** storia 3, dice se il prodotto non è venduto o si chiama in altro modo. · **F:** un flusso di ricerca vuota. · **R:** B, ricerca generica. |
| **Il servizio risponde a ciò che fai** · 15 Il peso tradotto | [strong] | [strong] | [strong] | **V:** storia 5, "so that I understand what I am ordering". · **F:** conversione su dati finti. · **R:** B, freschi e deperibili. |
| **Il servizio risponde a ciò che fai** · 16 Quanto manca | [strong] | [strong] | [weak] | **V:** storia 7, "so that I get free delivery on the big order". · **F:** un calcolo sul carrello. · **R:** B, offerte e costo di consegna non sono temi del brief. |
| **Cambiare il punto di partenza** · 9 La lista che si traduce | [strong] | [strong] | [strong] | **V:** la storia 1 parte dalla lista di famiglia. P2 Q4: "it greatly reduced the fatigue". · **F:** lista e catalogo finti, l'agente fa l'abbinamento. · **R:** B, spesa settimanale e ricorrente. |
| **Cambiare il punto di partenza** · 17 Parti dall'offerta | [strong] | [strong] | [weak] | **V:** storia 7. P1 Q4: "I usually always checked whether there was an offer". · **F:** un flusso. · **R:** B, offerte. |
| **Una persona del servizio decide o risponde** · 11 Sceglie qualcuno per me [risky] | [weak] | [weak] | [weak] | **V:** serve il "senza scorrere" della storia 2 ma toglie "I can choose". P1 Q15: "I do not accept that you substitute it"; P2 Q6 è "not very attached to brands". · **F:** serve personale del negozio che lavora in modo nuovo. · **R:** B, ricerca generica. |
| **Una persona del servizio decide o risponde** · 13 Chiedilo al negozio [risky] | [weak] | [weak] | [weak] | **V:** risponde alla storia 3 ma in ritardo; P2 Q9 non mostra che aspetterebbe una risposta. · **F:** serve personale del negozio che risponde. · **R:** B, ricerca generica. |
| **Spostare il tempo** · 18 La fascia si decide il giorno stesso | [strong] | [weak] | [weak] | **V:** storie 12–13. P2 Q21: "Maybe Wednesday afternoon I'll be home, but maybe not". Tensione: P1 Q16 dice che le fasce sono scarse. · **F:** la logistica del servizio dovrebbe cambiare. · **R:** fasce di consegna, ma la decisione cade tra ordine e consegna, non in un solo momento. |
| **La spesa arriva altrove o a qualcun altro** · 7 Fermopoint con box refrigerati [me] | [strong] | [weak] | [strong] | **V:** storia 12. P2 Q21: "a sort of refrigerated locker". Limite: P1 è senza auto e ordina cose pesanti (Q4). · **F:** servono hardware e una rete di punti di ritiro. · **R:** R, deperibili. |
| **La spesa arriva altrove o a qualcun altro** · 19 Qualcuno ritira per me [risky] | [weak] | [strong] | [strong] | **V:** storia 12 in principio; unica traccia P2 Q17: "I told them to wait because my wife was on her way". Niente su vicini o portineria. · **F:** un flusso per indicare chi riceve. · **R:** R. |
| **Non classificato** · 5 Possibilità di inserire la quantità [me] | [out] | [strong] | [strong] | **V:** così com'è scritto è l'inserimento attuale che P1 Q21 chiama "really awkward, you could not understand anything". · **F:** un flusso. · **R:** B, freschi e deperibili. |

## Dove gli assi non sono d'accordo

Strong su un asse, weak su un altro: è la vera lista delle decisioni.

| Situazione | Concetti |
|------------|----------|
| Weak solo su valuable | 1 Bundle di già acquistati · 4 Ricerca intelligente con AI · 19 Qualcuno ritira per me |
| Weak solo su feasible | 3 Tag sui prodotti esauriti · 7 Fermopoint con box refrigerati |
| Weak solo su relevant | 2 Filtri sulla ricerca · 10 Scegli per criterio · 12 Si chiama così · 16 Quanto manca · 17 Parti dall'offerta |
| Weak su due assi, strong su uno | 6 Elementi in evidenza (valuable, relevant) · 18 La fascia si decide il giorno stesso (feasible, relevant) |

## Senza disaccordo tra gli assi

| Situazione | Concetti |
|------------|----------|
| [strong] su tutti e tre | 8 La mia dispensa · 9 La lista che si traduce · 14 In pezzi, non in grammi · 15 Il peso tradotto |
| [weak] su tutti e tre | 11 Sceglie qualcuno per me · 13 Chiedilo al negozio |
| Fuori per un asse [out] | 5 Possibilità di inserire la quantità (valuable) |

## Conteggio per asse

| Asse | strong | weak | out |
|------|--------|------|-----|
| valuable | 12 | 6 | 1 |
| feasible | 14 | 5 | 0 |
| relevant | 9 | 10 | 0 |

## Cosa è cambiato rispetto alla versione del 2026-10-26

| N. | Concetto | Asse | Prima | Ora | Perché |
|----|----------|------|-------|-----|--------|
| 11 | Sceglie qualcuno per me | valuable | [out] | [weak] | P2 Q6 non è legato alle marche, quindi il rifiuto di P1 Q15 non vale per entrambi. |
| 4 | Ricerca intelligente con AI | valuable | [strong] | [weak] | Un risultato vicino non dice se la parola era sbagliata o il prodotto manca. |
| 5 | Possibilità di inserire la quantità | valuable | [weak] | [out] | Così com'è scritto descrive il problema di P1 Q21. |
| 6 | Elementi in evidenza con tag | valuable | [strong] | [weak] | I tag non dicono quali offerte valgono per il carrello. |
| 18 | La fascia si decide il giorno stesso | relevant | [strong] | [weak] | Cade tra ordine e consegna, non in un solo momento. |
