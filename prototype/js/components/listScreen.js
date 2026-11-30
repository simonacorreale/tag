'use strict';
// <sc-list-screen> — STR-02 / COM-02: the list turns into a cart using the household history.
{
  const { h, t, rerender, AppElement } = App.dom;
  const { state, addToCart, getProduct } = App.store;
  const { transformList } = App.search;
  const { announce } = App.announcer;

  let draft = '';
  let results = null;
  let error = false;

  customElements.define('sc-list-screen', class extends AppElement {
    render() {
      const { history, sampleList } = state.data.users.household;

      const submit = (e) => {
        e.preventDefault();
        const rows = transformList(draft, history);
        error = rows.length === 0;
        if (error) return rerender('list-input');
        results = rows.map((r) => {
          // sold-out history products can't be added: the item stays "da scegliere"
          const added = r.productId && addToCart(r.productId, r.qty);
          return added ? { ...r, product: getProduct(r.productId) } : { item: r.item, product: null };
        });
        const added = results.filter((r) => r.product).length;
        rerender('list-results-title'); // addToCart re-rendered before results existed
        announce(t('list.done', { added, toChoose: results.length - added }));
      };

      const textarea = h('textarea', {
        id: 'list-input', name: 'list', rows: 6,
        'aria-describedby': error ? 'list-hint list-error' : 'list-hint',
        'aria-invalid': error ? 'true' : null,
        oninput: (e) => (draft = e.target.value),
      });
      textarea.value = draft;

      this.className = 'screen';
      this.setAttribute('role', 'region');
      this.setAttribute('aria-labelledby', 'screen-title');

      const header = [
        h('h1', { id: 'screen-title', tabindex: '-1' }, t('list.title')),
        h('p', { class: 'lead' }, t('list.intro')),
      ];

      // the list uses the household history, so it needs the (simulated) account
      if (!state.user) {
        return [header, h('sc-empty-state', {
          text: t('auth.gateText'), actionLabel: t('auth.gateAction'), actionId: 'list-login',
          'onempty-action': () => document.querySelector('sc-account').openPanel(),
        })];
      }

      return [
        header,
        h('form', { class: 'list-form', onsubmit: submit, novalidate: true },
          h('label', { for: 'list-input' }, t('list.fieldLabel')),
          h('p', { class: 'hint', id: 'list-hint' }, t('list.fieldHint')),
          textarea,
          error && h('p', { class: 'field-error', id: 'list-error', role: 'alert' }, t('list.empty')),
          h('div', { class: 'button-row' },
            h('button', { class: 'btn btn--primary', type: 'submit', id: 'list-submit' }, t('list.submit')),
            h('button', {
              class: 'btn', type: 'button', id: 'list-sample',
              onclick: () => { draft = sampleList.join('\n'); error = false; rerender('list-input'); },
            }, t('list.useSample'))
          )
        ),
        results && h('section', { class: 'list-results', 'aria-labelledby': 'list-results-title' },
          h('h2', { id: 'list-results-title', tabindex: '-1' }, t('list.resultsTitle')),
          h('ul', { class: 'rows' }, results.map((r) => h('li', {}, h('sc-list-row', { result: r }))))
        ),
      ];
    }
  });

  function resetList() {
    draft = '';
    results = null;
    error = false;
  }

  App.listScreen = { resetList };
}
