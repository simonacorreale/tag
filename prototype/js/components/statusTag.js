'use strict';
// <sc-status-tag> — styleguide 3.4 / PRE-05: symbol + text + colour, never colour alone.
{
  const { h, icon, AppElement } = App.dom;
  const SYMBOLS = { ok: '✓', bought: '✓', soldout: '⊘', todo: '?', promo: '↓' };

  customElements.define('sc-status-tag', class extends AppElement {
    kind = 'ok'; // ok | bought | soldout | todo | promo
    text = '';

    render() {
      this.className = `tag tag--${this.kind}`;
      return [icon(`${SYMBOLS[this.kind]} `), this.text];
    }
  });
}
