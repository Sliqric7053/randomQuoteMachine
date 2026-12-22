const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const source = fs.readFileSync(require('node:path').join(__dirname, '../javascripts/main.js'), 'utf8');

test('share text retains punctuation and the button recovers after failure', async () => {
  const form = {addEventListener(_, submit){this.submit = submit;}};
  const quote = {setAttribute(){}, append(...nodes){this.nodes = nodes;}};
  const button = {};
  let response = {ok:true,json:async()=>({value:'A & B #C "quotes"'})};
  vm.runInNewContext(source, {
    document: {getElementById:id=>({'form-container':form,'quote-area':quote,'generate-btn':button})[id],createElement:()=>({})},
    URL,fetch:async()=>response
  });
  const click = ()=>form.submit({preventDefault(){}});
  await click();
  assert.equal(new URL(quote.nodes[1].href).searchParams.get('text'),quote.textContent);
  assert.equal(button.disabled,false);
  response = {ok:false};
  await click();
  assert.equal(quote.textContent,'Could not load a quote. Try again.');
  assert.equal(button.disabled,false);
});
