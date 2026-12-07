const { spawnSync } = require('node:child_process');
const { mkdtempSync, readFileSync, writeFileSync } = require('node:fs');
const { tmpdir } = require('node:os');
const { join } = require('node:path');
const { pathToFileURL } = require('node:url');
const tests = [...readFileSync(join(__dirname, 'codex-demo-check.cjs'), 'utf8').matchAll(/evaluate\(String\.raw\x60([\s\S]*?)\x60\)/g)].map(match => match[1].replaceAll('\\\\', '\\'));
const output = mkdtempSync(join(tmpdir(), 'aligo-ui-check-'));
const project = join(__dirname, '..', 'aligo-template-demo');
const common = readFileSync(join(project, 'common.js'), 'utf8');
const flatStyle = `(() => {
  const activeRadio = document.querySelector('input[type=radio]:checked');
  const style = getComputedStyle(activeRadio);
  return getComputedStyle(document.body).backgroundColor === 'rgb(255, 255, 255)'
    && getComputedStyle(document.querySelector('main form')).borderTopWidth === '0px'
    && style.width === '26px' && style.borderTopWidth === '8px'
    && style.borderTopColor === 'rgb(0, 196, 181)'
    && getComputedStyle(document.querySelector('.primary')).backgroundColor === 'rgb(0, 196, 181)'
    && getComputedStyle(document.querySelector('.primary')).color === 'rgb(255, 255, 255)'
    && getComputedStyle(document.querySelector('button:not(.primary)')).color === 'rgb(255, 255, 255)'
    && getComputedStyle(document.querySelector('.preview')).borderTopLeftRadius === '43px'
    && parseInt(getComputedStyle(document.querySelector('.preview-screen')).minHeight, 10) >= 400
    && document.querySelector('.preview-icon').getAttribute('aria-hidden') === 'true';
})()`;
const radioSwitch = `(() => {
  form.querySelector('[name=emphasis][value=IMAGE]').click();
  if (byId('image-fields').hidden || !byId('text-fields').hidden) return false;
  form.querySelector('[name=emphasis][value=NONE]').click();
  if (!byId('image-fields').hidden || !byId('text-fields').hidden) return false;
  form.querySelector('[name=emphasis][value=TEXT]').click();
  if (byId('text-fields').hidden || !document.querySelector('.preview-title')) return false;
  if (document.querySelector('.preview-count').textContent !== messageField.value.length + ' / 1000자') return false;
  byId('template-name').value = 'Radio style test';
  form.requestSubmit();
  return loadSavedTemplates().some(item => item.name === 'Radio style test' && item.emphasis === 'TEXT');
})()`;
const friendTalk = `(() => {
  if (byId('template') || byId('channel') || body.rows[0].cells[0].firstElementChild.type !== 'tel') return false;
  if (columns.length !== 1 || document.querySelector('.preview-bar').textContent !== '친구톡 도착') return false;
  const paste = new DataTransfer();
  paste.setData('text/plain', '01012345678\\n01012345679');
  cellInput(0, 0).dispatchEvent(new ClipboardEvent('paste', { clipboardData: paste, bubbles: true, cancelable: true }));
  if (getResults().valid.length !== 2) return false;
  titleField.value = '주문 안내';
  messageField.value = '#{제품명} #{송장번호} #{택배사}';
  messageField.dispatchEvent(new Event('input', { bubbles: true }));
  return columns.length === 4 && cellInput(1, 0).value === '01012345679'
    && document.querySelector('.preview-title').textContent === '주문 안내';
})()`;
for (const [page, app, expressions] of [
  ['index.html', 'registration.js', [flatStyle, radioSwitch, '(document.documentElement.scrollWidth <= innerWidth)']],
  ['send.html', 'send.js', [flatStyle, friendTalk, tests[1], tests[2], "byId('detail-content').textContent.includes('친구톡')", '(document.documentElement.scrollWidth <= innerWidth)']],
]) {
  const original = readFileSync(join(project, page), 'utf8').replace(/<script defer src="[^"]+"><\/script>/g, '');
  const script = readFileSync(join(project, app), 'utf8');
  const testBody = expressions.map((expression, index) => 'results.push("Test ' + (index + 1) + ': " + Boolean(await (' + expression + ')));').join('\n');
  const auth = '(async () => { const results = []; try {' + testBody + '} catch (error) { results.push(error.stack); } finally { document.body.append(element("pre", "test-result", results.join("\\n"))); } })();';
  const file = join(output, page);
  const content = original.replace('href="demo.css"', 'href="' + pathToFileURL(join(project, 'demo.css')).href + '"').replace('</body>', '<script>' + common + '\n' + script + '\n' + auth + '</script></body>');
  writeFileSync(file, content);
  const result = spawnSync('C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe', [
    '--headless', '--disable-gpu', '--disable-extensions', '--no-first-run',
    '--user-data-dir=' + join(output, 'profile-' + page), '--virtual-time-budget=6000',
    '--window-size=390,844', '--dump-dom', pathToFileURL(file).href,
  ], { encoding: 'utf8', timeout: 20000 });
  const outcome = result.stdout?.match(/<pre class="test-result">([\s\S]*?)<\/pre>/)?.[1];
  if (!outcome?.includes('Test') || outcome.includes('false') || outcome.includes('Error')) {
    console.error(page, JSON.stringify(outcome), result.error?.message || result.stderr?.slice(-1500));
    process.exitCode = 1;
  } else {
    console.log(page, outcome);
  }
}

