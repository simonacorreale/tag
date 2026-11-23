'use strict';
// <sc-test-tool> — styleguide 3.9 / STR-10 / COM-10 / PRE-12: visibly separated test command.
{
  const { h, t, AppElement } = App.dom;
  const { simulateSoldOut } = App.store;
  const { announce } = App.announcer;

  customElements.define('sc-test-tool', class extends AppElement {
    render() {
      this.className = 'testtool';
      this.setAttribute('role', 'complementary');
      this.setAttribute('aria-labelledby', 'testtool-label');
      return [
        h('p', { class: 'testtool__label', id: 'testtool-label' }, t('cart.testTool.label')),
        h('p', { class: 'testtool__desc' }, t('cart.testTool.description')),
        h('button', {
          class: 'btn', type: 'button', id: 'simulate',
          onclick: () => {
            const p = simulateSoldOut();
            announce(p ? t('cart.testTool.done', { name: p.name }) : t('cart.testTool.nothing'));
          },
        }, t('cart.testTool.action')),
      ];
    }
  });
}
