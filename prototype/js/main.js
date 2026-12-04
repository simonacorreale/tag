'use strict';
// App entry: reads data, routes between screen components (COM-01), re-renders on state change.
{
  const { h, t, applyStaticText, focusById } = App.dom;
  const { state, subscribe, loadData } = App.store;

  const ROUTES = {
    home: { tag: 'sc-home-screen', nav: 'home' },
    lista: { tag: 'sc-list-screen', nav: 'list' },
    catalogo: { tag: 'sc-catalog-screen', nav: 'catalog' },
    carrello: { tag: 'sc-cart-screen', nav: 'cart', auth: true },
    riepilogo: { tag: 'sc-summary-screen', nav: 'cart', auth: true },
  };

  const view = document.getElementById('view');
  const topbar = document.querySelector('sc-topbar');

  function currentRoute() {
    const [path, query] = location.hash.replace(/^#\/?/, '').split('?');
    // the cart screens need a logged-in user: otherwise (or after logout) fall back to home
    const allowed = ROUTES[path] && (!ROUTES[path].auth || state.user);
    if (ROUTES[path] && !allowed) history.replaceState(null, '', '#/');
    const name = allowed ? path : 'home';
    return { name, params: Object.fromEntries(new URLSearchParams(query)) };
  }

  /** focus: 'heading' after navigation, an element id to restore, or null (keep current). */
  function render(focus = null) {
    const { name, params } = currentRoute();
    const { tag, nav } = ROUTES[name];
    const keepId = focus ?? document.activeElement?.id;
    view.replaceChildren(h(tag, { params }));
    topbar.active = nav; // STR-01 / PRE-02
    topbar.update();
    if (focus === 'heading') document.getElementById('screen-title')?.focus();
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
  window.addEventListener('hashchange', () => render('heading'));
  render();
}
