'use strict';
// <sc-account> — styleguide 3.14: "Accedi" in the header opens the login page; once logged in it becomes the account menu.
{
  const { h, t, icon, uiIcon, focusById, AppElement } = App.dom;
  const { state, logout } = App.store;
  const { announce } = App.announcer;

  customElements.define('sc-account', class extends AppElement {
    render() {
      this.className = 'account';
      return state.user ? this.renderMenu() : this.renderLogin();
    }

    renderLogin() {
      return h('a', { class: 'btn btn--primary account__toggle', id: 'account-toggle', href: '#/accedi' }, icon(uiIcon('persona')), t('auth.login.tab'));
    }

    renderMenu() {
      const { name, email } = state.user;
      return h('details', { class: 'account__details' },
        h('summary', { class: 'btn account__toggle', id: 'account-toggle', 'aria-label': `${t('auth.accountMenu')}: ${name}` },
          h('span', { class: 'account__avatar', 'aria-hidden': 'true' }, name[0].toUpperCase()),
          h('span', { class: 'account__greeting', 'aria-hidden': 'true' }, t('auth.greeting', { name }))),
        h('div', { class: 'account__panel' },
          h('p', { class: 'account__name' }, name),
          h('p', { class: 'account__email' }, email),
          h('button', {
            class: 'btn', type: 'button', id: 'logout',
            onclick: () => {
              App.listScreen.resetList();
              logout(); // re-renders the header in the logged-out state
              focusById('account-toggle');
              announce(t('auth.loggedOut'));
            },
          }, t('auth.logout'))));
    }
  });
}
