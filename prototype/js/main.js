'use strict';
// App entry: reads data, routes between screen components (COM-01), re-renders on state change.
{
  const { h, t, applyStaticText, focusById } = App.dom;
  const { subscribe, loadData } = App.store;

  const ROUTES = {
    home: { tag: 'sc-home-screen', nav: 'home' },
    lista: { tag: 'sc-list-screen', nav: 'list' },
    catalogo: { tag: 'sc-catalog-screen', nav: 'catalog' },
    accedi: { tag: 'sc-login-screen', nav: 'login' },
    cassa: { tag: 'sc-checkout-screen', nav: 'checkout' },
    riepilogo: { tag: 'sc-summary-screen', nav: 'checkout' },
    faq: { tag: 'sc-faq-screen', nav: 'faq' },
  };

  const view = document.getElementById('view');
  const topbar = document.querySelector('sc-topbar');
  const footer = document.querySelector('sc-footer');
  const cartDrawer = document.querySelector('sc-cart-drawer');

  // the top bar is sticky: its height (it changes with the phone menu and the viewport) feeds --topbar-h for CSS
  new ResizeObserver(() => document.documentElement.style.setProperty('--topbar-h', `${topbar.offsetHeight}px`)).observe(topbar);

  function currentRoute() {
    const [path, query] = location.hash.replace(/^#\/?/, '').split('?');
    const name = ROUTES[path] ? path : 'home';
    return { name, params: Object.fromEntries(new URLSearchParams(query)) };
  }

  // the cart is a drawer (3.17), not a screen: old #/carrello links open it over the home
  function openCartRoute() {
    if (location.hash.replace(/^#\/?/, '').split('?')[0] !== 'carrello') return false;
    history.replaceState(null, '', `${location.href.split('#')[0]}#/`);
    render();
    cartDrawer.open('nav-cart-pill');
    return true;
  }

  /** focus: 'heading' after navigation, an element id to restore, or null (keep current). */
  function render(focus = null) {
    const { name, params } = currentRoute();
    const { tag, nav } = ROUTES[name];
    const keepId = focus ?? document.activeElement?.id;
    view.replaceChildren(h(tag, { params }));
    topbar.active = nav; // STR-01 / PRE-02
    topbar.params = params;
    topbar.update();
    footer.active = nav;
    footer.update();
    // "Cerca prodotto" links (?cerca=1) land straight in the search field
    if (focus === 'heading') focusById(params.cerca ? 'search-input' : 'screen-title');
    else focusById(keepId);
    document.title = `${t(`nav.${nav}`)} · ${t('app.title')}`;
  }

  try {
    loadData();
  } catch (err) {
    console.error(err);
    // content data may be what failed, so the error text lives in index.html
    view.replaceChildren(h('p', { class: 'state state--error', role: 'alert' }, view.dataset.error));
    throw err;
  }
  applyStaticText();
  subscribe(() => render());
  document.addEventListener('app:rerender', (e) => render(e.detail?.focusId));
  window.addEventListener('hashchange', () => openCartRoute() || render('heading'));
  openCartRoute() || render();
}
