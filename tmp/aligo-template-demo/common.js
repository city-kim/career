'use strict';

const byId = id => document.getElementById(id);
const TEMPLATE_KEY = 'aligo-portfolio-template-demo-v1';
const BUTTON_LABELS = { WL: '웹링크', AL: '앱링크', DS: '배송조회', BK: '봇키워드', MD: '메시지전달' };
const ORDER_TEMPLATE = {
  name: '주문 완료 안내',
  channel: '@알리고테스트2',
  emphasis: 'TEXT',
  subtitle: '[알리고 문자 테스트]',
  headline: '주문이 완료 되었어요!',
  message: '■ 제품명 : #{제품명}\n■ 송장번호 : #{송장번호}\n■ 택배사 : #{택배사}',
  channelAdd: true,
  buttons: [{ type: 'WL', name: '홈페이지 바로가기', link: 'https://example.com' }],
};
const EXAMPLES = [
  ORDER_TEMPLATE,
  { name: '수강료 안내', channel: ORDER_TEMPLATE.channel, message: '#{고객명}님의 이번 달 수강료는 #{금액}입니다.' },
  { name: '예약 확인', channel: ORDER_TEMPLATE.channel, message: '#{고객명}님, #{예약일시}에 예약되었습니다.', extra: '예약을 변경하려면 고객센터에 문의해 주세요.' },
];

function savedTemplates() {
  const templates = JSON.parse(localStorage.getItem(TEMPLATE_KEY) || '[]');
  return Array.isArray(templates) ? templates : [];
}

function loadSavedTemplates() {
  try {
    return savedTemplates();
  } catch {
    return [];
  }
}

function element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function variablesIn(text) {
  return [...new Set(Array.from((text || '').matchAll(/#\{([^{}\r\n]+)\}/g), match => match[1].trim()).filter(Boolean))];
}

function templateVariables(template) {
  return variablesIn([template.message, template.emphasis === 'TEXT' ? template.headline : ''].join('\n'));
}

function renderPreview(container, template, replacements, caption, counter) {
  const substitute = text => (text || '').replace(/#\{([^{}\r\n]+)\}/g, (token, key) => replacements?.get(key.trim()) || token);
  const screen = element('div', 'preview-screen');
  const message = element('div', 'preview-message');
  message.append(element('div', 'preview-bar', template.deliveryLabel || '알림톡 도착'));

  if (template.emphasis === 'IMAGE' && template.image) {
    const image = element('img', 'preview-image');
    image.src = template.image;
    image.alt = '템플릿 이미지';
    message.append(image);
  }
  if (template.emphasis === 'TEXT' || template.headline) {
    const title = element('div', 'preview-title');
    if (template.subtitle) title.append(element('small', '', template.subtitle));
    title.append(element('strong', '', substitute(template.headline)));
    message.append(title);
  }
  message.append(element('div', 'preview-content', substitute(template.message)));
  if (template.extra) message.append(element('p', 'preview-note', template.extra));
  if (template.channelAdd) message.append(element('p', 'preview-note', '채널을 추가하고 광고와 마케팅 메시지를 카카오톡으로 받기'));
  const buttons = element('div', 'preview-buttons');
  if (template.channelAdd) buttons.append(element('span', 'channel-add', '＋ 채널 추가'));
  for (const button of template.buttons || []) {
    buttons.append(element('span', '', button.name || BUTTON_LABELS[button.type]));
  }
  if (buttons.childElementCount) message.append(buttons);
  screen.append(message);
  if (counter) screen.append(element('div', 'preview-count', counter));
  const heading = element('h2');
  const icon = element('span', 'preview-icon');
  icon.setAttribute('aria-hidden', 'true');
  heading.append(icon, '미리보기');
  container.replaceChildren(heading, screen, element('p', 'preview-caption', caption));
}
