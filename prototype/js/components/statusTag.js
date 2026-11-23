'use strict';
// <sc-status-tag> — styleguide 3.4 / PRE-05: symbol + text + colour, never colour alone.
{
  const { h, AppElement } = App.dom;
  const SYMBOLS = { ok: '✓', bought: '✓', soldout: '⊘', todo: '?' };

  customElements.define('sc-status-tag', class extends AppElement {
    kind = 'ok'; // ok | bought | soldout | todo
    text = '';

    render() {
      this.className = `tag tag--${this.kind}`;
      return [h('span', { 'aria-hidden': 'true' }, `${SYMBOLS[this.kind]} `), this.text];
    }
  });
}
