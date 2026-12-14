'use strict';
// <sc-criteria-panel> — styleguide 3.5 / STR-04 / PRE-11: collapsible criteria.
// Emits 'criteria-change' { key, value } and 'panel-toggle' (open: boolean).
{
  const { h, t, AppElement } = App.dom;

  customElements.define('sc-criteria-panel', class extends AppElement {
    criteria = { brand: '', format: '', sort: '' };
    brands = [];
    formats = [];
    open = false;

    render() {
      const anyBrand = ['', t('catalog.criteria.any')];
      const anyFormat = ['', t('catalog.criteria.anyFormat') || 'Tutti'];
      const select = (key, labelKey, choices) => h('div', { class: 'field' },
        h('label', { for: `crit-${key}` }, t(labelKey)),
        h('select', {
          id: `crit-${key}`,
          onchange: (e) => this.emit('criteria-change', { key, value: e.target.value }),
        }, choices.map(([value, label]) => h('option', { value, selected: this.criteria[key] === value }, label)))
      );

      const formatChoices = [
        anyFormat,
        ...this.formats.map((f) => (Array.isArray(f) ? f : [f, f])),
      ];

      const sortChoices = [
        ['', t('catalog.criteria.sortNone')],
        ['priceAsc', t('catalog.criteria.sortPriceAsc')],
        ['priceDesc', t('catalog.criteria.sortPriceDesc')],
        ['unitAsc', t('catalog.criteria.sortUnitAsc')],
      ];

      return h('details', {
        class: 'criteria', open: this.open,
        ontoggle: (e) => this.emit('panel-toggle', e.target.open),
      },
        h('summary', {}, t('catalog.criteria.title')),
        h('div', { class: 'criteria__fields' },
          select('brand', 'catalog.criteria.brand', [anyBrand, ...this.brands.map((v) => [v, v])]),
          select('format', 'catalog.criteria.format', formatChoices),
          select('sort', 'catalog.criteria.sort', sortChoices)
        )
      );
    }
  });
}
