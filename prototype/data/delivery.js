// Dati del prototipo: modifica solo i valori. La riga seguente registra il file in APP_DATA.
(window.APP_DATA = window.APP_DATA || {}).delivery = {
  "daysAhead": 6,
  "leadMinutes": 90,
  "holdMinutes": 20,
  "express": { "minutes": 60, "fee": 4.9, "from": "08:00", "to": "20:30" },
  "windows": [
    { "from": "08:00", "to": "10:00", "fee": 2.9 },
    { "from": "10:00", "to": "12:00", "fee": 2.9 },
    { "from": "12:00", "to": "14:00", "fee": 1.9, "green": true },
    { "from": "14:00", "to": "16:00", "fee": 1.9, "green": true },
    { "from": "16:00", "to": "18:00", "fee": 2.9 },
    { "from": "18:00", "to": "20:00", "fee": 3.9 },
    { "from": "20:00", "to": "22:00", "fee": 3.9 }
  ],
  "full": [
    { "day": 0, "from": "18:00" },
    { "day": 1, "from": "18:00" },
    { "day": 1, "from": "20:00" },
    { "day": 2, "from": "18:00" },
    { "day": 4, "from": "10:00" },
    { "day": 5, "from": "08:00" },
    { "day": 5, "from": "10:00" },
    { "day": 5, "from": "12:00" },
    { "day": 5, "from": "14:00" },
    { "day": 5, "from": "16:00" },
    { "day": 5, "from": "18:00" },
    { "day": 5, "from": "20:00" }
  ],
  "fewLeft": [
    { "day": 0, "from": "20:00" },
    { "day": 1, "from": "16:00" },
    { "day": 3, "from": "18:00" }
  ],
  "payment": {
    "testCards": [
      { "number": "4242 4242 4242 4242", "result": "ok", "note": "va a buon fine" },
      { "number": "4000 0000 0000 0002", "result": "declined", "note": "rifiutata dalla banca" }
    ],
    "otp": "123456",
    "phoneHint": "••• ••• ••89",
    "processingMs": 1200,
    "verifyingMs": 800
  }
};
