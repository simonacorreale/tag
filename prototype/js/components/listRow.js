'use strict';
// <sc-list-row> — STR-02: one list item and what it became (added product or "da scegliere" + search link).
{
  const { h, t, searchHref, AppElement } = App.dom;

  customElements.define('sc-list-row', class extends AppElement {
    result = null; // { item, product | null }

    render() {
      const { item, product } = this.result;
      this.className = 'row' + (product ? '' : ' row--missing');

      if (product) {
        return [
          h('span', { class: 'row__name' }, item),
          h('sc-status-tag', { kind: 'ok', text: `${t('list.added')}: ${product.name}` }),
        ];
      }

      return [
        h('div', { class: 'row__main' },
          h('div', { class: 'row__header-line' },
            h('span', { class: 'row__name' }, item),
            h('sc-status-tag', { kind: 'todo', text: t('list.toChoose') })),
          h('div', { class: 'row__missing-box' },
            h('p', { class: 'row__missing-hint' },
              'Alimento non presente nella lista automatica. Se nessuna alternativa viene selezionata, puoi procedere con la rimozione del prodotto.'),
            h('div', { class: 'row__missing-actions' },
              h('button', {
                class: 'btn btn--outline btn--sm',
                type: 'button',
                id: `alt-item-${item.replace(/\s+/g, '-')}`,
                onclick: () => {
                  const picker = document.querySelector('sc-substitute-picker');
                  if (picker) {
                    picker.openForList(item, {
                      opener: `alt-item-${item.replace(/\s+/g, '-')}`,
                      onChoose: (chosenProduct) => {
                        this.dispatchEvent(new CustomEvent('list-item-resolved', {
                          bubbles: true,
                          detail: { item, product: chosenProduct },
                        }));
                      },
                      onRemove: () => {
                        this.dispatchEvent(new CustomEvent('list-remove-item', {
                          bubbles: true,
                          detail: { item },
                        }));
                      },
                    });
                  }
                },
              }, `Cerca alternativa «${item}»`),
              h('button', {
                class: 'btn btn--remove-action btn--sm',
                type: 'button',
                id: `remove-item-${item.replace(/\s+/g, '-')}`,
                onclick: () => this.dispatchEvent(new CustomEvent('list-remove-item', { bubbles: true, detail: { item } })),
              }, 'Procedi con la rimozione del prodotto')))),
      ];
    }
  });
}
