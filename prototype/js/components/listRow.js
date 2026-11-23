'use strict';
// <sc-list-row> — STR-02: one list item and what it became (added product or "da scegliere" + search link).
{
  const { h, t, AppElement } = App.dom;

  customElements.define('sc-list-row', class extends AppElement {
    result = null; // { item, product | null }

    render() {
      const { item, product } = this.result;
      this.className = 'row';
      return [
        h('span', { class: 'row__name' }, item),
        product
          ? h('sc-status-tag', { kind: 'ok', text: `${t('list.added')}: ${product.name}` })
          : h('span', { class: 'row__todo' },
              h('sc-status-tag', { kind: 'todo', text: t('list.toChoose') }),
              h('a', { class: 'btn btn--link', href: `#/catalogo?q=${encodeURIComponent(item)}` },
                `${t('list.chooseLink')} «${item}»`)),
      ];
    }
  });
}
