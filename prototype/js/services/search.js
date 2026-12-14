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

  const FORMAT_CATEGORIES = {
    piccolo: 'Piccolo / Monodose (≤ 250 g/ml)',
    standard: 'Standard (250 g – 1 kg / 1 l)',
    grande: 'Grande / Scorta (> 1 kg o 1 l)',
    multipack: 'Multipack / Più pezzi',
    sfuso: 'Sfuso al peso',
  };

  /** Classifies a product's format into simplified, intuitive macro-categories. */
  function getFormatCategory(p) {
    const f = (p?.format || '').toLowerCase().trim();
    if (p?.loose || f.includes('sfus') || f === 'a pezzi') return 'sfuso';
    if (f.includes('pezzi') || f.includes('rotoli') || f.includes('bustine') || f.includes('pastiglie') || f.includes('uova') || f.includes('×')) {
      return 'multipack';
    }
    const m = f.match(/([\d,.]+)\s*(kg|g|l|ml)/);
    if (m) {
      let val = parseFloat(m[1].replace(',', '.'));
      const unit = m[2];
      if (unit === 'kg' || unit === 'l') val *= 1000;
      if (val <= 250) return 'piccolo';
      if (val <= 1000) return 'standard';
      return 'grande';
    }
    return 'standard';
  }

  /** COM-04/05: criteria = { brand, format, sort, loose } — empty values mean "not active". */
  function applyCriteria(list, { brand, format, sort, loose }) {
    let out = list.filter((p) => {
      if (brand && p.brand !== brand) return false;
      if (loose && !p.loose) return false;
      if (format) {
        // match exact format string (e.g. '1,5 l' in spec tests) OR macro-category (e.g. 'grande')
        if (p.format !== format && getFormatCategory(p) !== format) return false;
      }
      return true;
    });

    if (sort === 'priceAsc') out = [...out].sort((a, b) => a.price - b.price);
    else if (sort === 'priceDesc') out = [...out].sort((a, b) => b.price - a.price);
    else if (sort === 'unitAsc') out = [...out].sort((a, b) => a.unitPrice - b.unitPrice);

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

  App.search = { normalize, inDepartment, discount, groupResults, applyCriteria, transformList, getFormatCategory, FORMAT_CATEGORIES };
}
