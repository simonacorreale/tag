'use strict';
// <sc-login-screen> — styleguide 3.14 (requested 2026-12-12): one page to log in or to create an account.
// #/accedi: login · #/accedi?modo=registrazione: sign up. Once logged in, the customer goes back to the page they came from.
// Accounts live in memory (store.js): nothing leaves the page.
{
  const { h, t, icon, focusById, AppElement } = App.dom;
  const { state, login, register } = App.store;
  const { announce } = App.announcer;

  const LOADING_MS = 600; // a short wait, as on a real service
  const FIELDS = {
    login: [
      { name: 'email', type: 'email', autocomplete: 'email' },
      { name: 'password', type: 'password', autocomplete: 'current-password' },
    ],
    register: [
      { name: 'name', type: 'text', autocomplete: 'given-name' },
      { name: 'email', type: 'email', autocomplete: 'email' },
      { name: 'password', type: 'password', autocomplete: 'new-password', hint: 'passwordHint' },
    ],
  };

  // form state survives the re-render that follows every store change
  const emptyValues = () => ({ name: '', email: '', password: '' });
  let values = emptyValues();
  let errors = {};
  let loading = false;
  let lastMode = null;
  let returnTo = '#/';

  const isLogin = (hash) => hash.startsWith('#/accedi');
  window.addEventListener('hashchange', (e) => {
    const from = new URL(e.oldURL).hash || '#/';
    if (isLogin(location.hash) && !isLogin(from)) {
      returnTo = from;
      values = emptyValues();
      errors = {};
    }
  });

  customElements.define('sc-login-screen', class extends AppElement {
    params = {};

    render() {
      if (this.params.next) {
        returnTo = decodeURIComponent(this.params.next);
      }
      if (state.user) {
        location.replace(returnTo); // logged in: back to where the customer was
        return null;
      }
      const mode = this.params.modo === 'registrazione' ? 'register' : 'login';
      if (mode !== lastMode) { errors = {}; lastMode = mode; }
      this.setRegion('screen screen--sheet login');

      const fromCheckout = returnTo.includes('cassa') || this.params.next?.includes('cassa');

      return [
        fromCheckout && h('sc-notice', {
          kind: 'info',
          text: 'Per prenotare la consegna e confermare la spesa, crea un account o accedi.',
        }),
        h('h1', { id: 'screen-title', tabindex: '-1' }, t(`auth.${mode}.title`)),
        h('p', { class: 'lead' }, t(`auth.${mode}.intro`)),
        h('nav', { class: 'login__tabs', 'aria-label': t('auth.modesLabel') },
          this.renderTab('#/accedi', 'login', mode),
          this.renderTab('#/accedi?modo=registrazione', 'register', mode)),
        h('form', { class: 'login__form', novalidate: true, onsubmit: (e) => this.submit(e, mode), 'aria-busy': loading ? 'true' : null },
          FIELDS[mode].map((field) => this.renderField(field)),
          h('button', { class: 'btn btn--primary', type: 'submit', id: 'login-submit', disabled: loading },
            t(`auth.${mode}.${loading ? 'loading' : 'submit'}`))),
      ];
    }

    renderTab(href, key, mode) {
      const nextQuery = this.params.next ? `${href.includes('?') ? '&' : '?'}next=${encodeURIComponent(this.params.next)}` : '';
      return h('a', { class: 'login__tab', href: `${href}${nextQuery}`, id: `login-tab-${key}`, 'aria-current': key === mode ? 'page' : null }, t(`auth.${key}.tab`));
    }

    renderField({ name, hint, ...attrs }) {
      const id = `login-${name}`;
      const error = errors[name];
      const input = h('input', {
        id, name, ...attrs, required: true, disabled: loading,
        'aria-invalid': error ? 'true' : null,
        'aria-describedby': [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(' ') || null,
        oninput: (e) => { values[name] = e.target.value; },
      });
      input.value = values[name];
      return h('div', { class: 'field' },
        h('label', { for: id }, t(`auth.fields.${name}`)),
        input,
        hint && h('p', { class: 'hint', id: `${id}-hint` }, t(`auth.${hint}`)),
        error && h('p', { class: 'field-error', id: `${id}-error`, role: 'alert' }, icon('⚠ '), t(`auth.errors.${error}`)));
    }

    submit(e, mode) {
      e.preventDefault();
      // read the form, not only the typed values: password managers may fill it without an input event
      values = { ...values, ...Object.fromEntries(new FormData(e.target)) };
      loading = true;
      errors = {};
      this.update();
      setTimeout(() => {
        loading = false;
        errors = (mode === 'register' ? register : login)(values); // success re-renders the app, which leaves this page
        const [firstError] = Object.keys(errors);
        if (firstError) {
          // the customer may have left the page during the wait: update the one on screen, if any
          document.querySelector('sc-login-screen')?.update();
          focusById(`login-${firstError}`);
          return;
        }
        values = emptyValues();
        announce(t(`auth.${mode}.done`, { name: state.user.name }));
      }, LOADING_MS);
    }
  });
}
