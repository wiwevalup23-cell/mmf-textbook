'use strict';

const diagram = {
  1: String.raw`<h2>Где берутся значения под интегралом</h2>
<p>Цветом выделена область \(K(x,y)\), которую использует оператор. Вертикальная линия показывает выбранное \(x\). Сравните длину отрезка интегрирования внутри каждой области.</p>
<div class="domain-lab">
  <figure><div class="domain-grid" role="img" aria-label="Квадрат a ≤ x, y ≤ b"><span class="axis-x">x</span><span class="axis-y">y</span></div><figcaption>Фредгольм</figcaption></figure>
  <figure><div class="domain-grid triangle" role="img" aria-label="Треугольник a ≤ y ≤ x ≤ b"><span class="axis-x">x</span><span class="axis-y">y</span></div><figcaption>Вольтерра</figcaption></figure>
</div>
<label for="domain-x">Положение \(x\) на \([a,b]\)
  <input id="domain-x" type="range" min="0" max="100" value="60">
  <output id="domain-value" for="domain-x"></output>
</label>`,
  9: String.raw`<h2>Треугольник между \(f_n\) и \(f_m\)</h2>
<p>Меняйте \(n\) и \(m\) (\(m \gt n\)) и сравнивайте графики \(f_n\) (синяя) и \(f_m\) (фиолетовая) с \(\operatorname{sign}(x)\). На \([0,1]\) между графиками образуется треугольник \(ABC\) с вершинами \(A(0,0)\), \(B(1/m,1)\), \(C(1/n,1)\).</p>
<label for="graph-n">Меньший номер \(n\)
  <input id="graph-n" type="range" min="1" max="12" value="2">
  <output id="graph-n-out" for="graph-n"></output>
</label>
<label for="graph-m">Больший номер \(m\)
  <input id="graph-m" type="range" min="2" max="20" value="4">
  <output id="graph-m-out" for="graph-m"></output>
</label>
<canvas width="680" height="300" role="img" aria-label="Треугольник между графиками f_n и f_m"></canvas>
<p id="graph-status" aria-live="polite"></p>`,
  10: String.raw`<h2>Вложенность пространств</h2>
<p>Каждая внутренняя рамка добавляет условие. Пример между двумя рамками удовлетворяет условию внешней рамки, но не следующей.</p>
<div class="space-layer space-linear">
  <strong>Линейные пространства</strong>
  <div class="space-layer space-normed">
    <strong>Нормированные</strong>
    <p>\(\mathbb Q\) (над \(\mathbb Q\)) и \(C[-1,1]\) с интегральной нормой \(\|f\|_1=\int_{-1}^1|f(x)|\,dx\)</p>
    <div class="space-layer space-banach">
      <strong>Банаховы</strong> <span>полные в своей норме</span>
      <p>\(C[a,b]\) с равномерной нормой \(\max|f(x)|\) и \(B(E)\) при банаховом \(E\)</p>
      <div class="space-layer space-hilbert">
        <strong>Гильбертовы</strong> <span>норма порождена скалярным произведением</span>
        <p>\(\mathbb R^n\), \(\mathbb C^n\) и \(L_2(a,b)\) со стандартными скалярными произведениями</p>
      </div>
    </div>
  </div>
</div>`,
  16: String.raw`<h2>Взаимно однозначное соответствие</h2>
<p>Если для каждой правой части \(f\) есть ровно одно решение \(u\), отображение \(A\) переводит \(u\) в \(f\), а \(A^{-1}\) возвращает \(f\) к этому \(u\).</p>
<div class="matching-map" aria-hidden="true">
  <div class="matching-side matching-domain"><strong>Решения</strong><span>\(u_1\)</span><span>\(u_2\)</span><span>\(u_3\)</span></div>
  <div class="matching-links"><span></span>
    <span class="matching-lane"><i></i><i></i></span>
    <span class="matching-lane"><i></i><i></i></span>
    <span class="matching-lane"><i></i><i></i></span>
  </div>
  <div class="matching-side matching-range"><strong>Правые части</strong><span>\(f_1\)</span><span>\(f_2\)</span><span>\(f_3\)</span></div>
</div>
<div class="matching-legend"><span>\(u\overset{A}{\longrightarrow} f\)</span><span>\(u\overset{A^{-1}}{\longleftarrow}f\)</span></div>`,
  17: String.raw`<h2>Два круга сходимости ряда Неймана</h2>
<p>Если известна точная норма \(\|K\|\), ряд Неймана для \(u+\lambda Ku=f\) гарантированно сходится в открытом круге \(|\lambda| \lt 1/\|K\|\). Если известна лишь оценка сверху \(\|K\| \le C\), гарантируется меньший круг \(|\lambda| \lt 1/C\).</p>
<div class="disk-lab">
  <svg viewBox="0 0 360 250" role="img" aria-label="Концентрические круги сходимости |λ| < 1/C и |λ| < 1/||K||">
    <line x1="25" y1="125" x2="335" y2="125" stroke="#879a9d" stroke-width="1.2"/>
    <line x1="180" y1="20" x2="180" y2="230" stroke="#879a9d" stroke-width="1.2"/>
    <circle cx="180" cy="125" r="88" fill="#fbf5e8" stroke="#c58a34" stroke-width="2" stroke-dasharray="6 4"/>
    <circle cx="180" cy="125" r="56" fill="#e8f1ed" stroke="#2d6067" stroke-width="2" stroke-dasharray="6 4"/>
    <circle cx="180" cy="125" r="3" fill="#243943"/>
    <line x1="180" y1="125" x2="219" y2="85" stroke="#2d6067" stroke-width="1.6"/>
    <line x1="180" y1="125" x2="254" y2="173" stroke="#c58a34" stroke-width="1.6"/>
    <text x="316" y="117" font-size="13" fill="#55636a">Re λ</text>
    <text x="186" y="30" font-size="13" fill="#55636a">Im λ</text>
    <text x="198" y="98" font-size="13" fill="#244f55" font-weight="600">1/C</text>
    <text x="234" y="160" font-size="13" fill="#79551e" font-weight="600">1/‖K‖</text>
    <text x="180" y="148" text-anchor="middle" font-size="12" fill="#244f55">|λ| &lt; 1/C</text>
    <text x="180" y="54" text-anchor="middle" font-size="12" fill="#79551e">ряд Неймана сходится</text>
  </svg>
</div>`,
  18: String.raw`<h2>Вложенные пределы интегрирования</h2>
<p>При вычислении \(V^2u\) с фиксированным \(x\) область задают неравенства \(a\le y\le s\le x\). Если сначала выбрать \(y\), то \(s\) пробегает от \(y\) до \(x\). Это даёт формулу для итерированного ядра.</p>
<div class="formula-flow"><span>\(\displaystyle\int_a^x ds\int_a^s dy\)</span><span>Та же треугольная область</span><span>\(\displaystyle\int_a^x dy\int_y^x ds\)</span></div>`,
  19: String.raw`<h2>Как растёт частичная сумма</h2>
<p>Для \(u(x)=1+2\int_0^x u(y)\,dy\) значение \(u_n(x)\) после \(n\) итераций от \(u_0=f=1\) равно \(\sum_{j=0}^{n}(2x)^j/j!\). Сплошная кривая показывает приближение, пунктирная — точное решение \(e^{2x}\).</p>
<label for="graph-slider">Номер \(n\)
  <input id="graph-slider" type="range" min="0" max="10" value="2">
  <output id="graph-number" for="graph-slider"></output>
</label>
<canvas width="680" height="300" role="img" aria-label="Сравнение частичной суммы и экспоненты"></canvas>
<p id="graph-status" aria-live="polite"></p>`,
  20: String.raw`<h2>Прямая Бромвича в комплексной \(p\)-плоскости</h2>
<p>Прямую интегрирования \(\operatorname{Re} p = c\) выбирают правее всех особых точек и полюсов образа \(\widehat u(p)\).</p>
<div class="disk-lab">
  <svg viewBox="0 0 360 220" role="img" aria-label="Контур Бромвича Re p = c правее всех особых точек">
    <rect x="240" y="15" width="95" height="190" fill="#e8f1ed" opacity=".7"/>
    <line x1="25" y1="110" x2="335" y2="110" stroke="#879a9d" stroke-width="1.2"/>
    <line x1="170" y1="15" x2="170" y2="205" stroke="#879a9d" stroke-width="1.2"/>
    <line x1="240" y1="20" x2="240" y2="200" stroke="#2d6067" stroke-width="2.4"/>
    <polygon points="240,20 235,32 245,32" fill="#2d6067"/>
    <g stroke="#a04d42" stroke-width="2">
      <line x1="100" y1="104" x2="112" y2="116"/><line x1="112" y1="104" x2="100" y2="116"/>
      <line x1="145" y1="56" x2="157" y2="68"/><line x1="157" y1="56" x2="145" y2="68"/>
      <line x1="145" y1="152" x2="157" y2="164"/><line x1="157" y1="152" x2="145" y2="164"/>
      <line x1="196" y1="104" x2="208" y2="116"/><line x1="208" y1="104" x2="196" y2="116"/>
    </g>
    <text x="315" y="102" font-size="13" fill="#55636a">Re p</text>
    <text x="176" y="27" font-size="13" fill="#55636a">Im p</text>
    <text x="248" y="38" font-size="13" fill="#244f55" font-weight="600">Re p = c</text>
    <text x="108" y="188" font-size="12" fill="#8f3528">особые точки (слева от прямой)</text>
  </svg>
</div>`,
  21: String.raw`<h2>Плоскости \(\lambda\) и \(\mu\) при замене \(\mu = 1/\lambda\)</h2>
<p>Отсутствию характеристических чисел внутри круга \(|\lambda| \lt 1/\|A\|\) соответствует отсутствие собственных чисел снаружи круга \(|\mu| \le \|A\|\). Исключение — точка \(\mu=0\), не имеющая пары в \(\lambda\).</p>
<div class="plane-wrap">
  <figure class="plane-card">
    <svg viewBox="0 0 260 220" role="img" aria-label="Плоскость λ: круг |λ| < 1/||A|| без характеристических чисел">
      <line x1="15" y1="110" x2="245" y2="110" stroke="#879a9d" stroke-width="1.1"/>
      <line x1="130" y1="15" x2="130" y2="205" stroke="#879a9d" stroke-width="1.1"/>
      <circle cx="130" cy="110" r="52" fill="#e8f1ed" stroke="#2d6067" stroke-width="1.8" stroke-dasharray="5 4"/>
      <circle cx="130" cy="110" r="2.5" fill="#243943"/>
      <circle cx="195" cy="80" r="4" fill="#a04d42"/>
      <circle cx="72" cy="145" r="4" fill="#a04d42"/>
      <circle cx="176" cy="166" r="4" fill="#a04d42"/>
      <text x="225" y="103" font-size="12" fill="#55636a">Re λ</text>
      <text x="135" y="25" font-size="12" fill="#55636a">Im λ</text>
      <text x="130" y="102" text-anchor="middle" font-size="11.5" fill="#244f55" font-weight="600">нет х.ч.</text>
      <text x="130" y="125" text-anchor="middle" font-size="11" fill="#244f55">|λ| &lt; 1/‖A‖</text>
    </svg>
    <figcaption>Характеристические числа \(\lambda\) лежат только в области \(|\lambda|\ge 1/\|A\|\)</figcaption>
  </figure>
  <figure class="plane-card">
    <svg viewBox="0 0 260 220" role="img" aria-label="Плоскость μ: круг |μ| <= ||A|| со всеми собственными числами">
      <rect x="15" y="15" width="230" height="190" fill="#f5f5ef"/>
      <circle cx="130" cy="110" r="64" fill="#fdf3f1" stroke="#a04d42" stroke-width="1.8"/>
      <line x1="15" y1="110" x2="245" y2="110" stroke="#879a9d" stroke-width="1.1"/>
      <line x1="130" y1="15" x2="130" y2="205" stroke="#879a9d" stroke-width="1.1"/>
      <circle cx="130" cy="110" r="4" fill="#243943"/>
      <circle cx="164" cy="88" r="4" fill="#a04d42"/>
      <circle cx="94" cy="132" r="4" fill="#a04d42"/>
      <circle cx="152" cy="144" r="4" fill="#a04d42"/>
      <text x="225" y="103" font-size="12" fill="#55636a">Re μ</text>
      <text x="135" y="25" font-size="12" fill="#55636a">Im μ</text>
      <text x="130" y="72" text-anchor="middle" font-size="11" fill="#8f3528">|μ| ≤ ‖A‖</text>
      <text x="195" y="34" text-anchor="middle" font-size="11" fill="#55636a">нет с.ч.</text>
    </svg>
    <figcaption>Все собственные числа \(\mu=1/\lambda\) лежат внутри \(|\mu|\le\|A\|\)</figcaption>
  </figure>
</div>`,
  23: String.raw`<h2>Как применить альтернативу</h2>
<p>Положим \(T=I-\lambda K\).</p>
<div class="fredholm-root">Найти \(\ker T\)</div>
<div class="fredholm-map">
  <div><strong>\(\ker T=\{0\}\)</strong><p>Для каждой правой части существует ровно одно решение \(u=R(\lambda,K)f\).</p></div>
  <div><strong>\(\ker T\ne\{0\}\)</strong>
    <ul><li>Если \(f\perp\ker T^*\), множество решений равно \(u_0+\ker T\).</li>
      <li>Если ортогональность нарушена, решений нет.</li></ul>
  </div>
</div>`,
  25: String.raw`<h2>Как перейти от функции к коэффициентам</h2>
<div class="formula-flow"><span>Выразить \(u=f+\lambda Ku\)</span><span>Подставить разложение \(Ku\) по функциям \(\varphi_j\)</span><span>Составить и решить СЛАУ</span><span>Восстановить \(u\) из коэффициентов</span></div>`,
  26: String.raw`<h2>Что происходит у диагонали</h2>
<p>При \(r=|x-y|\) оценка для квадрата ядра содержит \(r^{-2\alpha}\). Выберите показатель \(\alpha\) и сравните его с порогом сходимости \(\int_0^1 r^{-2\alpha}\,dr\).</p>
<label for="alpha">Показатель \(\alpha\)
  <input id="alpha" type="range" min="0" max="0.95" value="0.3" step="0.05">
  <output id="alpha-number" for="alpha"></output>
</label>
<p id="alpha-status" aria-live="polite"></p>`,
  30: String.raw`<h2>Действие на две половины спектра</h2>
<p>В конспекте \(H=(i/\pi)S\), где \(S\) — свёртка в главном значении с \(1/x\). Сравните с вещественной нормировкой \(S/\pi\). Множители показаны для прямого преобразования Фурье с экспонентой \(e^{-ix\xi}\).</p>
<div class="frequency-switch" role="group" aria-label="Нормировка преобразования Гильберта">
  <button class="button secondary" type="button" data-normalization="lecture" aria-pressed="true">Как в конспекте</button>
  <button class="button secondary" type="button" data-normalization="real" aria-pressed="false">Вещественная</button>
</div>
<div class="frequency-tiles" aria-live="polite">
  <div>Отрицательные частоты<strong id="freq-negative">−1</strong></div>
  <div>Положительные частоты<strong id="freq-positive">+1</strong></div>
</div>`
};

function domain(root) {
  const input = root.querySelector('input');
  function update() {
    const value = input.valueAsNumber;
    root.querySelectorAll('.domain-grid').forEach((grid) => grid.style.setProperty('--position', value + '%'));
    root.querySelector('output').textContent = value + '%';
  }
  input.addEventListener('input', update);
  update();
}

function drawAxes(context, left, right, top, bottom, xAt, yAt, xTicks, yTicks) {
  context.font = '16px system-ui';
  context.fillStyle = '#55636a';
  context.textAlign = 'center';
  context.lineWidth = 1;
  for (const x of xTicks) {
    context.strokeStyle = x === 0 ? '#879a9d' : '#dce4e1';
    context.beginPath();
    context.moveTo(xAt(x), top);
    context.lineTo(xAt(x), bottom);
    context.stroke();
    context.fillText(String(x).replace('.', ','), xAt(x), 286);
  }
  for (const y of yTicks) {
    context.strokeStyle = y === 0 ? '#879a9d' : '#dce4e1';
    context.beginPath();
    context.moveTo(left, yAt(y));
    context.lineTo(right, yAt(y));
    context.stroke();
    context.fillText(String(y), 30, yAt(y) + 5);
  }
}

function drawCurve(context, xAt, yAt, points, color, dashed = false) {
  context.beginPath();
  context.setLineDash(dashed ? [7, 7] : []);
  context.strokeStyle = color;
  context.lineWidth = 2.8;
  points.forEach(([x, y], index) => {
    if (index === 0) context.moveTo(xAt(x), yAt(y));
    else context.lineTo(xAt(x), yAt(y));
  });
  context.stroke();
  context.setLineDash([]);
}

function graph9(root) {
  const inputN = root.querySelector('#graph-n');
  const inputM = root.querySelector('#graph-m');
  const canvas = root.querySelector('canvas');
  const context = canvas.getContext('2d');
  const left = 50;
  const right = 650;
  const top = 21;
  const bottom = 260;
  const xAt = (x) => (left + right) / 2 + x * (right - left) / 2;
  const yAt = (y) => (top + bottom) / 2 - y * (bottom - top) / 2.6;

  function draw(source) {
    let n = inputN.valueAsNumber;
    let m = inputM.valueAsNumber;
    if (m <= n) {
      if (source === inputN) {
        m = Math.min(20, n + 1);
        if (m <= n) n = m - 1;
        inputN.value = String(n);
        inputM.value = String(m);
      } else {
        n = Math.max(1, m - 1);
        if (n >= m) m = n + 1;
        inputN.value = String(n);
        inputM.value = String(m);
      }
    }
    context.clearRect(0, 0, canvas.width, canvas.height);
    drawAxes(context, left, right, top, bottom, xAt, yAt, [-1, -0.5, 0, 0.5, 1], [-1, 0, 1]);

    // Закрасить треугольники между f_n и f_m на [0, 1/n] и [-1/n, 0]
    context.fillStyle = 'rgba(45, 96, 103, 0.18)';
    for (const s of [-1, 1]) {
      context.beginPath();
      context.moveTo(xAt(0), yAt(0));
      context.lineTo(xAt(s / m), yAt(s));
      context.lineTo(xAt(s / n), yAt(s));
      context.closePath();
      context.fill();
    }

    drawCurve(context, xAt, yAt, [[-1, -1], [0, -1]], '#6b6260', true);
    drawCurve(context, xAt, yAt, [[0, 1], [1, 1]], '#6b6260', true);
    drawCurve(context, xAt, yAt, [[-1, -1], [-1 / n, -1], [1 / n, 1], [1, 1]], '#2d6067');
    drawCurve(context, xAt, yAt, [[-1, -1], [-1 / m, -1], [1 / m, 1], [1, 1]], '#7a3f7d');

    // Подписи вершин треугольника ABC на [0, 1]
    context.fillStyle = '#243943';
    context.font = 'bold 14px system-ui';
    const pts = [
      ['A(0,0)', 0, 0, 14, 16],
      ['B', 1 / m, 1, -4, -9],
      ['C', 1 / n, 1, 8, -9]
    ];
    for (const [label, x, y, dx, dy] of pts) {
      context.beginPath();
      context.arc(xAt(x), yAt(y), 3.5, 0, Math.PI * 2);
      context.fill();
      context.fillText(label, xAt(x) + dx, yAt(y) + dy);
    }

    root.querySelector('#graph-n-out').textContent = String(n);
    root.querySelector('#graph-m-out').textContent = String(m);
    const diff = ((1 / n) - (1 / m)).toLocaleString('ru', { maximumFractionDigits: 4 });
    root.querySelector('#graph-status').textContent =
      `||f_${n} − f_${m}||₁ = 2 · (1/2) · 1 · (1/${n} − 1/${m}) = ${m - n}/${n * m} ≈ ${diff}.`;
  }

  inputN.addEventListener('input', () => draw(inputN));
  inputM.addEventListener('input', () => draw(inputM));
  draw(inputN);
}

function graph19(root) {
  const input = root.querySelector('input');
  const canvas = root.querySelector('canvas');
  const context = canvas.getContext('2d');
  const left = 50;
  const right = 650;
  const top = 21;
  const bottom = 260;
  const xAt = (x) => left + x * (right - left);
  const yAt = (y) => bottom - y * (bottom - top) / 8;

  function draw() {
    const n = input.valueAsNumber;
    context.clearRect(0, 0, canvas.width, canvas.height);
    drawAxes(context, left, right, top, bottom, xAt, yAt, [0, 0.25, 0.5, 0.75, 1], [0, 2, 4, 6, 8]);
    function partial(x) {
      let term = 1;
      let sum = term;
      for (let j = 1; j <= n; j += 1) {
        term *= 2 * x / j;
        sum += term;
      }
      return sum;
    }
    const points = Array.from({ length: 81 }, (_, index) => index / 80);
    drawCurve(context, xAt, yAt, points.map((x) => [x, Math.exp(2 * x)]), '#6b6260', true);
    drawCurve(context, xAt, yAt, points.map((x) => [x, partial(x)]), '#2d6067');
    const error = (Math.exp(2) - partial(1)).toLocaleString('ru', { maximumSignificantDigits: 4 });
    root.querySelector('#graph-status').textContent = 'Ошибка в точке x = 1 равна ' + error + '.';
    root.querySelector('output').textContent = String(n);
  }

  input.addEventListener('input', draw);
  draw();
}

function weakSingularity(root) {
  const input = root.querySelector('input');
  function update() {
    const alpha = input.valueAsNumber;
    const format = (number) => number.toLocaleString('ru', { maximumFractionDigits: 3 });
    root.querySelector('output').textContent = format(alpha);
    root.querySelector('#alpha-status').textContent = alpha < 0.5
      ? 'Интеграл сходится. Его значение равно ' + format(1 / (1 - 2 * alpha)) + '.'
      : (alpha === 0.5 ? 'Интеграл расходится логарифмически.' : 'Интеграл расходится степенным образом.');
  }
  input.addEventListener('input', update);
  update();
}

function normalization(root) {
  const options = [...root.querySelectorAll('button')];
  options.forEach((button) => button.addEventListener('click', () => {
    options.forEach((option) => option.setAttribute('aria-pressed', String(option === button)));
    const real = button.dataset.normalization === 'real';
    root.querySelector('#freq-negative').textContent = real ? '+i' : '−1';
    root.querySelector('#freq-positive').textContent = real ? '−i' : '+1';
  }));
}

window.renderDiagram = (container, ticketId) => {
  container.innerHTML = diagram[ticketId] ? '<section class="lab">' + diagram[ticketId] + '</section>' : '';
  if (ticketId === 1) domain(container);
  if (ticketId === 9) graph9(container);
  if (ticketId === 19) graph19(container);
  if (ticketId === 26) weakSingularity(container);
  if (ticketId === 30) normalization(container);
};
