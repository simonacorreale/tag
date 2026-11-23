'use strict';
// <sc-search-bar> — styleguide 4.2 / STR-03: emits 'search-submit' with the trimmed term.
{
  const { h, t, AppElement } = App.dom;

  customElements.define('sc-search-bar', class extends AppElement {
    query = '';

    render() {
      const input = h('input', {
        id: 'search-input', name: 'q', type: 'search',
        placeholder: t('catalog.searchPlaceholder'), autocomplete: 'off',
      });
      input.value = this.query;

      return h('form', {
        class: 'search', role: 'search',
        onsubmit: (e) => {
          e.preventDefault();
          this.emit('search-submit', new FormData(e.target).get('q').trim());
        },
      },
        h('label', { for: 'search-input' }, t('catalog.searchLabel')),
        h('div', { class: 'search__row' },
          input,
          h('button', { class: 'btn btn--primary', type: 'submit' }, t('catalog.searchSubmit')))
      );
    }
  });
}
