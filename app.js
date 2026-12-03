'use strict';

const $ = (id) => document.getElementById(id);
const tickets = window.TICKETS.sort((a, b) => a.id - b.id);
const byId = new Map(tickets.map((ticket) => [ticket.id, ticket]));
const total = 30;
const progressKey = 'mmf-kollokvium-progress-v2';
const chapters = [
  { last: 1, title: 'Интегральные уравнения' },
  { last: 10, title: 'Пространства и сходимость' },
  { last: 20, title: 'Операторы и методы решения' },
  { last: 26, title: 'Спектр и теория Фредгольма' },
  { last: 30, title: 'Фурье и сингулярные операторы' }
];
const labels = [
  'Интегральные уравнения', 'Пространства L₂ и C[a,b]', 'Норма и её свойства',
  'Неравенство Коши–Буняковского', 'Неравенство треугольника', 'Сходимость по норме',
  'Фундаментальная последовательность', 'Сходимость влечёт фундаментальность',
  'Фундаментальная последовательность без предела', 'Полнота пространства',
  'Ограниченный линейный оператор', 'Непрерывный оператор',
  'Ограниченность и непрерывность', 'Пространство ограниченных операторов',
  'Ограниченность интегральных операторов', 'Обратный оператор и резольвента',
  'Ряд Неймана', 'Ряд Неймана для оператора Вольтерра', 'Последовательные приближения',
  'Метод Лапласа и уравнение Абеля', 'Характеристические числа и собственные функции',
  'Союзное уравнение', 'Альтернатива Фредгольма', 'Конечномерный оператор',
  'Сведение к СЛАУ', 'Ядра со слабой особенностью', 'Однородные распределения',
  'Символ сингулярного оператора', 'Ограниченность оператора по символу',
  'Преобразование Гильберта'
];
const intros = [
  'Как определить род уравнения, выбрать пределы интегрирования и распознать оператор Гильберта–Шмидта.',
  'Какие функции входят в эти пространства и как понимать равенство почти всюду.',
  'Что измеряет норма и почему обе стандартные формулы удовлетворяют её аксиомам.',
  'Как оценить скалярное произведение и когда достигается равенство.',
  'Как из оценки скалярного произведения получить неравенство для суммы.',
  'Что значит приблизиться к функции в выбранной норме.',
  'Как проверить, что члены последовательности сближаются между собой.',
  'Почему общий предел позволяет оценить расстояние между двумя членами.',
  'Как непрерывные функции сближаются в интегральной норме, а предел выходит из пространства.',
  'Почему в полном пространстве у каждой фундаментальной последовательности есть предел.',
  'Как измерить максимальное растяжение вектора линейным оператором.',
  'Как малые изменения аргумента сказываются на значении оператора.',
  'Почему оценка нормы и непрерывность равносильны при линейности.',
  'Как складывать ограниченные операторы и когда их пространство полно.',
  'Как условия на ядро дают оценки в пространствах непрерывных и квадратично интегрируемых функций.',
  'Как связаны разрешимость уравнения для любой правой части и существование обратного оператора.',
  'Когда обратный оператор можно получить суммированием степеней.',
  'Как переменный верхний предел даёт факториальную оценку степеней.',
  'Как рекурсия даёт частичные суммы и что нужно для перехода к пределу.',
  'Как преобразование свёртки помогает решить интегральное уравнение первого рода.',
  'Как однородное уравнение и задача на собственные значения связаны заменой параметра.',
  'Как получить союзное уравнение перестановкой переменных и сопряжением ядра.',
  'Когда решение единственно и какие условия остаются в резонансном случае.',
  'Как вырожденное ядро ограничивает пространство возможных значений оператора.',
  'Как заменить функциональное уравнение системой для конечного набора коэффициентов.',
  'Почему квадрат ядра интегрируем при показателе особенности меньше половины.',
  'Как масштабируются распределения и как преобразование Фурье меняет степень.',
  'Как главному значению свёртки соответствует умножение в частотах.',
  'Как теорема Планшереля переводит ограниченность символа в оценку нормы.',
  'Как знак частоты задаёт символ и почему результат зависит от нормировки.'
];

let active = null;
let deck = [];
let cardIndex = 0;
let searchValue = '';
let completed = readProgress();

function readProgress() {
  try {
    localStorage.removeItem('mmf-kollokvium-progress-v1');
    const data = JSON.parse(localStorage.getItem(progressKey) || '[]');
    return new Set(Array.isArray(data) ? data.filter((id) => byId.has(id)) : []);
  } catch {
    return new Set();
  }
}

function typeset(element) {
  if (window.MathJax?.Hub) window.MathJax.Hub.Queue(['Typeset', window.MathJax.Hub, element]);
}

function keepMathPunctuation(markup) {
  return markup.replace(/\\\)([.,:;!?])/g, (_, mark) => '\\mathpunct{' + mark + '}\\)');
}

function titleOf(ticket) {
  return labels[ticket.id - 1] || ticket.title;
}

function formatNumber(id) {
  return String(id).padStart(2, '0');
}

function ticketHash(id) {
  return '#bilet-' + id;
}

function buildDeck() {
  const selected = Number($('deck-select').value);
  const currentTickets = active === 'review'
    ? (selected ? tickets.filter((ticket) => ticket.id === selected) : tickets)
    : [byId.get(active)];
  deck = currentTickets.flatMap((ticket) => ticket?.cards.map(([question, answer]) => ({ ticket, question, answer })) || []);
  cardIndex = 0;
  renderCard();
}

function revealCard(show) {
  $('card-answer').hidden = !show;
  $('reveal').setAttribute('aria-expanded', String(show));
  $('reveal').textContent = show ? 'Скрыть ответ' : 'Показать ответ';
  if (show) typeset($('card-answer'));
}

function renderCard() {
  const card = deck[cardIndex];
  $('card-topic').textContent = card ? 'Билет ' + card.ticket.id + ' · ' + titleOf(card.ticket) : '';
  $('card-count').textContent = card ? (cardIndex + 1) + ' / ' + deck.length : '';
  $('card-question').innerHTML = keepMathPunctuation(card?.question || 'Карточек для этой темы пока нет.');
  $('card-answer').innerHTML = keepMathPunctuation(card?.answer || '');
  $('reveal').hidden = !card;
  $('card-prev').disabled = cardIndex === 0;
  $('card-next').disabled = cardIndex >= deck.length - 1;
  revealCard(false);
  typeset($('card-question'));
}

function sidebar() {
  const nav = $('ticket-links');
  nav.replaceChildren();
  const cleaned = searchValue.trim().toLocaleLowerCase('ru');
  const idQuery = cleaned.match(/^(?:билет\s*)?0*(\d{1,2})$/);
  let previous = 0;
  for (const chapter of chapters) {
    const first = previous + 1;
    previous = chapter.last;
    const matches = tickets.filter((ticket) => {
      if (ticket.id < first || ticket.id > chapter.last) return false;
      if (idQuery) return ticket.id === Number(idQuery[1]);
      const combined = (titleOf(ticket) + ' ' + ticket.title).toLocaleLowerCase('ru').replaceAll('ё', 'е').replaceAll('₂', '2');
      return cleaned.replaceAll('ё', 'е').replaceAll('₂', '2').split(/\s+/).every((word) => combined.includes(word));
    });
    if (!matches.length) continue;

    const section = document.createElement('section');
    section.className = 'ticket-group';
    const heading = document.createElement('h3');
    heading.textContent = chapter.title;
    section.append(heading);
    const list = document.createElement('ul');
    for (const ticket of matches) {
      const item = document.createElement('li');
      const link = document.createElement('a');
      link.className = 'ticket-link';
      link.href = ticketHash(ticket.id);
      if (active === ticket.id) link.setAttribute('aria-current', 'page');
      const number = document.createElement('span');
      number.className = 'ticket-no';
      number.textContent = formatNumber(ticket.id);
      const title = document.createElement('span');
      title.textContent = titleOf(ticket);
      link.append(number, title);
      if (completed.has(ticket.id)) {
        const check = document.createElement('span');
        check.className = 'done-sign';
        check.setAttribute('aria-label', 'Разобран');
        check.textContent = '✓';
        link.append(check);
      }
      item.append(link);
      list.append(item);
    }
    section.append(list);
    nav.append(section);
  }
  if (!nav.childElementCount) {
    const empty = document.createElement('p');
    empty.className = 'no-results';
    empty.textContent = 'Билеты по этому запросу не найдены.';
    nav.append(empty);
  }
}

function showProgress() {
  $('progress-value').textContent = completed.size;
  $('progress-meter').value = completed.size;
  const marked = completed.has(active);
  $('mark').setAttribute('aria-pressed', String(marked));
  $('mark').textContent = marked ? '✓ Билет разобран' : 'Отметить билет разобранным';
}

function proofList() {
  return [...$('lesson').querySelectorAll('details.proof')];
}

function updateProofButton() {
  const proofs = proofList();
  $('toggle-proofs').hidden = !proofs.length;
  $('toggle-proofs').textContent = proofs.length && proofs.every((proof) => proof.open)
    ? 'Свернуть доказательства' : 'Раскрыть доказательства';
}

function prepareLesson() {
  const lesson = $('lesson');
  const noteKinds = [
    ['def', 'def', 'Определение'],
    ['thm', 'thm', 'Формулировка'],
    ['nb', 'nb', 'Замечание'],
    ['example', 'пример', 'Пример'],
    ['warn', 'ловушка', 'Осторожно: ошибка или пропуск'],
    ['summary', 'итог', 'Краткий итог']
  ];
  for (const [kind, short, label] of noteKinds) {
    for (const note of lesson.querySelectorAll('.note-' + kind)) {
      const badge = document.createElement('abbr');
      badge.className = 'note-badge';
      badge.title = label;
      badge.textContent = short;
      badge.setAttribute('aria-hidden', 'true');
      const content = document.createElement('div');
      content.className = 'note-content';
      content.append(...note.childNodes);
      note.setAttribute('role', 'group');
      note.setAttribute('aria-label', label);
      note.append(badge, content);
    }
  }
  for (const proof of proofList()) {
    const summary = proof.firstElementChild;
    if (!summary.textContent.trim().startsWith('Доказательство')) {
      const label = document.createElement('span');
      label.className = 'proof-label';
      label.textContent = 'Доказательство';
      summary.prepend(label, ' ');
    }
    const content = document.createElement('div');
    content.className = 'proof-body';
    while (summary.nextSibling) content.append(summary.nextSibling);
    const end = document.createElement('span');
    end.className = 'proof-end';
    end.setAttribute('aria-hidden', 'true');
    proof.append(content, end);
  }
  for (const list of lesson.querySelectorAll('ol.proof-steps')) {
    [...list.children].forEach((item, index) => {
      if (item.tagName !== 'LI' || item.querySelector(':scope > .step-num')) return;
      const firstStrong = item.querySelector(':scope > p:first-child > strong:first-child');
      if (firstStrong) {
        firstStrong.textContent = firstStrong.textContent.replace(/^(?:Шаг\s*)?\d+\.\s*/i, '');
        if (!firstStrong.textContent.trim()) firstStrong.remove();
      }
      const badge = document.createElement('span');
      badge.className = 'step-num';
      badge.textContent = (index + 1) + '.';
      const body = document.createElement('div');
      body.className = 'step-body';
      body.append(...item.childNodes);
      item.append(badge, body);
    });
  }
  for (const slot of lesson.querySelectorAll('[data-diagram]')) {
    window.renderDiagram(slot, Number(slot.dataset.diagram));
  }
}

function outline(ticket) {
  const list = $('outline-links');
  list.replaceChildren();
  const headings = [...$('lesson').querySelectorAll('h2, h3')].filter((heading) => !heading.closest('details, [data-diagram]'));
  headings.forEach((heading, index) => {
    heading.id = 'bilet-' + ticket.id + '-razdel-' + (index + 1);
    heading.tabIndex = -1;
    const number = ticket.id + '.' + (index + 1);
    heading.dataset.section = number;
    const item = document.createElement('li');
    const link = document.createElement('a');
    link.href = '#' + heading.id;
    link.textContent = number + ' ' + heading.textContent;
    item.append(link);
    list.append(item);
  });
  const item = document.createElement('li');
  const link = document.createElement('a');
  link.href = ticketHash(ticket.id) + '-kartochki';
  link.textContent = 'Флеш-карточки';
  item.append(link);
  list.append(item);
}

function pager(ticket) {
  const nav = $('ticket-pager');
  nav.replaceChildren();
  for (const [offset, caption] of [[-1, 'Предыдущий билет'], [1, 'Следующий билет']]) {
    const adjacent = byId.get(ticket.id + offset);
    if (!adjacent) continue;
    const link = document.createElement('a');
    if (offset === 1) link.className = 'next-ticket';
    link.href = ticketHash(adjacent.id);
    const label = document.createElement('span');
    label.className = 'pager-caption';
    label.textContent = caption;
    const name = document.createElement('span');
    name.className = 'pager-title';
    name.textContent = formatNumber(adjacent.id) + ' · ' + titleOf(adjacent);
    link.append(label, name);
    nav.append(link);
  }
}

function setContents(open, focus = false) {
  $('contents').classList.toggle('is-open', open);
  $('contents-toggle').setAttribute('aria-expanded', String(open));
  if (open && focus) $('search').focus();
}

function show(mode) {
  active = mode;
  const review = mode === 'review';
  const audit = mode === 'audit';
  $('ticket-pane').hidden = review || audit;
  $('cards').hidden = audit;
  $('audit-pane').hidden = !audit;
  $('ticket-pager').hidden = review || audit;
  $('outline').hidden = review || audit;
  $('all-cards').hidden = review;
  $('deck-tools').hidden = !review;
  const reviewLink = document.querySelector('.review-link:not(.audit-link)');
  const auditLink = document.querySelector('.audit-link');
  if (review) reviewLink.setAttribute('aria-current', 'page');
  else reviewLink.removeAttribute('aria-current');
  if (audit) auditLink.setAttribute('aria-current', 'page');
  else auditLink.removeAttribute('aria-current');

  const ticket = byId.get(mode);
  const chapter = ticket && chapters.find((item) => ticket.id <= item.last);
  const name = ticket
    ? titleOf(ticket)
    : audit
      ? 'Аудит доказательств и конспекта'
      : 'Колода для повторения';
  $('page-title').textContent = name;
  document.title = name + ' · ММФ';
  $('kicker').textContent = ticket
    ? 'Билет ' + formatNumber(ticket.id) + ' из ' + total
    : audit
      ? 'Сводка по 54 фото конспекта и 22 фото билетов'
      : 'Флеш-карточки';
  $('intro').textContent = ticket
    ? intros[ticket.id - 1]
    : audit
      ? 'Какие доказательства пропущены в расписанных билетах, какие ошибки найдены в конспекте и билетах и что восстановлено на сайте.'
      : 'Вспомните формулировку или ход доказательства и затем откройте ответ. Выберите один билет или пройдите всю колоду.';
  $('current-unit').textContent = chapter?.title || '';
  $('current-unit').hidden = !chapter || chapter.title === name;
  if (audit) {
    $('audit-pane').innerHTML = keepMathPunctuation(window.AUDIT_HTML || '');
    typeset($('audit-pane'));
  }
  if (ticket) {
    $('ticket-cards-shortcut').href = ticketHash(ticket.id) + '-kartochki';
    $('lesson').innerHTML = keepMathPunctuation(ticket.body);
    prepareLesson();
    $('source-note').textContent = ticket.source;
    $('sources').open = false;
    updateProofButton();
    proofList().forEach((proof) => proof.addEventListener('toggle', () => {
      updateProofButton();
      if (proof.open) typeset(proof);
    }));
    outline(ticket);
    typeset($('outline-links'));
    pager(ticket);
    typeset($('lesson'));
  }
  sidebar();
  showProgress();
  if (!audit) buildDeck();
}

function scrollToSection(section, focus) {
  requestAnimationFrame(() => {
    if (section) {
      section.scrollIntoView();
      if (focus) section.focus({ preventScroll: true });
      return;
    }
    window.scrollTo(0, 0);
    if (focus) $('page-title').focus({ preventScroll: true });
  });
}

function route(focus = false) {
  if (!tickets.length) return;
  const hash = location.hash;
  if (hash === '#reading') return;
  if (hash === '#kartochki') {
    if (active !== 'review') show('review');
    scrollToSection(null, focus);
    return;
  }
  if (hash === '#audit') {
    if (active !== 'audit') show('audit');
    scrollToSection(null, focus);
    return;
  }
  const match = hash.match(/^#bilet-(\d+)(?:-(razdel-\d+|kartochki))?$/);
  const id = byId.has(Number(match?.[1])) ? Number(match[1]) : tickets[0].id;
  if (active !== id) show(id);
  const target = match?.[2] === 'kartochki' ? $('cards') : match?.[2] ? $(hash.slice(1)) : null;
  if (hash || focus) scrollToSection(target, focus);
}

$('contents-toggle').addEventListener('click', () => setContents(!$('contents').classList.contains('is-open'), true));
$('ticket-links').addEventListener('click', (event) => {
  const link = event.target.closest('a');
  if (!link) return;
  setContents(false);
  if (link.hash === location.hash) route(true);
});
$('search').addEventListener('input', (event) => {
  searchValue = event.target.value;
  sidebar();
});
$('search').addEventListener('keydown', (event) => {
  if (event.key === 'Enter' && $('ticket-links').querySelector('a')) $('ticket-links').querySelector('a').click();
});
$('toggle-proofs').addEventListener('click', () => {
  const proofs = proofList();
  const open = proofs.some((proof) => !proof.open);
  proofs.forEach((proof) => { proof.open = open; });
  updateProofButton();
});
$('mark').addEventListener('click', () => {
  if (completed.has(active)) completed.delete(active);
  else completed.add(active);
  try { localStorage.setItem(progressKey, JSON.stringify([...completed])); } catch {}
  sidebar();
  showProgress();
});
$('reset-progress').addEventListener('click', () => {
  completed.clear();
  try { localStorage.removeItem(progressKey); localStorage.removeItem('mmf-kollokvium-progress-v1'); } catch {}
  sidebar();
  showProgress();
});
$('reveal').addEventListener('click', () => revealCard($('card-answer').hidden));
$('card-prev').addEventListener('click', () => { cardIndex -= 1; renderCard(); });
$('card-next').addEventListener('click', () => { cardIndex += 1; renderCard(); });
$('deck-select').addEventListener('change', buildDeck);
$('shuffle').addEventListener('click', () => {
  for (let index = deck.length - 1; index > 0; index -= 1) {
    const swap = Math.floor(Math.random() * (index + 1));
    [deck[index], deck[swap]] = [deck[swap], deck[index]];
  }
  cardIndex = 0;
  renderCard();
});
for (const ticket of tickets) {
  $('deck-select').add(new Option(formatNumber(ticket.id) + ' · ' + titleOf(ticket), ticket.id));
}
window.addEventListener('hashchange', () => route(true));
route();
