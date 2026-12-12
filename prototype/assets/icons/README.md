# Icone

Icone del prototipo, ispirate ai semi delle carte napoletane: contorno d'inchiostro, colori piatti, tratteggio da incisione.

| Cartella | Contiene | Dove si collegano |
|---|---|---|
| `reparti/` | I 15 reparti e "Tutti" | `data/catalog.js` → `departments[].image` ("Tutti": `js/components/categoryNav.js`) |
| `interfaccia/` | Header, indirizzi, consegna, pagamento | `uiIcon('nome')` nel codice, oppure il percorso in `data/content.js` e `data/users.js` |

**Modificarle:** apri il file in Illustrator, Figma o Inkscape e salvalo con lo stesso nome; ricaricando la pagina il prototipo usa la versione nuova. Le parti sono gruppi con un nome (`manico`, `foglia`, `tratteggio`…). Mantieni l'area 96 × 96.

**Colori:** inchiostro `#1a1410` · rosso `#d4301f` · rosso scuro `#96201a` · giallo `#f4c430` · ocra `#d9921e` · verde `#1f7a43` · blu `#2257a5` · celeste `#8ec3ea` · crema `#fff6dd`

Nel plugin Figma ogni icona diventa un componente vettoriale.
