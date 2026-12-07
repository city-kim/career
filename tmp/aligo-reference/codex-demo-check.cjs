const assert = require('node:assert/strict');
const { spawn } = require('node:child_process');
const { mkdtempSync, readFileSync } = require('node:fs');
const { createServer } = require('node:http');
const { tmpdir } = require('node:os');
const { join } = require('node:path');
const profile = mkdtempSync(join(tmpdir(), 'aligo-chrome-'));
const server = createServer((req, res) => {
  const file = req.url.slice(1);
  if (!/^[\w.-]+\.(html|js|css)$/.test(file)) return res.writeHead(404).end();
  const type = { html: 'text/html', js: 'text/javascript', css: 'text/css' }[file.split('.').at(-1)];
  res.writeHead(200, { 'Content-Type': type + '; charset=utf-8' });
  res.end(readFileSync(join(__dirname, '..', 'aligo-template-demo', file)));
});
const chrome = spawn('C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe', [
  '--headless', '--disable-gpu', '--disable-extensions', '--no-first-run',
  '--user-data-dir=' + profile, '--remote-debugging-pipe', 'about:blank'
], { stdio: ['ignore', 'ignore', 'inherit', 'pipe', 'pipe'] });

async function run() {
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  let sequence = 0;
  let sessionId;
  const pending = new Map();
  let buffer = '';
  chrome.stdio[4].setEncoding('utf8');
  chrome.stdio[4].on('data', data => {
    buffer += data;
    let boundary;
    while ((boundary = buffer.indexOf('\0')) >= 0) {
      const result = JSON.parse(buffer.slice(0, boundary));
      buffer = buffer.slice(boundary + 1);
      if (result.id) pending.get(result.id)?.(result);
    }
  });
  function send(method, params = {}) {
    const id = ++sequence;
    chrome.stdio[3].write(JSON.stringify({ id, method, params, sessionId }) + '\0');
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => reject(new Error(method + ' timed out')), 8000);
      pending.set(id, result => { clearTimeout(timer); pending.delete(id); resolve(result); });
    });
  }
  const targets = await send('Target.getTargets');
  const page = targets.result.targetInfos.find(target => target.type === 'page');
  sessionId = (await send('Target.attachToTarget', { targetId: page.targetId, flatten: true })).result.sessionId;
  async function evaluate(expression) {
    const response = await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true });
    if (response.result.exceptionDetails) throw Error(JSON.stringify(response.result.exceptionDetails));
    return response.result.result.value;
  }
  async function move(page, selector) {
    await send('Page.navigate', { url: 'http://127.0.0.1:' + server.address().port + '/' + page });
    for (let i = 0; i < 30; i++) {
      if (await evaluate('Boolean(document.querySelector(' + JSON.stringify(selector) + '))')) return;
      await new Promise(resolve => setTimeout(resolve, 150));
    }
    throw Error('Page not ready: ' + page);
  }

  await move('index.html', '.preview-message');
  console.log('Registration loaded');
  assert.equal(await evaluate("document.querySelector('.preview-title strong').textContent"), '주문이 완료 되었어요!');
  assert(await evaluate(String.raw`(async () => {
    form.querySelector('[name=emphasis][value=IMAGE]').click();
    if (byId('image-fields').hidden || !byId('text-fields').hidden) return false;
    const canvas = document.createElement('canvas');
    canvas.width = 160;
    canvas.height = 65;
    canvas.getContext('2d').fillRect(0, 0, 160, 65);
    const bytes = Uint8Array.from(atob(canvas.toDataURL().split(',')[1]), char => char.charCodeAt(0));
    const transfer = new DataTransfer();
    transfer.items.add(new File([bytes], 'test.png', { type:'image/png' }));
    const file = byId('image-file');
    file.files = transfer.files;
    file.dispatchEvent(new Event('change', { bubbles:true }));
    for (let i = 0; i < 50 && !document.querySelector('.preview-image'); i++) await new Promise(resolve => setTimeout(resolve, 25));
    const image = document.querySelector('.preview-image');
    if (!image) return false;
    await image.decode();
    byId('template-name').value = '이미지 등록 테스트';
    byId('registration').requestSubmit();
    return image.naturalWidth === 800 && image.naturalHeight === 400 && loadSavedTemplates().some(item => item.name === '이미지 등록 테스트');
  })()`));

  await move('send.html', '#recipient-rows input');
  console.log('Send loaded');
  assert(await evaluate(String.raw`(() => {
    const transfer = new DataTransfer();
    transfer.setData('text/plain', '휴대폰번호\\t제품명\\t송장번호\\t택배사\\r\\n01012345678\\t상품 A\\t000123\\t택배 A\\r\\n1012345679\\t"상품\\nB"\\t000124\\t택배 B\\r\\n');
    cellInput(0, 0).dispatchEvent(new ClipboardEvent('paste', { clipboardData:transfer, bubbles:true, cancelable:true }));
    return rows.length === 2
      && rows[1][0] === '01012345679'
      && rows[1][1] === '상품\\nB'
      && rows[0][2] === '000123'
      && getResults().valid.length === 2
      && byId('preview').textContent.includes('상품 A');
  })()`));
  assert(await evaluate(String.raw`(() => {
    const transfer = new DataTransfer();
    transfer.setData('text/plain', '직접 입력\\t00120\\t새 택배사');
    cellInput(1, 1).dispatchEvent(new ClipboardEvent('paste', { clipboardData:transfer, bubbles:true, cancelable:true }));
    if (rows[1][0] !== '01012345679' || rows[1][1] !== '직접 입력' || rows[1][2] !== '00120') return false;
    const field = cellInput(1, 0);
    field.value = '123';
    field.dispatchEvent(new Event('input', { bubbles:true }));
    form.requestSubmit();
    if (!byId('detail-dialog').open || !byId('detail-content').textContent.includes('2행')) return false;
    byId('detail-dialog').close();
    field.value = '010-1234-5679';
    field.dispatchEvent(new Event('input', { bubbles:true }));
    form.requestSubmit();
    return byId('detail-dialog').open && byId('detail-content').textContent.includes('2건');
  })()`));
  assert(await evaluate(String.raw`(() => {
    byId('detail-dialog').close();
    const option = [...byId('template').options].find(option => option.text === '이미지 등록 테스트');
    byId('template').value = option.value;
    byId('template').dispatchEvent(new Event('change', { bubbles:true }));
    return Boolean(document.querySelector('.preview-image')) && rows[1][1] === '직접 입력';
  })()`));
  await send('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 1, mobile: true });
  assert(await evaluate('document.documentElement.scrollWidth === innerWidth'));
  console.log('PASS: registration image, saved template, Excel paste, offset paste, validation, simulated send and mobile overflow');
}

run().catch(error => { console.error(error); process.exitCode = 1; }).finally(() => { chrome.kill(); setTimeout(() => process.exit(process.exitCode || 0), 100); });

