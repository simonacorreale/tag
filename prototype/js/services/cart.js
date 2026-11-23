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

  App.cart = { estimateLoose, linePrice, cartTotal };
}
