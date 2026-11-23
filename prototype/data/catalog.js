// Dati del prototipo: modifica solo i valori. La riga seguente registra il file in APP_DATA.
(window.APP_DATA = window.APP_DATA || {}).catalog = {
  "departments": [
    { "id": "frutta-verdura", "name": "Frutta e verdura", "image": "🥦" },
    { "id": "latticini", "name": "Latticini", "image": "🧀" },
    { "id": "dispensa", "name": "Dispensa", "image": "🍝" },
    { "id": "bevande", "name": "Bevande", "image": "🧃" },
    { "id": "casa", "name": "Casa", "image": "🧽" }
  ],
  "products": [
    { "id": "p01", "name": "Arance Tarocco", "type": "arancia", "typePlural": "arance", "department": "frutta-verdura", "brand": "Sfuso", "format": "a pezzi", "price": 2.2, "unitPrice": 2.2, "unit": "kg", "loose": true, "avgWeightG": 200, "soldOut": false, "image": "🍊" },
    { "id": "p02", "name": "Arance Navel", "type": "arancia", "typePlural": "arance", "department": "frutta-verdura", "brand": "Sfuso", "format": "a pezzi", "price": 2.4, "unitPrice": 2.4, "unit": "kg", "loose": true, "avgWeightG": 220, "soldOut": false, "image": "🍊" },
    { "id": "p03", "name": "Arance da spremuta", "type": "arancia", "typePlural": "arance", "department": "frutta-verdura", "brand": "Orto Sole", "format": "rete 2 kg", "price": 3.6, "unitPrice": 1.8, "unit": "kg", "loose": false, "soldOut": false, "image": "🍊" },
    { "id": "p04", "name": "Mele Golden", "type": "mela", "typePlural": "mele", "department": "frutta-verdura", "brand": "Sfuso", "format": "a pezzi", "price": 2.5, "unitPrice": 2.5, "unit": "kg", "loose": true, "avgWeightG": 180, "soldOut": false, "image": "🍏" },
    { "id": "p05", "name": "Mele Fuji", "type": "mela", "typePlural": "mele", "department": "frutta-verdura", "brand": "Sfuso", "format": "a pezzi", "price": 2.9, "unitPrice": 2.9, "unit": "kg", "loose": true, "avgWeightG": 200, "soldOut": false, "image": "🍎" },
    { "id": "p06", "name": "Banane", "type": "banana", "typePlural": "banane", "department": "frutta-verdura", "brand": "Sfuso", "format": "a pezzi", "price": 1.9, "unitPrice": 1.9, "unit": "kg", "loose": true, "avgWeightG": 170, "soldOut": false, "image": "🍌" },
    { "id": "p07", "name": "Limoni di Sicilia", "type": "limone", "typePlural": "limoni", "department": "frutta-verdura", "brand": "Sfuso", "format": "a pezzi", "price": 3.2, "unitPrice": 3.2, "unit": "kg", "loose": true, "avgWeightG": 120, "soldOut": false, "image": "🍋" },
    { "id": "p08", "name": "Limoni in rete", "type": "limone", "typePlural": "limoni", "department": "frutta-verdura", "brand": "Orto Sole", "format": "rete 500 g", "price": 1.6, "unitPrice": 3.2, "unit": "kg", "loose": false, "soldOut": false, "image": "🍋" },
    { "id": "p09", "name": "Zucchine", "type": "zucchina", "typePlural": "zucchine", "department": "frutta-verdura", "brand": "Sfuso", "format": "a pezzi", "price": 2.8, "unitPrice": 2.8, "unit": "kg", "loose": true, "avgWeightG": 250, "soldOut": false, "image": "🥒" },

    { "id": "p10", "name": "Latte intero", "type": "latte", "typePlural": "latte", "department": "latticini", "brand": "Prato Verde", "format": "1 l", "price": 1.2, "unitPrice": 1.2, "unit": "l", "loose": false, "soldOut": false, "image": "🥛" },
    { "id": "p11", "name": "Latte parzialmente scremato", "type": "latte", "typePlural": "latte", "department": "latticini", "brand": "Prato Verde", "format": "1 l", "price": 1.15, "unitPrice": 1.15, "unit": "l", "loose": false, "soldOut": false, "image": "🥛" },
    { "id": "p12", "name": "Latte senza lattosio", "type": "latte", "typePlural": "latte", "department": "latticini", "brand": "Alpina", "format": "1 l", "price": 1.6, "unitPrice": 1.6, "unit": "l", "loose": false, "soldOut": true, "image": "🥛" },
    { "id": "p13", "name": "Yogurt bianco", "type": "yogurt", "typePlural": "yogurt", "department": "latticini", "brand": "Alpina", "format": "4 × 125 g", "price": 1.8, "unitPrice": 3.6, "unit": "kg", "loose": false, "soldOut": false, "image": "🥣" },
    { "id": "p14", "name": "Uova fresche", "type": "uovo", "typePlural": "uova", "department": "latticini", "brand": "Cascina Bassa", "format": "6 uova", "price": 2.1, "unitPrice": 0.35, "unit": "pz", "loose": false, "soldOut": false, "image": "🥚" },
    { "id": "p15", "name": "Mozzarella", "type": "mozzarella", "typePlural": "mozzarelle", "department": "latticini", "brand": "Prato Verde", "format": "125 g", "price": 0.99, "unitPrice": 7.92, "unit": "kg", "loose": false, "soldOut": false, "image": "🧀" },

    { "id": "p16", "name": "Pane casereccio", "type": "pane", "typePlural": "pane", "department": "dispensa", "brand": "Forno Antico", "format": "500 g", "price": 1.9, "unitPrice": 3.8, "unit": "kg", "loose": false, "soldOut": false, "image": "🍞" },
    { "id": "p17", "name": "Pane in cassetta", "type": "pane", "typePlural": "pane", "department": "dispensa", "brand": "Morbido", "format": "400 g", "price": 1.7, "unitPrice": 4.25, "unit": "kg", "loose": false, "soldOut": false, "image": "🍞" },
    { "id": "p18", "name": "Spaghetti", "type": "pasta", "typePlural": "pasta", "department": "dispensa", "brand": "Grano Oro", "format": "1 kg", "price": 1.5, "unitPrice": 1.5, "unit": "kg", "loose": false, "soldOut": false, "image": "🍝" },
    { "id": "p19", "name": "Passata di pomodoro", "type": "passata", "typePlural": "passate", "department": "dispensa", "brand": "Rosso Sud", "format": "700 g", "price": 1.1, "unitPrice": 1.57, "unit": "kg", "loose": false, "soldOut": false, "image": "🥫" },
    { "id": "p20", "name": "Cioccolato fondente all'arancia", "type": "cioccolato", "typePlural": "cioccolati", "department": "dispensa", "brand": "Cacao Nobile", "format": "100 g", "price": 2.3, "unitPrice": 23, "unit": "kg", "loose": false, "soldOut": false, "image": "🍫" },
    { "id": "p21", "name": "Marmellata di arancia amara", "type": "marmellata", "typePlural": "marmellate", "department": "dispensa", "brand": "Orto Sole", "format": "340 g", "price": 2.6, "unitPrice": 7.65, "unit": "kg", "loose": false, "soldOut": false, "image": "🍯" },

    { "id": "p22", "name": "Acqua naturale", "type": "acqua", "typePlural": "acqua", "department": "bevande", "brand": "Fonte Alta", "format": "6 × 1,5 l", "price": 2.4, "unitPrice": 0.27, "unit": "l", "loose": false, "soldOut": false, "image": "💧" },
    { "id": "p23", "name": "Succo d'arancia 100%", "type": "succo", "typePlural": "succhi", "department": "bevande", "brand": "Orto Sole", "format": "1 l", "price": 2.2, "unitPrice": 2.2, "unit": "l", "loose": false, "soldOut": false, "image": "🧃" },
    { "id": "p24", "name": "Bevanda gassata all'arancia", "type": "bibita", "typePlural": "bibite", "department": "bevande", "brand": "Frizzy", "format": "1,5 l", "price": 1.4, "unitPrice": 0.93, "unit": "l", "loose": false, "soldOut": false, "image": "🥤" },
    { "id": "p25", "name": "Caffè macinato", "type": "caffè", "typePlural": "caffè", "department": "bevande", "brand": "Tostato", "format": "250 g", "price": 3.4, "unitPrice": 13.6, "unit": "kg", "loose": false, "soldOut": false, "image": "☕" },

    { "id": "p26", "name": "Detersivo lavatrice liquido", "type": "detersivo", "typePlural": "detersivi", "department": "casa", "brand": "Bianco Puro", "format": "1,5 l", "price": 4.5, "unitPrice": 3.0, "unit": "l", "loose": false, "soldOut": false, "image": "🧴" },
    { "id": "p27", "name": "Detersivo lavatrice liquido", "type": "detersivo", "typePlural": "detersivi", "department": "casa", "brand": "Fresco", "format": "1,5 l", "price": 3.9, "unitPrice": 2.6, "unit": "l", "loose": false, "soldOut": false, "image": "🧴" },
    { "id": "p28", "name": "Detersivo lavatrice liquido", "type": "detersivo", "typePlural": "detersivi", "department": "casa", "brand": "Eco Casa", "format": "1,5 l", "price": 5.1, "unitPrice": 3.4, "unit": "l", "loose": false, "soldOut": false, "image": "🧴" },
    { "id": "p29", "name": "Detersivo lavatrice liquido", "type": "detersivo", "typePlural": "detersivi", "department": "casa", "brand": "Bianco Puro", "format": "3 l", "price": 7.8, "unitPrice": 2.6, "unit": "l", "loose": false, "soldOut": false, "image": "🧴" },
    { "id": "p30", "name": "Detersivo piatti", "type": "detersivo", "typePlural": "detersivi", "department": "casa", "brand": "Fresco", "format": "1 l", "price": 1.9, "unitPrice": 1.9, "unit": "l", "loose": false, "soldOut": false, "image": "🧽" },
    { "id": "p31", "name": "Detersivo pavimenti", "type": "detersivo", "typePlural": "detersivi", "department": "casa", "brand": "Eco Casa", "format": "1 l", "price": 2.4, "unitPrice": 2.4, "unit": "l", "loose": false, "soldOut": true, "image": "🧹" },
    { "id": "p32", "name": "Carta igienica", "type": "carta igienica", "typePlural": "carta igienica", "department": "casa", "brand": "Soffice", "format": "12 rotoli", "price": 4.2, "unitPrice": 0.35, "unit": "pz", "loose": false, "soldOut": false, "image": "🧻" }
  ]
};
