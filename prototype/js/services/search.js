'use strict';
// COM-02, COM-03, COM-04, COM-05 — pure logic, no DOM.
window.App = window.App || {};
{
  const normalize = (s) =>
    s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim();

  /**
   * Products of a department, or of one of its subcategories.
   * "Promozioni" and "Top seller" collect products of every department: `only` names the product field that must be set.
   */
  const inDepartment = (product, dept, subId = '') =>
    (dept.only ? Boolean(product[dept.only]) : product.department === dept.id && (!subId || product.subcategory === subId));

  /** Whole-number discount of a product on offer. */
  const discount = (product) => Math.round((1 - product.price / product.oldPrice) * 100);

  /** COM-03: split matches into Già comprati / Il prodotto / Contiene la parola, in that order. */
  function groupResults(products, term, boughtIds) {
    const q = normalize(term);
    const groups = { bought: [], product: [], contains: [] };
    if (!q) return groups;
    for (const p of products) {
      const isType = normalize(p.type) === q || normalize(p.typePlural) === q;
      const hasWord = normalize(`${p.name} ${p.brand}`).includes(q);
      if (!isType && !hasWord) continue;
      if (boughtIds.has(p.id)) groups.bought.push(p);
      else if (isType) groups.product.push(p);
      else groups.contains.push(p);
    }
    return groups;
  }

  /** COM-04/05: criteria = { brand, format, sort, loose } — empty values mean "not active". */
  function applyCriteria(list, { brand, format, sort, loose }) {
    let out = list.filter((p) => (!brand || p.brand === brand) && (!format || p.format === format) && (!loose || p.loose));
    if (sort === 'unitAsc') out = [...out].sort((a, b) => a.unitPrice - b.unitPrice);
    return out;
  }

  /** COM-02: each list line → last-bought product, or "da scegliere". */
  function transformList(text, history) {
    const byItem = new Map(history.map((h) => [normalize(h.listItem), h]));
    return text
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean)
      .map((item) => {
        const match = byItem.get(normalize(item));
        return match ? { item, productId: match.productId, qty: match.qty } : { item, productId: null };
      });
  }

  App.search = { normalize, inDepartment, discount, groupResults, applyCriteria, transformList };
}
