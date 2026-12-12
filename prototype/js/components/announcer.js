'use strict';
// STR-09 / COM-12: messages announced to assistive tech without moving focus.
{
  const { h, t, focusById } = App.dom;
  let timer;

  /** Visible <sc-toast>, optionally with an action (e.g. Annulla). */
  function announce(message, action) {
    const region = document.getElementById('toast');
    clearTimeout(timer);
    region.replaceChildren(h('sc-toast', {
      message,
      actionLabel: action ? action.label ?? t('cart.undo') : '',
      'ontoast-action': () => { action.run(); region.replaceChildren(); },
    }));
    // toasts with an action stay longer so keyboard users can reach them
    timer = setTimeout(() => region.replaceChildren(), action ? 8000 : 4000);
  }

  /** "Product removed" with an undo that puts the row back and returns focus to it (COM-08). */
  function announceRemoval({ id, name }, undo) {
    announce(t('cart.removed', { name }), {
      run: () => { undo(); focusById(`remove-${id}`); announce(t('cart.restored', { name })); },
    });
  }

  /** Screen-reader-only status (quantity estimates, result counts). */
  function say(message) {
    const region = document.getElementById('sr-status');
    region.textContent = '';
    requestAnimationFrame(() => (region.textContent = message));
  }

  App.announcer = { announce, announceRemoval, say };
}
