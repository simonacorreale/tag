'use strict';
// <sc-toast> — styleguide 3.8 / STR-09: message with an optional action; emits 'toast-action'.
{
  const { h, AppElement } = App.dom;

  customElements.define('sc-toast', class extends AppElement {
    message = '';
    actionLabel = '';

    render() {
      this.className = 'toast';
      return [
        h('span', {}, this.message),
        this.actionLabel && h('button', {
          class: 'btn btn--link', type: 'button', id: 'toast-action',
          onclick: () => this.emit('toast-action'),
        }, this.actionLabel),
      ];
    }
  });
}
