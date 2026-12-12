'use strict';
// Pure logic for booking a delivery slot and for the card payment, which charges nothing (no DOM, no state: tested in tests/).
// Every function takes the config from data/delivery.js and the current time, so results are reproducible.
window.App = window.App || {};
{
  const DAY_MS = 24 * 60 * 60 * 1000;
  const toMinutes = (hm) => { const [h, m] = hm.split(':').map(Number); return h * 60 + m; };
  const minutesOfDay = (date) => date.getHours() * 60 + date.getMinutes();
  const startOfDay = (date) => new Date(date.getFullYear(), date.getMonth(), date.getDate());

  /** The bookable days: today plus daysAhead, as { offset, date }. */
  function days(now, cfg) {
    const today = startOfDay(now);
    return Array.from({ length: cfg.daysAhead + 1 }, (_, offset) => ({ offset, date: new Date(today.getTime() + offset * DAY_MS) }));
  }

  /**
   * Windows of one day with their status: past (starts too soon), full, few (last places) or open.
   * key identifies the slot across re-renders: "<offset>|<from>".
   */
  function slotsFor(offset, now, cfg) {
    const has = (list, w) => list.some((s) => s.day === offset && s.from === w.from);
    return cfg.windows.map((w) => {
      const tooSoon = offset === 0 && toMinutes(w.from) < minutesOfDay(now) + cfg.leadMinutes;
      const status = tooSoon ? 'past' : has(cfg.full, w) ? 'full' : has(cfg.fewLeft, w) ? 'few' : 'open';
      return { ...w, key: `${offset}|${w.from}`, offset, status, green: Boolean(w.green) };
    });
  }

  const bookable = (slot) => slot.status === 'open' || slot.status === 'few';

  /** Cheapest bookable fee of a day, or null when the day has no free window. */
  function dayFrom(offset, now, cfg) {
    const fees = slotsFor(offset, now, cfg).filter(bookable).map((s) => s.fee);
    return fees.length ? Math.min(...fees) : null;
  }

  /** "Il prima possibile" runs only inside its hours. */
  function expressAvailable(now, cfg) {
    const m = minutesOfDay(now);
    return m >= toMinutes(cfg.express.from) && m <= toMinutes(cfg.express.to);
  }

  // --- card payment (no real charge) ---
  const digits = (s) => String(s).replace(/\D/g, '');

  /** Luhn checksum, the check digit every real card number carries. */
  function luhn(number) {
    const d = digits(number);
    if (d.length < 13 || d.length > 19) return false;
    let sum = 0;
    for (let i = 0; i < d.length; i++) {
      let n = Number(d[d.length - 1 - i]);
      if (i % 2 === 1) { n *= 2; if (n > 9) n -= 9; }
      sum += n;
    }
    return sum % 10 === 0;
  }

  function cardBrand(number) {
    const d = digits(number);
    if (/^4/.test(d)) return 'Visa';
    if (/^(5[1-5]|2[2-7])/.test(d)) return 'Mastercard';
    if (/^3[47]/.test(d)) return 'American Express';
    return 'Carta';
  }

  /** "4242424242424242" → "4242 4242 4242 4242" (max 19 digits). */
  const formatCardNumber = (value) => digits(value).slice(0, 19).replace(/(\d{4})(?=\d)/g, '$1 ');

  /** "1228" → "12/28". */
  function formatExpiry(value) {
    const d = digits(value).slice(0, 4);
    return d.length > 2 ? `${d.slice(0, 2)}/${d.slice(2)}` : d;
  }

  /** Field errors as { field: errorKey }; empty object when the card can be sent. */
  function validateCard({ number, expiry, cvc, name }, now) {
    const errors = {};
    if (!digits(number)) errors.number = 'numberEmpty';
    else if (!luhn(number)) errors.number = 'numberInvalid';
    const [mm, yy] = expiry.split('/').map((p) => Number(p));
    if (!expiry.trim()) errors.expiry = 'expiryEmpty';
    else if (!/^\d{2}\/\d{2}$/.test(expiry.trim()) || mm < 1 || mm > 12) errors.expiry = 'expiryInvalid';
    else if (new Date(2000 + yy, mm, 1) <= now) errors.expiry = 'expiryPast'; // valid through the end of its month
    if (!/^\d{3,4}$/.test(cvc.trim())) errors.cvc = cvc.trim() ? 'cvcInvalid' : 'cvcEmpty';
    if (!name.trim()) errors.name = 'nameEmpty';
    return errors;
  }

  /** Outcome the fake bank gives for a card: a listed test card keeps its result, any other valid card goes through. */
  function cardResult(number, cfg) {
    const card = cfg.payment.testCards.find((c) => digits(c.number) === digits(number));
    return card ? card.result : 'ok';
  }

  App.delivery = { days, slotsFor, bookable, dayFrom, expressAvailable, luhn, cardBrand, formatCardNumber, formatExpiry, validateCard, cardResult, digits };
}
