'use strict';

const form = byId('send-form');
const titleField = byId('message-title');
const messageField = byId('message-body');
const body = byId('recipient-rows');
let columns = [];
let rows = [];
let activeRow = 0;

function phoneNumber(value) {
  const compact = value.trim().replace(/[\s()-]/g, '');
  if (/^\+8210\d{8}$/.test(compact)) return '0' + compact.slice(3);
  if (/^10\d{8}$/.test(compact)) return '0' + compact;
  return compact;
}

function validateRow(row) {
  if (!row.some(value => value.trim())) return { empty: true, errors: [] };
  const errors = row.map((value, column) => {
    if (column === 0) return /^010\d{8}$/.test(phoneNumber(value)) ? '' : '휴대폰번호를 확인하세요.';
    return value.trim() ? '' : columns[column] + ' 값을 입력하세요.';
  });
  return { empty: false, errors };
}

function getResults() {
  const valid = [];
  const invalid = [];
  rows.forEach((row, index) => {
    const { empty, errors } = validateRow(row);
    if (empty) return;
    if (errors.some(Boolean)) invalid.push({ index, errors });
    else valid.push(index);
  });
  return { valid, invalid };
}

function updatePreview() {
  const row = rows[activeRow];
  const values = new Map(columns.slice(1).map((name, index) => [name, row?.[index + 1]?.trim()]));
  const message = {
    headline: titleField.value.trim(),
    message: messageField.value.trim() ? messageField.value : '내용을 입력하면 여기에 표시됩니다.',
    deliveryLabel: '친구톡 도착',
  };
  const caption = columns.length > 1 && row?.[0] ? row[0] + ' 수신 메시지 미리보기' : '단말기에 따라 표시가 달라질 수 있습니다.';
  renderPreview(byId('preview'), message, values, caption);
}

function updateSummary() {
  const { valid, invalid } = getResults();
  const count = byId('row-summary');
  count.replaceChildren(element('span', '', '입력 완료 ' + valid.length + '건'), document.createTextNode(' · '), element('span', invalid.length ? 'invalid' : '', '확인 필요 ' + invalid.length + '건'));
  byId('request-count').textContent = valid.length;
  updatePreview();
}

function blankRow() {
  return Array(columns.length).fill('');
}

function cellInput(row, column) {
  return body.rows[row]?.cells[column]?.firstElementChild;
}

function syncRowErrors(row, inputs = body.rows[row]?.querySelectorAll('input')) {
  const { errors } = validateRow(rows[row]);
  inputs?.forEach((input, column) => {
    const error = errors[column];
    if (error) input.setAttribute('aria-invalid', 'true');
    else input.removeAttribute('aria-invalid');
    input.title = error || '';
  });
}

function makeRow(values, row) {
  const tr = element('tr');
  values.forEach((value, column) => {
    const td = element('td');
    const input = element('input');
    input.type = column === 0 ? 'tel' : 'text';
    input.value = value;
    input.dataset.row = row;
    input.dataset.column = column;
    input.placeholder = column === 0 ? '01012345678' : columns[column];
    input.setAttribute('aria-label', (row + 1) + '행 ' + columns[column]);
    td.append(input);
    tr.append(td);
  });
  const actions = element('td');
  const remove = element('button', '', '×');
  remove.type = 'button';
  remove.setAttribute('aria-label', (row + 1) + '행 삭제');
  remove.onclick = () => {
    rows.splice(row, 1);
    if (!rows.length) rows.push(blankRow());
    activeRow = Math.min(row, rows.length - 1);
    renderRows();
    cellInput(activeRow, 0).focus();
  };
  actions.append(remove);
  tr.append(actions);
  syncRowErrors(row, tr.querySelectorAll('input'));
  return tr;
}

function renderRows() {
  const fragment = document.createDocumentFragment();
  rows.forEach((values, row) => fragment.append(makeRow(values, row)));
  body.replaceChildren(fragment);
  byId('send-status').textContent = '';
  updateSummary();
}

function updateColumns() {
  const next = ['휴대폰번호', ...variablesIn(titleField.value + '\n' + messageField.value)];
  if (next.length === columns.length && next.every((name, index) => name === columns[index])) {
    updatePreview();
    return;
  }
  const previousColumns = columns;
  columns = next;
  const indexes = columns.slice(1).map(name => previousColumns.indexOf(name, 1));
  rows = rows.length ? rows.map(row => [row[0], ...indexes.map(index => row[index] || '')]) : [blankRow()];
  const head = element('tr');
  for (const label of [...columns, '삭제']) {
    const column = element('th', '', label);
    column.scope = 'col';
    head.append(column);
  }
  byId('recipient-head').replaceChildren(head);
  byId('paste-status').textContent = '';
  renderRows();
}

// Parse the text/plain representation of copied Excel cells, including quoted multiline cells.
function parseClipboard(text) {
  const matrix = [];
  let row = [];
  let value = '';
  let quoted = false;
  let atStart = true;
  const input = text.replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n');
  for (let index = 0; index < input.length; index += 1) {
    const char = input[index];
    if (quoted && char === '"') {
      if (input[index + 1] === '"') {
        value += '"';
        index += 1;
      } else {
        quoted = false;
      }
    } else if (atStart && char === '"') {
      quoted = true;
      atStart = false;
    } else if (!quoted && (char === '\t' || char === '\n')) {
      row.push(value);
      if (char === '\n') {
        matrix.push(row);
        row = [];
      }
      value = '';
      atStart = true;
    } else {
      value += char;
      atStart = false;
    }
  }
  row.push(value);
  matrix.push(row);
  while (matrix.length && matrix.at(-1).every(cell => !cell.trim())) matrix.pop();
  return matrix;
}

function pasteMatrix(matrix, startRow, startColumn) {
  const header = matrix[0]?.[0]?.trim().replace(/\s*\([A-Z]+\)$/i, '');
  if (startColumn === 0 && ['휴대폰번호', '휴대폰 번호', '연락처', '전화번호', '수신번호'].includes(header)) matrix.shift();
  if (!matrix.length) return;
  const width = columns.length - startColumn;
  const overflow = matrix.some(values => values.length > width && values.slice(width).some(value => value.trim()));
  matrix.forEach((values, rowOffset) => {
    const rowIndex = startRow + rowOffset;
    while (rows.length <= rowIndex) rows.push(blankRow());
    values.slice(0, width).forEach((value, columnOffset) => {
      const column = startColumn + columnOffset;
      rows[rowIndex][column] = column === 0 ? phoneNumber(value) : value.trim();
    });
  });

  activeRow = startRow;
  renderRows();
  cellInput(startRow, startColumn).focus();
  byId('paste-status').textContent = matrix.length + '개 행을 입력했습니다.' + (overflow ? ' 표 범위를 벗어난 열은 제외했습니다.' : '');
}

function addRow() {
  const index = rows.length;
  const values = blankRow();
  rows.push(values);
  body.append(makeRow(values, index));
  cellInput(index, 0).focus();
}

function showDetails(title, content) {
  byId('detail-title').textContent = title;
  byId('detail-content').replaceChildren(...content);
  byId('detail-dialog').showModal();
}

function resultSummary(valid, invalid) {
  return element('p', '', '입력 완료 ' + valid.length + '건, 확인 필요 ' + invalid.length + '건');
}

function showValidation(valid, invalid) {
  const summary = resultSummary(valid, invalid);
  const list = element('ol');
  invalid.forEach(({ index, errors }) => {
    const item = element('li');
    item.append(element('span', '', (index + 1) + '행 · ' + errors.filter(Boolean).join(' ')));
    const jump = element('button', '', '수정');
    jump.type = 'button';
    jump.onclick = () => {
      byId('detail-dialog').close();
      cellInput(index, errors.findIndex(Boolean)).focus();
    };
    item.append(document.createTextNode(' '), jump);
    list.append(item);
  });
  showDetails('전송 대상 상세', list.childElementCount ? [summary, list] : [summary]);
}

body.addEventListener('focusin', event => {
  if (!event.target.matches('input')) return;
  activeRow = Number(event.target.dataset.row);
  updatePreview();
});

body.addEventListener('input', event => {
  if (!event.target.matches('input')) return;
  const { row, column } = event.target.dataset;
  rows[row][column] = event.target.value;
  syncRowErrors(Number(row));
  byId('send-status').textContent = '';
  updateSummary();
});

body.addEventListener('focusout', event => {
  if (!event.target.matches('input[data-column="0"]')) return;
  const row = Number(event.target.dataset.row);
  if (!rows[row]) return;
  const normalized = phoneNumber(event.target.value);
  if (!/^010\d{8}$/.test(normalized)) return;
  rows[row][0] = normalized;
  event.target.value = normalized;
});

body.addEventListener('paste', event => {
  if (!event.target.matches('input')) return;
  const text = event.clipboardData?.getData('text/plain') || '';
  if (!text.includes('\t') && !/[\r\n]/.test(text)) return;
  event.preventDefault();
  const { row, column } = event.target.dataset;
  pasteMatrix(parseClipboard(text), Number(row), Number(column));
});

byId('add-row').onclick = addRow;
byId('example-rows').onclick = () => {
  const examples = [
    ['01000000001', { 제품명: '데모 상품 A', 송장번호: '0123450001', 택배사: '롯데택배', 고객명: '김고객', 금액: '25,000원', 예약일시: '12월 10일 오전 10시' }],
    ['01000000002', { 제품명: '데모 상품 B', 송장번호: '0123450002', 택배사: '우체국택배', 고객명: '이고객', 금액: '32,000원', 예약일시: '12월 10일 오후 2시' }],
  ];
  const matrix = examples.map(([phone, replacements]) => [phone, ...columns.slice(1).map(name => replacements[name] || name + ' 예시')]);
  const firstEmpty = rows.findLastIndex(row => row.some(value => value.trim())) + 1;
  pasteMatrix(matrix, firstEmpty, 0);
};
byId('details').onclick = () => { const { valid, invalid } = getResults(); showValidation(valid, invalid); };

form.addEventListener('input', event => {
  if (event.target === titleField || event.target === messageField) {
    updateColumns();
    byId('send-status').textContent = '';
  }
});

form.addEventListener('change', () => {
  byId('schedule').hidden = form.elements.timing.value !== 'scheduled';
  byId('send-status').textContent = '';
});

form.addEventListener('submit', event => {
  event.preventDefault();
  const { valid, invalid } = getResults();
  const status = byId('send-status');
  if (!messageField.value.trim()) {
    status.textContent = '보낼 내용을 입력하세요.';
    messageField.focus();
    return;
  }
  if (invalid.length) {
    status.textContent = columns.length > 1 ? '휴대폰번호와 대치문자 입력을 확인하세요.' : '휴대폰번호를 확인하세요.';
    showValidation(valid, invalid);
    return;
  }
  if (!valid.length) {
    status.textContent = '전송 대상을 입력하세요.';
    cellInput(0, 0).focus();
    return;
  }
  const schedule = byId('schedule');
  if (!schedule.hidden && (!schedule.value || Date.parse(schedule.value) <= Date.now())) {
    status.textContent = '현재 시각 이후로 예약 시간을 지정하세요.';
    schedule.focus();
    return;
  }
  const sendType = schedule.hidden ? '즉시 발송' : '예약 발송';
  showDetails('발송 요청 확인', [
    element('p', '', '친구톡 · ' + sendType + ' · ' + valid.length + '건'),
    ...(schedule.hidden ? [] : [element('p', '', '예약 시간 ' + schedule.value.replace('T', ' '))]),
    element('p', 'hint', '시연용 요청을 확인했습니다. 실제 메시지는 전송되지 않습니다.'),
  ]);
  status.textContent = sendType + ' 요청을 확인했습니다.';
});

updateColumns();
