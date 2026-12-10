'use strict';
// COM-07, COM-09 — pure pricing logic, no DOM.
window.App = window.App || {};
{
  const round2 = (n) => Math.round(n * 100) / 100;

  /** COM-07: loose produce is ordered in pieces; weight and price are estimates. */
  function estimateLoose(product, pieces) {
    const grams = pieces * product.avgWeightG;
    return { grams, price: round2((grams / 1000) * product.unitPrice) };
  }

  const linePrice = (product, qty) =>
    product.loose ? estimateLoose(product, qty).price : round2(product.price * qty);

  /** COM-09: sum of available lines; sold-out lines are excluded. */
  const cartTotal = (lines) =>
    round2(lines.filter((l) => !l.soldOut).reduce((sum, l) => sum + linePrice(l.product, l.qty), 0));

  const TYPE_WORDS = (p) => new Set([p.type, p.typePlural].flatMap((w) => w.toLowerCase().split(/\s+/)));
  const words = (p) => p.name.toLowerCase().split(/[\s'’]+/).filter((w) => w.length > 2 && !TYPE_WORDS(p).has(w));

  /**
   * Replacements for a sold-out product: available products of the same type, best first —
   * same name · more words in common · another brand (requested 2026-12-10) · bought before · closest price per kg/l. At most `max`.
   * When some share a word of the name ("lavatrice"), the others are left out (no dish soap for the washing machine).
   */
  function substitutes(product, products, { isSoldOut, bought = new Set(), max = 4 }) {
    const own = new Set(words(product));
    const scored = products
      .filter((p) => p.id !== product.id && p.type === product.type && !isSoldOut(p))
      .map((p) => ({
        p,
        sameName: p.name === product.name,
        common: words(p).filter((w) => own.has(w)).length,
        otherBrand: p.brand !== product.brand,
        bought: bought.has(p.id),
        gap: Math.abs(p.unitPrice - product.unitPrice),
      }));
    const related = scored.some((c) => c.sameName || c.common > 0);
    return scored
      .filter((c) => !related || c.sameName || c.common > 0)
      .sort((a, b) => (b.sameName - a.sameName) || (b.common - a.common) || (b.otherBrand - a.otherBrand) || (b.bought - a.bought) || (a.gap - b.gap))
      .slice(0, max)
      .map((c) => c.p);
  }

  /** Quantity carried over to the replacement: same pieces/packs when both are sold the same way, otherwise 1. */
  const carriedQty = (from, to, qty) => (from.loose === to.loose ? qty : 1);

  App.cart = { estimateLoose, linePrice, cartTotal, substitutes, carriedQty };
}
