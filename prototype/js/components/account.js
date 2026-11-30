'use strict';
// <sc-account> — styleguide 3.14: login funnel in the header (email → password → done), then the account menu.
// Simulated: credentials are checked against data/users.js, nothing leaves the page.
{
  const { h, t, AppElement } = App.dom;
  const { state, checkEmail, login, logout } = App.store;
  const { announce } = App.announcer;

  const LOADING_MS = 600; // simulated network wait, so the loading state can be seen
  // funnel state survives the header re-rendering on every app render
  let open = false;
  let step = 'email'; // email | password
  let email = '';
  let error = null;
  let loading = false;

  const focus = (id) => document.getElementById(id)?.focus();

  customElements.define('sc-account', class extends AppElement {
    /** Opens the funnel from elsewhere (e.g. the list gate). */
    openPanel() {
      open = true;
      this.update();
      focus(step === 'email' ? 'login-email' : 'login-password');
    }

    close() {
      open = false;
      error = null;
      this.update();
      focus('account-toggle');
    }

    render() {
      this.className = 'account';
      return state.user ? this.renderMenu() : this.renderFunnel();
    }

    renderMenu() {
      return h('details', { class: 'account__details' },
        h('summary', { class: 'btn account__toggle', id: 'account-toggle', 'aria-label': `${t('auth.accountMenu')}: ${state.user.name}` },
          h('span', { class: 'account__avatar', 'aria-hidden': 'true' }, state.user.name[0]),
          h('span', { class: 'account__greeting', 'aria-hidden': 'true' }, t('auth.greeting', { name: state.user.name }))),
        h('div', { class: 'account__panel' },
          h('p', { class: 'account__name' }, state.user.name),
          h('p', { class: 'account__email' }, state.user.email),
          h('button', {
            class: 'btn', type: 'button', id: 'logout',
            onclick: () => {
              logout(); // re-renders the header in the logged-out state
              App.listScreen.resetList();
              focus('account-toggle');
              announce(t('auth.loggedOut'));
            },
          }, t('auth.logout'))));
    }

    renderFunnel() {
      const { account } = state.data.users;
      const errorId = 'login-error';
      const field = (id, name, type, label, value, autocomplete) => {
        const input = h('input', {
          id, name, type, autocomplete, required: true,
          'aria-invalid': error ? 'true' : null,
          'aria-describedby': error ? errorId : null,
        });
        input.value = value;
        return h('div', { class: 'field' }, h('label', { for: id }, label), input);
      };
      const errorMsg = () => error && h('p', { class: 'field-error', id: errorId, role: 'alert' }, t(`auth.errors.${error}`));

      const submitEmail = (e) => {
        e.preventDefault();
        email = new FormData(e.target).get('email').trim();
        error = checkEmail(email);
        if (!error) step = 'password';
        this.update();
        focus(error ? 'login-email' : 'login-password');
      };

      const submitPassword = (e) => {
        e.preventDefault();
        const password = new FormData(e.target).get('password');
        loading = true;
        error = null;
        this.update();
        setTimeout(() => {
          loading = false;
          const result = login(email, password); // success re-renders the whole app, header included
          if (result) {
            error = result;
            this.update();
            focus('login-password');
            return;
          }
          open = false;
          step = 'email';
          email = '';
          focus('account-toggle');
          announce(t('auth.welcome', { name: state.user.name }));
        }, LOADING_MS);
      };

      const panel = h('div', {
        class: 'account__panel account__panel--login', role: 'dialog', 'aria-labelledby': 'login-title',
        onkeydown: (e) => { if (e.key === 'Escape') this.close(); },
      },
        h('div', { class: 'account__head' },
          h('p', { class: 'account__step' }, t('auth.step', { n: step === 'email' ? 1 : 2 })),
          h('button', { class: 'btn btn--icon', type: 'button', id: 'login-close', 'aria-label': t('auth.close'), onclick: () => this.close() },
            h('span', { 'aria-hidden': 'true' }, '×'))),
        step === 'email'
          ? h('form', { class: 'account__form', novalidate: true, onsubmit: submitEmail },
              h('h2', { id: 'login-title' }, t('auth.emailTitle')),
              field('login-email', 'email', 'email', t('auth.emailLabel'), email, 'email'),
              errorMsg(),
              h('button', { class: 'btn btn--primary', type: 'submit', id: 'login-continue' }, t('auth.continue')))
          : h('form', { class: 'account__form', novalidate: true, onsubmit: submitPassword, 'aria-busy': loading ? 'true' : null },
              h('h2', { id: 'login-title' }, t('auth.passwordTitle')),
              h('p', { class: 'account__email' }, email, ' · ',
                h('button', {
                  class: 'btn btn--link', type: 'button', id: 'login-change',
                  onclick: () => { step = 'email'; error = null; this.update(); focus('login-email'); },
                }, t('auth.changeEmail'))),
              field('login-password', 'password', 'password', t('auth.passwordLabel'), '', 'current-password'),
              errorMsg(),
              h('button', { class: 'btn btn--primary', type: 'submit', id: 'login-submit', disabled: loading },
                loading ? t('auth.loading') : t('auth.submit'))),
        h('p', { class: 'account__demo' }, t('auth.demoHint', { email: account.email, password: account.password })));

      return h('details', {
        class: 'account__details', open,
        ontoggle: (e) => { open = e.target.open; },
      },
        h('summary', { class: 'btn btn--primary account__toggle', id: 'account-toggle' },
          h('span', { 'aria-hidden': 'true' }, '👤'), t('auth.login')),
        panel);
    }
  });
}
