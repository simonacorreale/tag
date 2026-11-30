'use strict';
// <sc-notice> and <sc-empty-state> — styleguide 3.8 messages.
{
  const { h, AppElement } = App.dom;

  customElements.define('sc-notice', class extends AppElement {
    kind = 'info'; // info | warning
    text = '';

    render() {
      const warning = this.kind === 'warning';
      this.className = `notice${warning ? ' notice--warning' : ''}`;
      return [warning && h('span', { 'aria-hidden': 'true' }, '⚠ '), this.text];
    }
  });

  // one sentence, optionally one action: a link (actionHref) or a button that emits 'empty-action'
  customElements.define('sc-empty-state', class extends AppElement {
    text = '';
    actionLabel = '';
    actionHref = '';
    actionId = '';

    render() {
      this.className = 'empty';
      const action = this.actionHref
        ? h('a', { class: 'btn btn--primary', href: this.actionHref, id: this.actionId || null }, this.actionLabel)
        : h('button', { class: 'btn btn--primary', type: 'button', id: this.actionId || null, onclick: () => this.emit('empty-action') }, this.actionLabel);
      return [h('p', {}, this.text), this.actionLabel && action];
    }
  });
}
