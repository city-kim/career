'use strict';

const form = byId('registration');
const messageField = byId('message');
const status = byId('status');
const picker = byId('picker');
const imageFile = byId('image-file');
let buttons = [];
let templateImage = '';
let imageName = '';
let imageRequest = 0;

function getTemplate() {
  const emphasis = form.elements.emphasis.value;
  return {
    name: byId('template-name').value.trim(),
    channel: byId('channel').value.trim(),
    emphasis,
    subtitle: emphasis === 'TEXT' ? byId('subtitle').value : '',
    headline: emphasis === 'TEXT' ? byId('headline').value : '',
    image: emphasis === 'IMAGE' ? templateImage : '',
    imageName: emphasis === 'IMAGE' ? imageName : '',
    message: messageField.value,
    extra: byId('extra').value,
    channelAdd: byId('channel-add').checked,
    secure: byId('secure').checked,
    buttons: buttons.map(button => ({ ...button })),
  };
}

function refresh() {
  const template = getTemplate();
  byId('text-fields').hidden = template.emphasis !== 'TEXT';
  byId('image-fields').hidden = template.emphasis !== 'IMAGE';
  byId('image-inspector').hidden = !templateImage;
  byId('image-name').textContent = imageName;
  byId('agency-note').hidden = form.elements.method.value !== 'agency';
  for (const count of form.querySelectorAll('[data-count]')) {
    const field = byId(count.dataset.count);
    count.textContent = field.value.length + ' / ' + field.maxLength + '자';
  }
  const counter = template.message.length + ' / ' + messageField.maxLength + '자';
  renderPreview(byId('preview'), template, null, '단말기에 따라 표시가 달라질 수 있습니다.', counter);
}

function buttonField(label, button, key, required = false) {
  const wrapper = element('label', '', label);
  const input = element('input');
  input.type = 'text';
  input.required = required;
  input.value = button[key] || '';
  input.addEventListener('input', () => { button[key] = input.value.trim(); });
  wrapper.append(input);
  return wrapper;
}

function renderButtons() {
  const cards = buttons.map((button, index) => {
    const card = element('section', 'button-card');
    const heading = element('div', 'dialog-head');
    const remove = element('button', '', '삭제');
    remove.type = 'button';
    remove.setAttribute('aria-label', (index + 1) + '번 버튼 삭제');
    remove.onclick = () => {
      buttons.splice(index, 1);
      renderButtons();
      byId('add-button').focus();
    };
    heading.append(element('strong', '', BUTTON_LABELS[button.type]), remove);
    card.append(heading, buttonField('버튼명 (필수)', button, 'name', true));
    if (button.type === 'WL') {
      card.append(buttonField('모바일 링크 (필수)', button, 'link', true), buttonField('PC 링크 (선택)', button, 'pcLink'));
    }
    if (button.type === 'AL') {
      card.append(buttonField('Android 앱 링크 (필수)', button, 'link', true), buttonField('iOS 앱 링크 (선택)', button, 'iosLink'));
    }
    return card;
  });
  byId('buttons').replaceChildren(...cards);
  refresh();
}

function clearImage() {
  imageRequest += 1;
  imageFile.value = '';
  templateImage = '';
  imageName = '';
  byId('image-error').textContent = '';
}

function applyTemplate(template) {
  clearImage();
  byId('template-name').value = template.name || '';
  byId('channel').value = template.channel || ORDER_TEMPLATE.channel;
  form.elements.emphasis.value = template.emphasis || 'NONE';
  byId('subtitle').value = template.subtitle || '';
  byId('headline').value = template.headline || '';
  messageField.value = template.message || '';
  byId('extra').value = template.extra || '';
  byId('channel-add').checked = Boolean(template.channelAdd);
  byId('secure').checked = Boolean(template.secure);
  templateImage = template.image || '';
  imageName = template.imageName || '';
  buttons = (template.buttons || []).filter(button => Object.hasOwn(BUTTON_LABELS, button.type)).map(button => ({ ...button }));
  renderButtons();
}

function openPicker(title, templates) {
  byId('picker-title').textContent = title;
  const content = byId('picker-content');
  content.replaceChildren();
  if (!templates.length) content.textContent = '저장된 템플릿이 없습니다.';
  for (const template of templates) {
    const item = element('button', 'picker-item', template.name);
    item.type = 'button';
    item.append(element('span', '', template.message));
    item.onclick = () => {
      applyTemplate(template);
      picker.close();
      status.textContent = '템플릿을 불러왔습니다.';
    };
    content.append(item);
  }
  picker.showModal();
}

imageFile.addEventListener('change', async () => {
  const file = imageFile.files[0];
  if (!file) return;
  const request = ++imageRequest;
  const error = byId('image-error');
  error.textContent = '이미지를 불러오는 중입니다.';
  const url = URL.createObjectURL(file);
  try {
    if (!['image/png', 'image/jpeg', 'image/webp'].includes(file.type)) throw new Error('Unsupported file');
    const image = new Image();
    image.src = url;
    await image.decode();
    if (request !== imageRequest) return;
    const canvas = element('canvas');
    canvas.width = 800;
    canvas.height = 400;
    const context = canvas.getContext('2d');
    const scale = Math.min(canvas.width / image.width, canvas.height / image.height);
    const width = image.width * scale;
    const height = image.height * scale;
    context.fillStyle = 'white';
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.drawImage(image, (canvas.width - width) / 2, (canvas.height - height) / 2, width, height);
    templateImage = canvas.toDataURL('image/jpeg', 0.86);
    imageName = file.name;
    error.textContent = '';
    refresh();
  } catch {
    if (request === imageRequest) error.textContent = '이미지를 열 수 없습니다. PNG, JPG 또는 WebP 파일을 선택하세요.';
  } finally {
    URL.revokeObjectURL(url);
    if (request === imageRequest) imageFile.value = '';
  }
});

form.addEventListener('input', refresh);
byId('remove-image').onclick = () => { clearImage(); refresh(); imageFile.focus(); };
byId('saved').onclick = () => openPicker('저장된 템플릿', loadSavedTemplates());
byId('examples').onclick = () => openPicker('예제 보기', EXAMPLES);
byId('add-button').onclick = () => {
  if (buttons.length >= 5) {
    status.textContent = '버튼은 최대 5개까지 추가할 수 있습니다.';
    return;
  }
  const type = byId('button-type').value;
  buttons.push({ type, name: type === 'WL' ? '홈페이지 바로가기' : BUTTON_LABELS[type] });
  renderButtons();
  status.textContent = '';
  byId('buttons').lastElementChild.querySelector('input').focus();
};

const symbols = { special: ['■', '●', '※', '✓', '→', '★'], emoji: ['😊', '🎉', '📦', '✨', '📌', '💬'] };
for (const control of form.querySelectorAll('[data-symbols]')) {
  control.onclick = () => {
    const palette = byId('symbols');
    palette.replaceChildren(...symbols[control.dataset.symbols].map(symbol => {
      const key = element('button', '', symbol);
      key.type = 'button';
      key.onclick = () => {
        const { selectionStart, selectionEnd, value, maxLength } = messageField;
        if (value.length - (selectionEnd - selectionStart) + symbol.length <= maxLength) {
          messageField.setRangeText(symbol, selectionStart, selectionEnd, 'end');
        }
        palette.hidden = true;
        messageField.focus();
        refresh();
      };
      return key;
    }));
    palette.hidden = false;
    palette.firstElementChild.focus();
  };
}

byId('reset').onclick = () => {
  form.reset();
  applyTemplate({ ...ORDER_TEMPLATE, name: '' });
  byId('symbols').hidden = true;
  status.textContent = '';
};

function registrationError(template) {
  if (form.elements.method.value === 'agency') return '직접입력을 선택해 템플릿을 등록하세요.';
  if (!template.channel || !template.name || !template.message.trim()) return '채널 ID, 템플릿명, 본문을 입력하세요.';
  if (template.emphasis === 'TEXT' && (!template.headline.trim() || !template.subtitle.trim())) return '타이틀과 서브타이틀을 입력하세요.';
  if (template.emphasis === 'IMAGE' && !template.image) return '템플릿 이미지를 등록하세요.';
  if (variablesIn(template.extra).length || variablesIn(template.subtitle).length) return '부가정보와 서브타이틀에는 변수를 사용할 수 없습니다.';
  if (templateVariables(template).length > 20) return '변수는 최대 20개까지 등록할 수 있습니다.';
  if (template.buttons.some(button => !button.name || (['WL', 'AL'].includes(button.type) && !button.link))) return '버튼 이름과 필수 링크를 입력하세요.';
  if (template.buttons.some(button => button.type === 'WL' && [button.link, button.pcLink].some(link => link && !/^https?:\/\/[^\s]+$/i.test(link)))) return '웹링크에 http:// 또는 https://로 시작하는 주소를 입력하세요.';
  return '';
}

form.addEventListener('submit', event => {
  event.preventDefault();
  const template = getTemplate();
  const error = registrationError(template);
  if (error) {
    status.textContent = error;
    return;
  }
  try {
    const list = savedTemplates().filter(item => item.name !== template.name || (item.channel || ORDER_TEMPLATE.channel) !== template.channel);
    list.push(template);
    localStorage.setItem(TEMPLATE_KEY, JSON.stringify(list));
    status.textContent = '템플릿을 저장했습니다. 저장된 템플릿에서 다시 불러올 수 있습니다.';
  } catch {
    status.textContent = '템플릿을 저장할 수 없습니다. 브라우저 저장소 설정과 저장 공간을 확인하세요.';
  }
});

applyTemplate({ ...ORDER_TEMPLATE, name: '' });
