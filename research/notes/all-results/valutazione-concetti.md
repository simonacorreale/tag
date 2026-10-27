---
title: "Concept evaluation — valuable, feasible, relevant for grocery delivery"
date: 2026-10-26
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

Estratta da [hmw.md](hmw.md): i numeri dei concetti rimandano alla tabella "Quadro d'insieme" di quel file.

Proposte, non decisioni. Tre assi, ognuno **[strong]**, **[weak]** o **[out]**. Un solo [out] basta a mettere fuori il concetto: non si fa la media.

## Gli assi

| Asse | Domanda | [strong] | [weak] |
|------|---------|----------|--------|
| valuable | Serve il "so that" della storia dietro la domanda? | Il concetto serve il "so that" o una citazione delle note. | Il legame con il "so that" è parziale o manca. |
| feasible | Si può prototipare come un solo flusso, in questo corso, con le mie mani e l'agente? | Basta un flusso con dati finti. | Servono hardware, dati reali o un'organizzazione che cambia. |
| relevant | Tocca il brief? Il momento non è ancora scelto. | Tocca un tema del brief: spesa grande, settimanale, deperibile; sostituzioni, fasce, freschezza, acquisti ricorrenti. | Sta in uno dei tre momenti ma su un tema generico, come la ricerca o le offerte. |

Storie usate per l'asse valuable (in `research/notes/all-results/2026-10-25-user-stories-from-features.md`): HMW1 → storia 1 · HMW2 → storia 2 · HMW3 → storia 3 · HMW4 → storia 5 · HMW5 → storia 7 · HMW6 → storia 12.

## Riepilogo

| N. | HMW | Concetto | Autore | valuable | feasible | relevant |
|----|-----|----------|--------|----------|----------|----------|
| 1 | HMW1 | Bundle di prodotti già acquistati in composizioni | [me] | [weak] | [strong] | [strong] |
| 8 | HMW1 | La mia dispensa | [agent] | [strong] | [strong] | [strong] |
| 9 | HMW1 | La lista che si traduce | [agent] | [strong] | [strong] | [strong] |
| 2 | HMW2 | Filtri sulla ricerca con suggerimenti | [me] | [strong] | [strong] | [weak] |
| 10 | HMW2 | Scegli per criterio | [agent] | [strong] | [strong] | [weak] |
| 11 | HMW2 | Sceglie qualcuno per me [risky] | [agent] | **[out]** | [weak] | [weak] |
| 3 | HMW3 | Tag sui prodotti esauriti | [me] | [strong] | [weak] | [strong] |
| 4 | HMW3 | Ricerca intelligente con AI | [me] | [strong] | [strong] | [weak] |
| 12 | HMW3 | Si chiama così | [agent] | [strong] | [strong] | [weak] |
| 13 | HMW3 | Chiedilo al negozio [risky] | [agent] | [weak] | [weak] | [weak] |
| 5 | HMW4 | Possibilità di inserire la quantità | [me] | [weak] | [strong] | [strong] |
| 14 | HMW4 | In pezzi, non in grammi | [agent] | [strong] | [strong] | [strong] |
| 15 | HMW4 | Il peso tradotto | [agent] | [strong] | [strong] | [strong] |
| 6 | HMW5 | Elementi in evidenza con tag | [me] | [strong] | [strong] | [weak] |
| 16 | HMW5 | Quanto manca | [agent] | [strong] | [strong] | [weak] |
| 17 | HMW5 | Parti dall'offerta | [agent] | [strong] | [strong] | [weak] |
| 7 | HMW6 | Fermopoint con box refrigerati | [me] | [strong] | [weak] | [strong] |
| 18 | HMW6 | La fascia si decide il giorno stesso | [agent] | [strong] | [weak] | [strong] |
| 19 | HMW6 | Qualcuno ritira per me [risky] | [agent] | [weak] | [strong] | [strong] |

## Motivi

| N. | Concetto | Perché valuable | Perché feasible | Perché relevant |
|----|----------|-----------------|-----------------|-----------------|
| 1 | Bundle di prodotti già acquistati in composizioni | Non serve il "so that" della storia 1 ("find the product I need without refining"). L'unico appiglio sono i pacchetti suggeriti da P2 in Q22, che non hanno un touchpoint. | Un flusso con dati finti. | Acquisti ricorrenti. |
| 8 | La mia dispensa | Storia 1, trovare il prodotto senza affinare. P2 Q8: "products we always buy, bread, milk, water, eggs". | Storico finto nel prototipo. | Acquisti ricorrenti. |
| 9 | La lista che si traduce | La storia 1 parte dalla lista di famiglia. P2 Q4, con la lista Alexa: "it greatly reduced the fatigue". | Lista e catalogo finti, l'agente fa l'abbinamento. | Spesa settimanale, acquisti ricorrenti. |
| 2 | Filtri sulla ricerca con suggerimenti | Storia 2: "choose one without scrolling through pages". | Un flusso di ricerca. | Ricerca generica, nessun tema specifico del brief. |
| 10 | Scegli per criterio | Storia 2. P2 Q4 apprezza il prezzo al chilo come criterio. | Un flusso di ricerca. | Ricerca generica. |
| 11 | Sceglie qualcuno per me | Il "so that" della storia 2 è scegliere da sé. P1 Q15: "if I pay a lot for it, I do not accept that you substitute it". | Serve personale del negozio. | Ricerca generica. |
| 3 | Tag sui prodotti esauriti | Storia 14, non dover accettare il sostituto. P1 Q21: "as items run out […] you take them off the app". Per la storia 3 dice solo se è esaurito, non se la parola è sbagliata. | Serve un dato di stock reale; nel prototipo solo simulato. | Sostituzioni e disponibilità. |
| 4 | Ricerca intelligente con AI | Storia 3: "whether it's me who wrote the wrong word". | L'agente può farlo su un catalogo finto. | Ricerca generica. |
| 12 | Si chiama così | Storia 3: dice se il prodotto non c'è o si chiama in un altro modo. | Un flusso di ricerca vuota. | Ricerca generica. |
| 13 | Chiedilo al negozio | La storia 3 vuole sapere subito; nessuna nota mostra che aspetterebbero una risposta. | Serve personale del negozio. | Ricerca generica. |
| 5 | Possibilità di inserire la quantità | Storia 5: "understand what I am ordering". Così com'è scritto descrive ciò che P1 trova già scomodo (Q21). | Un flusso. | Freschi e deperibili. |
| 14 | In pezzi, non in grammi | Storia 5. P1 Q21: "you had to enter the quantity […] you could not understand anything". | Conversione su dati finti. | Freschi e deperibili. |
| 15 | Il peso tradotto | Storia 5, capire cosa si ordina. | Conversione su dati finti. | Freschi e deperibili. |
| 6 | Elementi in evidenza con tag | Storia 7: "get free delivery on the big order". P2 Q6 sceglie ciò che è in evidenza. | Un flusso. | Offerte, tema non nel brief. |
| 16 | Quanto manca | Storia 7, consegna gratuita sulla spesa grande. | Un calcolo sul carrello. | Offerte, tema non nel brief. |
| 17 | Parti dall'offerta | Storia 7. P1 Q4 controllava le offerte prima della spesa grande. | Un flusso. | Offerte, tema non nel brief. |
| 7 | Fermopoint con box refrigerati | Storia 12. P2 Q21: "a sort of refrigerated locker". | Hardware e rete di punti di ritiro. | Ricevere la spesa, deperibile. |
| 18 | La fascia si decide il giorno stesso | Storia 12. P2 Q21: "maybe Wednesday afternoon I'll be home, but maybe not". | La logistica del servizio dovrebbe cambiare; il prototipo mostra solo il flusso. | Fasce di consegna. |
| 19 | Qualcuno ritira per me | Serve in principio la storia 12, ma le note non parlano di vicini o portineria. | Un flusso: indicare chi riceve. | Ricevere la spesa, fasce. |

## Dove gli assi non sono d'accordo

| Situazione | Concetti |
|------------|----------|
| Valore debole, fattibile e rilevante | 1 Bundle di già acquistati · 5 Inserire la quantità · 19 Qualcuno ritira per me |
| Valore forte, fattibilità debole | 3 Tag sui prodotti esauriti · 7 Fermopoint refrigerati · 18 La fascia si decide il giorno stesso |
| Valore e fattibilità forti, rilevanza debole | 2 Filtri sulla ricerca · 10 Scegli per criterio · 4 Ricerca intelligente con AI · 12 Si chiama così · 6 Elementi in evidenza · 16 Quanto manca · 17 Parti dall'offerta |

## Senza disaccordo tra gli assi

| Situazione | Concetti |
|------------|----------|
| [strong] su tutti e tre | 8 La mia dispensa · 9 La lista che si traduce · 14 In pezzi, non in grammi · 15 Il peso tradotto |
| [weak] su tutti e tre | 13 Chiedilo al negozio |
| Fuori per un asse [out] | 11 Sceglie qualcuno per me |

## Conteggio per asse

| Asse | strong | weak | out |
|------|--------|------|-----|
| valuable | 14 | 4 | 1 |
| feasible | 14 | 5 | 0 |
| relevant | 10 | 9 | 0 |
