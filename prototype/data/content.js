// Dati del prototipo: modifica solo i valori. La riga seguente registra il file in APP_DATA.
(window.APP_DATA = window.APP_DATA || {}).content = {
  "app": {
    "title": "Spesa a casa",
    "logo": "assets/brand/logo_esteso_header.svg",
    "logoAlt": "Azzicco – Neapolitan Street Grocery, vai alla home",
    "skipLink": "Vai al contenuto"
  },
  "nav": {
    "label": "Navigazione principale",
    "home": "Home",
    "list": "Lista",
    "catalog": "Catalogo",
    "cart": "Carrello",
    "cartCount": "prodotti nel carrello"
  },
  "auth": {
    "login": "Accedi",
    "panelLabel": "Accedi al tuo account",
    "step": "Passo {n} di 2",
    "emailTitle": "Qual è la tua email?",
    "emailLabel": "Email",
    "continue": "Continua",
    "passwordTitle": "Inserisci la password",
    "passwordLabel": "Password",
    "changeEmail": "Cambia email",
    "submit": "Accedi",
    "loading": "Accesso in corso…",
    "demoHint": "Account di prova: {email} · {password}",
    "close": "Chiudi",
    "errors": {
      "emailEmpty": "Scrivi la tua email.",
      "emailInvalid": "Questa email non sembra valida: controlla la chiocciola e il dominio.",
      "emailUnknown": "Non c’è un account con questa email.",
      "passwordEmpty": "Scrivi la password.",
      "password": "Password non corretta. Riprova."
    },
    "greeting": "Ciao, {name}",
    "accountMenu": "Il tuo account",
    "logout": "Esci",
    "welcome": "Ciao {name}, accesso effettuato.",
    "loggedOut": "Hai chiuso la sessione.",
    "gateText": "Per trasformare la lista in carrello usiamo gli acquisti della tua famiglia: accedi al tuo account per continuare.",
    "gateAction": "Accedi per scrivere la lista"
  },
  "header": {
    "notice": "Scrivi la lista come su un foglio: quello che hai già comprato torna da solo",
    "searchLabel": "Cerca nel catalogo",
    "searchPlaceholder": "Cerca un prodotto…",
    "searchButton": "Cerca",
    "menu": "Menu",
    "back": "Indietro",
    "addressLabel": "Indirizzo di consegna",
    "cartLabel": "Carrello: {count} prodotti, totale {total}",
    "departmentsMenu": "Reparti",
    "secondaryLabel": "Navigazione secondaria",
    "infoList": {
      "label": "Hai una lista?",
      "value": "Trasformala"
    },
    "infoLoose": {
      "label": "Frutta e verdura sfuse",
      "value": "Prezzo stimato"
    }
  },
  "home": {
    "slidesLabel": "In evidenza",
    "slides": [
      {
        "eyebrow": "La spesa della tua famiglia",
        "title": "Dalla lista al carrello",
        "action": "Scrivi la lista",
        "href": "#/lista"
      },
      {
        "eyebrow": "Quello che compri sempre",
        "title": "Già comprati, in un clic",
        "action": "Vedi i già comprati",
        "href": "#/catalogo"
      },
      {
        "eyebrow": "Sfusi a pezzi",
        "title": "Peso e prezzo, stimati",
        "action": "Scegli frutta e verdura",
        "href": "#/catalogo?reparto=frutta-verdura"
      }
    ],
    "prev": "Precedente",
    "next": "Successivo",
    "goTo": "Vai a {n} di {total}",
    "departmentsTitle": "Fai la spesa per reparto",
    "modesTitle": "Fai la spesa a modo tuo",
    "modes": [
      {
        "image": "📝",
        "tone": "ok",
        "title": "Dalla lista",
        "text": "Una voce per riga, come su un foglio",
        "href": "#/lista"
      },
      {
        "image": "🔁",
        "tone": "bought",
        "title": "Già comprati",
        "text": "Il prodotto dell'ultima volta",
        "href": "#/catalogo"
      },
      {
        "image": "⚖️",
        "tone": "todo",
        "title": "Sfusi a pezzi",
        "text": "Peso e prezzo stimati per te",
        "href": "#/catalogo?reparto=frutta-verdura"
      },
      {
        "image": "🔎",
        "tone": "soldout",
        "title": "Cerca",
        "text": "Per nome, marca o formato",
        "href": "#/catalogo"
      },
      {
        "image": "🧺",
        "tone": "neutral",
        "title": "Tutto il catalogo",
        "text": "Reparto per reparto",
        "href": "#/catalogo"
      }
    ],
    "boughtTitle": "Già comprati",
    "viewAll": "Vedi tutti i prodotti",
    "viewAllLabel": "Vedi tutti i prodotti: {name}"
  },
  "list": {
    "title": "La tua lista",
    "intro": "Scrivi cosa ti serve, una voce per riga. Le voci che hai già comprato diventano il prodotto dell'ultima volta.",
    "fieldLabel": "Voci della lista",
    "fieldHint": "Una voce per riga, per esempio: latte",
    "submit": "Trasforma in carrello",
    "useSample": "Usa la lista di esempio",
    "resultsTitle": "Esito",
    "added": "aggiunto",
    "toChoose": "da scegliere",
    "chooseLink": "Cerca",
    "empty": "Scrivi almeno una voce per trasformare la lista.",
    "done": "Lista trasformata: {added} aggiunti, {toChoose} da scegliere."
  },
  "catalog": {
    "title": "Catalogo",
    "searchLabel": "Cerca un prodotto",
    "searchPlaceholder": "es. arancia, detersivo",
    "searchSubmit": "Cerca",
    "groups": {
      "bought": "Già comprati",
      "product": "Il prodotto",
      "contains": "Contiene la parola"
    },
    "browseAll": "Tutti i prodotti",
    "departmentsLabel": "Reparti",
    "allDepartments": "Tutti",
    "resultsCount": "{n} risultati",
    "noResults": "Nessun prodotto corrisponde a «{q}».",
    "noResultsFiltered": "Nessun prodotto rispetta i criteri scelti. Togli un criterio per vedere più risultati.",
    "criteria": {
      "title": "Cosa conta per te",
      "brand": "Marca",
      "format": "Formato",
      "sort": "Ordina",
      "any": "Tutte",
      "sortNone": "Rilevanza",
      "sortUnitAsc": "Prezzo al kg/l, dal più basso",
      "active": "Criteri attivi",
      "remove": "Togli criterio"
    }
  },
  "product": {
    "add": "Aggiungi",
    "added": "{name} aggiunto al carrello.",
    "inCart": "Nel carrello: {qty}",
    "soldOut": "Esaurito",
    "soldOutReason": "Esaurito nel punto di preparazione: non si può ordinare.",
    "bought": "Già comprato",
    "available": "Disponibile per la preparazione",
    "perUnit": "{price}/{unit}"
  },
  "qty": {
    "decrease": "Togli un pezzo di {name}",
    "increase": "Aggiungi un pezzo di {name}",
    "decreaseItem": "Diminuisci quantità di {name}",
    "increaseItem": "Aumenta quantità di {name}",
    "pieces": "pezzi",
    "estimate": "circa {n} {piece}, {g} g",
    "estimatePrice": "≈ {price}"
  },
  "cart": {
    "title": "Revisione rapida",
    "intro": "Controlla tutto prima di confermare. Togliere un prodotto non chiede conferma: puoi annullare dal messaggio.",
    "empty": "Il carrello è vuoto.",
    "emptyAction": "Vai alla lista",
    "remove": "Rimuovi {name}",
    "removed": "{name} rimosso.",
    "undo": "Annulla",
    "restored": "{name} ripristinato.",
    "soldOutWarning": "Alcuni prodotti si sono esauriti nel punto di preparazione: sono esclusi dal totale.",
    "excluded": "escluso dal totale",
    "looseNote": "il prezzo finale segue il peso reale",
    "estimated": "prezzo stimato",
    "total": "Totale",
    "confirm": "Conferma l'ordine",
    "confirmDisabled": "Serve almeno un prodotto disponibile per confermare.",
    "testTool": {
      "label": "Prova",
      "description": "Strumento di prova: simula un prodotto che si esaurisce dopo essere stato messo nel carrello.",
      "action": "Simula esaurimento",
      "done": "{name} ora è esaurito.",
      "nothing": "Nessun prodotto disponibile da esaurire."
    }
  },
  "summary": {
    "title": "Ordine confermato",
    "intro": "Ecco il riepilogo della tua spesa.",
    "looseNote": "I prodotti sfusi hanno un prezzo stimato: il prezzo finale segue il peso reale.",
    "total": "Totale stimato",
    "newOrder": "Nuova spesa",
    "confirmed": "Ordine confermato."
  },
  "states": {
    "loading": "Caricamento…",
    "error": "Impossibile caricare i dati del prototipo.",
    "retry": "Riprova"
  },
  "format": {
    "locale": "it-IT",
    "currency": "EUR"
  }
};
