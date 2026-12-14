'use strict';
window.App = window.App || {};
{
  const { state } = App.store;

  /** Flattens nested children and drops the empty ones (`condition && h(...)`). */
  const toChildren = (children) => [children].flat(Infinity).filter((c) => c != null && c !== false);

  /** Small element factory: h('button', { class: 'btn', onclick }, 'Text'). */
  function h(tag, attrs = {}, ...children) {
    const el = document.createElement(tag);
    for (const [key, value] of Object.entries(attrs)) {
      if (value == null) continue;
      if (key.startsWith('on')) el.addEventListener(key.slice(2), value);
      else if (key in el && key !== 'list') el[key] = value;
      else if (value !== false) el.setAttribute(key, value === true ? '' : value);
    }
    el.append(...toChildren(children));
    return el;
  }

  /** Decorative symbol, hidden from assistive tech: the text next to it says the same. */
  const icon = (symbol) => h('span', { 'aria-hidden': 'true' }, picture(symbol));

  /** An .svg path becomes an image as tall as the text around it (css .art); any other symbol stays text. */
  const picture = (symbol) => (symbol.endsWith('.svg') ? h('img', { class: 'art', src: symbol, alt: '', decoding: 'sync' }) : symbol);

  /** Path of an interface icon, by file name. */
  const uiIcon = (name) => `assets/icons/interfaccia/${name}.svg`;

  /** Modal shell: a native <dialog> that also closes with a click on its backdrop. */
  const createDialog = (attrs) =>
    h('dialog', { ...attrs, onclick: (e) => { if (e.target === e.currentTarget) e.currentTarget.close(); } });

  /** Link to the catalogue, searching for query when there is one. */
  const searchHref = (query) => (query ? `#/catalogo?q=${encodeURIComponent(query)}` : '#/catalogo');

  /** Link to the catalogue, filtered by department and, when given, by one of its subcategories. */
  const departmentHref = (id, subId) => `#/catalogo?reparto=${id}${subId ? `&sotto=${subId}` : ''}`;

  /** Text lookup in content data by dotted path, with {placeholder} substitution. */
  function t(path, vars = {}) {
    const text = path.split('.').reduce((obj, k) => obj?.[k], state.data.content);
    if (typeof text !== 'string') return path; // visible marker for a missing key
    return text.replace(/\{(\w+)\}/g, (_, k) => vars[k] ?? '');
  }

  function money(n) {
    const { locale, currency } = state.data.content.format;
    return new Intl.NumberFormat(locale, { style: 'currency', currency }).format(n);
  }

  /**
   * Restores focus after a re-render. A stepper "−" disabled at 1 hands focus to its "+".
   * Dialogs pass { preventScroll: true }: they sit at the end of <body>, a plain focus() would scroll the page down.
   */
  function focusById(id, options) {
    let el = id ? document.getElementById(id) : null;
    if (el?.disabled) el = document.getElementById(id.replace(/-dec$/, '-inc'));
    el?.focus(options);
    return Boolean(el) && document.activeElement === el;
  }

  /** Fills static [data-text] / [data-label] hooks in index.html from content data. */
  function applyStaticText(root = document) {
    root.querySelectorAll('[data-text]').forEach((el) => (el.textContent = t(el.dataset.text)));
    root.querySelectorAll('[data-label]').forEach((el) => el.setAttribute('aria-label', t(el.dataset.label)));
  }

  /** Asks main.js to re-render the current screen, keeping focus on focusId. */
  const rerender = (focusId) =>
    document.dispatchEvent(new CustomEvent('app:rerender', { detail: { focusId } }));

  /**
   * Base for every UI web component (light DOM, so the shared CSS and focus-by-id keep working).
   * Properties are set first (h() does it), then render() returns the children; emit() fires a component event.
   */
  class AppElement extends HTMLElement {
    // elements written in index.html upgrade before the data loads; main.js updates them afterwards
    connectedCallback() { if (state.data) this.update(); }
    update() {
      this.replaceChildren(...toChildren(this.render()));
      if (this.isConnected) this.rendered?.(); // optional hook: children are in the page, sizes can be measured
    }
    /** Makes the component a labelled region; screens use their title. */
    setRegion(className, titleId = 'screen-title') {
      this.className = className;
      this.setAttribute('role', 'region');
      this.setAttribute('aria-labelledby', titleId);
    }
    emit(name, detail) { this.dispatchEvent(new CustomEvent(name, { detail })); }
  }

  App.dom = { h, t, icon, picture, uiIcon, money, toChildren, createDialog, searchHref, departmentHref, focusById, applyStaticText, rerender, AppElement };
}
