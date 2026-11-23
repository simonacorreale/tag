'use strict';
// <sc-chip> — styleguide 3.5 / PRE-07: an active criterion; emits 'chip-remove'.
{
  const { h, AppElement } = App.dom;

  customElements.define('sc-chip', class extends AppElement {
    label = '';
    removeLabel = '';
    chipId = '';

    render() {
      return h('button', {
        class: 'chip', type: 'button', id: this.chipId,
        'aria-label': `${this.removeLabel}: ${this.label}`,
        onclick: () => this.emit('chip-remove'),
      }, this.label, h('span', { 'aria-hidden': 'true', class: 'chip__x' }, '×'));
    }
  });
}
