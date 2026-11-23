'use strict';
window.App = window.App || {};
{
  const { state } = App.store;

  /** Small element factory: h('button', { class: 'btn', onclick }, 'Text'). */
  function h(tag, attrs = {}, ...children) {
    const el = document.createElement(tag);
    for (const [key, value] of Object.entries(attrs)) {
      if (value == null || value === false) continue;
      if (key.startsWith('on')) el.addEventListener(key.slice(2), value);
      else if (key in el && key !== 'list') el[key] = value;
      else el.setAttribute(key, value === true ? '' : value);
    }
    el.append(...children.flat().filter((c) => c != null && c !== false));
    return el;
  }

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

  /** Restores focus after a re-render. A stepper "−" disabled at 1 hands focus to its "+". */
  function focusById(id) {
    let el = id ? document.getElementById(id) : null;
    if (el?.disabled) el = document.getElementById(id.replace(/-dec$/, '-inc'));
    el?.focus();
    return Boolean(el);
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
      this.replaceChildren(...[this.render()].flat(Infinity).filter((c) => c != null && c !== false));
      if (this.isConnected) this.rendered?.(); // optional hook: children are in the page, sizes can be measured
    }
    emit(name, detail) { this.dispatchEvent(new CustomEvent(name, { detail })); }
  }

  App.dom = { h, t, money, focusById, applyStaticText, rerender, AppElement };
}
