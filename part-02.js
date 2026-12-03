window.TICKETS.push(
{
  id: 11,
  title: 'Ограниченный линейный оператор и операторная норма',
  source: 'Фото билета 11 (20261201_140812.jpg) · конспект, фото 12–14',
  body: String.raw`
    <h3>Ограниченный линейный оператор</h3>
    <details><summary>Что важно помнить перед билетами 11–15 (6 фактов из билета 11.1)</summary>
      <ol>
        <li>\(A:E\to E\) линеен \(\iff \forall\alpha,\beta\in\mathbb C\ \forall x,y\in E:\ A(\alpha x+\beta y)=\alpha Ax+\beta Ay\).</li>
        <li>В \(\mathbb R^n\) всякий линейный оператор задаётся матрицей: \((Ax)_j=\sum_{k=1}^n a_{jk}x_k\).</li>
        <li>\(\sup M\): (а) \(\forall m\in M:\ m\le\sup M\); (б) \(\forall\varepsilon\gt 0\ \exists m\in M:\ m\gt\sup M-\varepsilon\).</li>
        <li>Непрерывность: \(f\) непрерывна в \(x \iff \forall x_n\to x:\ f(x_n)\to f(x)\).</li>
        <li>Теорема Вейерштрасса: непрерывная на компакте (\([a,b]\), \([a,b]^2\)) функция ограничена и достигает \(\max\).</li>
        <li>Теорема Кантора: непрерывная на компакте функция равномерно непрерывна.</li>
      </ol>
    </details>
    <div class="note note-def">
      <p><strong>Ограниченный линейный оператор (фото 13 и билет 11.2):</strong> пусть \(E\) — линейное нормированное пространство, \(A:E\to E\) — линейный оператор.</p>
      <div class="formal-line">\[A\text{ ограничен} \iff \exists C\gt 0:\ \forall x\in E\quad \|Ax\|\le C\|x\|\quad (*).\]</div>
      <p class="plain-explain"><strong>Словами:</strong> оператор растягивает любой вектор не более чем в \(C\) раз, причём константа \(C\) одна на всё пространство \(E\) (не зависит от \(x\)).</p>
    </div>

    <h3>Операторная норма и рабочее неравенство</h3>
    <div class="note note-def">
      <p><strong>Операторная норма и эквивалентное определение ограниченности (фото 13):</strong></p>
      <div class="formal-line">\[\|A\|:=\sup_{x\ne 0}\frac{\|Ax\|}{\|x\|}; \qquad A\text{ ограничен} \iff \sup_{x\ne 0}\frac{\|Ax\|}{\|x\|}\lt +\infty.\]</div>
      <p class="plain-explain"><strong>Словами:</strong> \(\|A\|\) — это максимальный (точный верхний) коэффициент растяжения вектора оператором \(A\), то есть <strong>наименьшая</strong> из всех констант \(C\), подходящих в неравенство \((*)\).</p>
    </div>
    <details class="proof"><summary>Доказательство минимальности \(\|A\|\) и эквивалентной формы на единичной сфере</summary>
      <ol class="proof-steps">
        <li><p><strong>1. Почему \(\|A\|\le C\) для любой допустимой константы \(C\).</strong> Если \(\forall x\in E:\ \|Ax\|\le C\|x\|\), то при любом \(x\ne 0\) делим на \(\|x\|\gt 0\): \(\frac{\|Ax\|}{\|x\|}\le C\). Взяв \(\sup\) по всем \(x\ne 0\), получаем \(\|A\|\le C\).</p></li>
        <li><p><strong>2. Почему само \(\|A\|\) годится как константа (рабочее неравенство).</strong> При \(x=0\) имеем \(A0=0\), так что \(0\le\|A\|\cdot 0\). При \(x\ne 0\) по определению \(\sup\):</p>
        \[\frac{\|Ax\|}{\|x\|}\le \sup_{y\ne 0}\frac{\|Ay\|}{\|y\|}=\|A\| \implies \|Ax\|\le \|A\|\cdot\|x\|\quad\forall x\in E.\]</li>
        <li><p><strong>3. Запись через единичную сферу.</strong> Положив \(e=x/\|x\|\) (\(\|e\|=1\)), по линейности \(\frac{\|Ax\|}{\|x\|}=\|Ae\|\), поэтому \(\|A\|=\sup_{\|e\|=1}\|Ae\|\).</p></li>
      </ol>
    </details>
    <div class="note note-summary">
      <div class="formal-line">\[\text{Главное рабочее неравенство:}\qquad \forall x\in E:\quad \|Ax\|\le \|A\|\cdot\|x\|.\]</div>
    </div>

    <h3>Три примера ограниченных операторов из конспекта (фото 13–14)</h3>
    <ol>
      <li><strong>Скалярный оператор:</strong> \(Ax=\alpha x\) (\(\alpha\in\mathbb C\)) \(\implies \|Ax\|=|\alpha|\|x\| \implies \|A\|=|\alpha|\) (для \(Ix=x\): \(\|I\|=1\)).</li>
      <li><strong>Матричный оператор в \(\mathbb R^n\):</strong> \((Ax)_j=\sum_{k=1}^n a_{jk}x_k\) всегда ограничен. <strong>Замечание (фото 14):</strong> <em>понятие ограниченного оператора актуально именно в бесконечномерных пространствах</em>.</li>
      <li><strong>Оператор ранга 1 в \(L_2(a,b)\):</strong> \(Au=(u,\psi)\varphi\) (\(\psi,\varphi\in L_2(a,b)\)) ограничен, и его точная норма \(\|A\|=\|\psi\|\cdot\|\varphi\|\).</li>
    </ol>
    <details class="proof"><summary>Доказательства для матрицы в \(\mathbb R^n\) и оператора \(Au=(u,\psi)\varphi\) (фото 14)</summary>
      <ol class="proof-steps">
        <li><p><strong>1. Матрица в \(\mathbb R^n\) — оценка по Коши–Буняковскому.</strong> Для каждой строки \(\left(\sum_{k=1}^n a_{jk}x_k\right)^2\le\left(\sum_{k=1}^n a_{jk}^2\right)\left(\sum_{k=1}^n x_k^2\right)\). Суммируя по \(j=1,\dots,n\):</p>
        \[\|Ax\|^2=\sum_{j=1}^n\left(\sum_{k=1}^n a_{jk}x_k\right)^2 \le \underbrace{\left(\sum_{j=1}^n\sum_{k=1}^n a_{jk}^2\right)}_{C^2}\underbrace{\left(\sum_{k=1}^n x_k^2\right)}_{\|x\|^2} \implies \|Ax\|\le C\|x\|.\]</li>
        <li><p><strong>2. Оператор \(Au=(u,\psi)\varphi\) в \(L_2(a,b)\) — оценка сверху.</strong> По однородности нормы и <a href="#bilet-4">Коши–Буняковскому</a>:</p>
        \[\|Au\|=|(u,\psi)|\cdot\|\varphi\|\le (\|\psi\|\|\varphi\|)\cdot\|u\| \implies \|A\|\le\|\psi\|\|\varphi\|.\]</li>
        <li><p><strong>3. Оператор \(Au=(u,\psi)\varphi\) — достижение равенства на \(u=\psi\).</strong> Если \(\psi=0\), то \(A=0\) и \(\|A\|=0\). Если \(\psi\ne 0\), подставим \(u=\psi\):</p>
        \[\|A\psi\|=|(\psi,\psi)|\cdot\|\varphi\|=\|\psi\|^2\|\varphi\|=(\|\psi\|\|\varphi\|)\cdot\|\psi\| \implies \|A\|=\|\psi\|\|\varphi\|.\]</li>
      </ol>
    </details>`,
  cards: [
    [String.raw`Запишите определение ограниченного оператора и операторной нормы через \(\iff\) и кванторы.`, String.raw`\(A\) ограничен \(\iff \exists C\gt 0:\ \forall x\in E\ \|Ax\|\le C\|x\| \iff \|A\|=\sup_{x\ne 0}\frac{\|Ax\|}{\|x\|}\lt+\infty\).`],
    [String.raw`Почему всегда выполняется \(\|Ax\|\le \|A\|\|x\|\)?`, String.raw`При \(x=0\) тривиально; при \(x\ne 0\) по определению \(\sup\): \(\|Ax\|/\|x\|\le \|A\|\implies \|Ax\|\le\|A\|\|x\|\).`],
    [String.raw`Чему равна норма \(Au=(u,\psi)\varphi\) в \(L_2(a,b)\) и как это доказать?`, String.raw`\(\|A\|=\|\psi\|\|\varphi\|\): сверху \(\|Au\|=|(u,\psi)|\|\varphi\|\le\|\psi\|\|\varphi\|\|u\|\) по КБШ, равенство достигается на \(u=\psi\).`]
  ]
},
{
  id: 12,
  title: 'Определение непрерывного оператора',
  source: 'Фото билета 12 (20261201_140832.jpg) · конспект, фото 15',
  body: String.raw`
    <h3>Определение непрерывного оператора</h3>
    <div class="note note-def">
      <p>Пусть \(E\) — линейное нормированное пространство, \(A:E\to E\).</p>
      <div class="formal-line">\[A\text{ непрерывен в }x\in E \iff \forall\{x_n\}\subset E:\ \big(x_n\to x \implies Ax_n\to Ax\big).\]
      \[A\text{ непрерывен в }E \iff \forall x\in E:\ A\text{ непрерывен в }x.\]</div>
      <p class="plain-explain"><strong>Словами:</strong> если \(x_n\) приближается к \(x\) по норме (\(\|x_n-x\|\to 0\)), то и образы \(Ax_n\) приближаются к \(Ax\) по норме (\(\|Ax_n-Ax\|\to 0\)).</p>
    </div>

    <h3>Перестановка с пределом и сведение к нулю</h3>
    <div class="note note-nb">
      <p><strong>Замечание из конспекта (фото 15):</strong> непрерывность означает, что оператор можно переставлять со знаком предела:</p>
      <div class="formal-line">\[A\text{ непрерывен} \iff \forall x_n\to x:\quad \lim_{n\to\infty}Ax_n = A\left(\lim_{n\to\infty}x_n\right).\]</div>
    </div>
    <div class="note note-thm">
      <p><strong>Критерий для линейного оператора (билет 12.1):</strong></p>
      <div class="formal-line">\[\text{Для линейного }A:\qquad (A\text{ непрерывен в }E) \iff (A\text{ непрерывен в }0:\ z_n\to 0 \implies Az_n\to 0).\]</div>
      <p class="plain-explain"><strong>Словами:</strong> чтобы проверить непрерывность линейного оператора во всём пространстве, достаточно проверить её в одной точке — в нуле.</p>
    </div>
    <figure class="note-diagram">
      <figcaption>Как свести произвольную точку \(x\) к нулю (билет 12.1)</figcaption>
      <div class="note-flow">
        <span class="flow-node">\(x_n\to x\)</span>
        <span class="flow-arrow" aria-hidden="true">→</span>
        <span class="flow-node">\(z_n:=x_n-x\to 0\)</span>
        <span class="flow-arrow" aria-hidden="true">→</span>
        <span class="flow-node">\(Az_n\to A0=0\)</span>
        <span class="flow-arrow" aria-hidden="true">→</span>
        <span class="flow-node">\(Ax_n-Ax=Az_n\to 0\)</span>
      </div>
    </figure>
    <details class="proof"><summary>Доказательство достаточности непрерывности в нуле (билет 12.1)</summary>
      <ol class="proof-steps">
        <li><p><strong>1. Дано.</strong> Пусть линейный оператор \(A\) непрерывен в нуле (заметим, что \(A0=0\)), и дана произвольная последовательность \(x_n\to x\) в \(E\).</p></li>
        <li><p><strong>2. Сдвигаем разность в ноль.</strong> Положим \(z_n:=x_n-x\). Так как \(\|z_n-0\|=\|x_n-x\|\to 0\), имеем \(z_n\to 0\).</p></li>
        <li><p><strong>3. Применяем непрерывность в нуле и линейность \(A\).</strong> Из \(z_n\to 0\) получаем \(Az_n\to A0=0\), откуда</p>
        \[\|Ax_n-Ax\|=\|A(x_n-x)\|=\|Az_n\|\xrightarrow[n\to\infty]{} 0 \implies Ax_n\to Ax.\]</li>
      </ol>
    </details>`,
  cards: [
    [String.raw`Запишите определение непрерывного оператора через \(\iff\) и кванторы.`, String.raw`\(A\) непрерывен в \(x \iff \forall\{x_n\}\subset E:\ (x_n\to x \implies Ax_n\to Ax)\); непрерывен в \(E \iff\) непрерывен в каждой точке \(x\in E\).`],
    [String.raw`Почему для линейного оператора \((A\text{ непрерывен в }E)\iff(A\text{ непрерывен в }0)\)?`, String.raw`Если \(x_n\to x\), то \(z_n=x_n-x\to 0\), откуда \(Ax_n-Ax=A(x_n-x)=Az_n\to A0=0\).`]
  ]
},
{
  id: 13,
  title: 'Равносильность непрерывности и ограниченности линейного оператора',
  source: 'Фото билета 13 (20261201_140832.jpg, 20261201_140844.jpg) · конспект, фото 15–16',
  body: String.raw`
    <h3>Формулировка теоремы</h3>
    <div class="note note-thm">
      <p><strong>Теорема (фото 15 и билет 13.1):</strong> для любого линейного оператора \(A:E\to E\) в линейном нормированном пространстве \(E\):</p>
      <div class="formal-line">\[(A\text{ непрерывен в }E) \iff (A\text{ ограничен в }E).\]</div>
      <p class="plain-explain"><strong>Словами:</strong> для линейных операторов непрерывность (сохранение пределов) и ограниченность (наличие константы \(C\) с \(\|Ax\|\le C\|x\|\)) — это одно и то же свойство.</p>
    </div>

    <h3>Доказательство</h3>
    <details class="proof"><summary>Доказательство в обе стороны (фото 15–16 и билет 13.1)</summary>
      <ol class="proof-steps">
        <li><p><strong>1. \((\Leftarrow)\) Ограниченность \(\implies\) непрерывность.</strong> Пусть \(A\) ограничен: \(\exists C\ge 0:\ \forall x\in E\ \|Ax\|\le C\|x\|\). Возьмём любые \(x_n\to x\) в \(E\) (\(\|x_n-x\|\to 0\)). По линейности и ограниченности:</p>
        \[0\le \|Ax_n-Ax\|=\|A(x_n-x)\|\le C\|x_n-x\|\xrightarrow[n\to\infty]{} 0.\]
        <p>По лемме о двух милиционерах \(\|Ax_n-Ax\|\to 0\), то есть \(Ax_n\to Ax\) \(\implies A\) непрерывен.</p></li>
        <li><p><strong>2. \((\Rightarrow)\) Непрерывность \(\implies\) ограниченность (от противного): строим «лесенку».</strong> Предположим, что \(A\) непрерывен, но <strong>не ограничен</strong>. Это значит, что никакое \(C\gt 0\) не годится в \(\|Ax\|\le C\|x\|\). Подставляя \(C=1,2,\dots,n\), получаем:</p>
        \[\forall n\in\mathbb N\ \exists x_n\in E:\qquad \|Ax_n\|\gt n\|x_n\|.\]
        <p><em>Важно:</em> все \(x_n\ne 0\) (иначе при \(x_n=0\) вышло бы \(0\gt 0\), что невозможно), значит \(\|x_n\|\gt 0\) и на него можно делить.</p></li>
        <li><p><strong>3. Нормируем и сжимаем \(x_n\) в \(n\) раз.</strong> Введём новую последовательность:</p>
        \[y_n:=\frac{x_n}{n\|x_n\|}=\left(\frac{x_n}{\|x_n\|}\right)\cdot\frac{1}{n}.\]
        <p>У единичного вектора \(\frac{x_n}{\|x_n\|}\) норма равна \(1\), поэтому \(\|y_n\|=\frac{1}{n}\xrightarrow[n\to\infty]{} 0\), то есть \(y_n\to 0\).</p></li>
        <li><p><strong>4. Получаем противоречие с непрерывностью в нуле.</strong> По линейности \(A\):</p>
        \[\|Ay_n\|=\frac{1}{n}\cdot\frac{\|Ax_n\|}{\|x_n\|}\gt \frac{1}{n}\cdot n = 1 \implies Ay_n\not\to 0=A0.\]
        <p>Последовательность \(y_n\to 0\), а \(Ay_n\not\to A0\) — оператор оказался разрывным. Противоречие, значит \(A\) ограничен.</p></li>
      </ol>
    </details>
    <div class="note note-example"><p><strong>Пример неограниченного (и разрывного) оператора:</strong> \(Df=f'\) на \(C^1[0,1]\) с нормой \(\max|f|\). Для \(f_n(x)=\frac{x^n}{n}\) имеем \(\|f_n\|=\frac{1}{n}\to 0\), но \(\|Df_n\|=\max_{[0,1]}|x^{n-1}|=1\not\to 0\).</p></div>`,
  cards: [
    [String.raw`Как доказать \((\text{ограничен})\implies(\text{непрерывен})\)?`, String.raw`Если \(\|Ax\|\le C\|x\|\) и \(x_n\to x\), то \(0\le\|Ax_n-Ax\|=\|A(x_n-x)\|\le C\|x_n-x\|\to 0\), откуда \(Ax_n\to Ax\).`],
    [String.raw`Какую последовательность \(y_n\) строят в доказательстве \((\text{непрерывен})\implies(\text{ограничен})\)?`, String.raw`От противного: \(\forall n\ \exists x_n\ne 0:\ \|Ax_n\|\gt n\|x_n\|\); берут \(y_n=\frac{x_n}{n\|x_n\|}\). Тогда \(\|y_n\|=1/n\to 0\), но \(\|Ay_n\|\gt 1\not\to 0\).`]
  ]
},
{
  id: 14,
  title: 'Пространство ограниченных линейных операторов и его полнота',
  source: 'Фото билета 14 (20261201_140844.jpg, 20261201_140857.jpg) · конспект, фото 13',
  body: String.raw`
    <h3>Пространство \(B(E)\) линейно</h3>
    <div class="note note-def">
      <p><strong>Множество ограниченных линейных операторов \(B(E)\) и операции в нём:</strong></p>
      <div class="formal-line">\[B(E)=\{A:E\to E\mid A\text{ линеен и ограничен}\};\]
      \[\forall x\in E,\ \forall\alpha\in\mathbb C:\qquad (A+B)x:=Ax+Bx,\qquad (\alpha A)x:=\alpha(Ax).\]</div>
    </div>
    <div class="note note-thm"><p><strong>Теорема (билет 14.1):</strong> \(B(E)\) с поточечными операциями — линейное пространство.</p></div>
    <details class="proof"><summary>Доказательство линейности \(B(E)\) (фото 13 и билет 14.1)</summary>
      <ol class="proof-steps">
        <li><p><strong>1. Замкнутость при умножении на число.</strong> Если \(A\in B(E)\) (\(\|Ax\|\le C\|x\|\)) и \(\alpha\in\mathbb C\), то</p>
        \[\|(\alpha A)x\|=|\alpha|\|Ax\|\le (|\alpha|C)\|x\| \implies \alpha A\text{ ограничен}.\]</li>
        <li><p><strong>2. Замкнутость при сложении.</strong> Если \(A,B\in B(E)\) (\(\|Ax\|\le C\|x\|\), \(\|Bx\|\le C'\|x\|\)), то по треугольнику в \(E\):</p>
        \[\|(A+B)x\|=\|Ax+Bx\|\le \|Ax\|+\|Bx\|\le (C+C')\|x\| \implies A+B\text{ ограничен}.\]</li>
        <li><p><strong>3. Линейность \(\alpha A\) и \(A+B\).</strong> Для любых \(\beta,\gamma\in\mathbb C\) и \(x,y\in E\):</p>
        \[(A+B)(\beta x+\gamma y)=A(\beta x+\gamma y)+B(\beta x+\gamma y)=\beta(A+B)x+\gamma(A+B)y,\]
        <p>и аналогично для \(\alpha A\). Значит \(\alpha A, A+B\in B(E)\).</p></li>
        <li><p><strong>4. Восемь аксиом линейного пространства.</strong> Наследуются поточечно от \(E\) (например, \((A+B)x=Ax+Bx=Bx+Ax=(B+A)x\)); нуль — оператор \(0x\equiv 0\), противоположный — \((-A)x=-Ax\).</p></li>
      </ol>
    </details>

    <h3>Операторная норма — норма на \(B(E)\)</h3>
    <div class="note note-thm"><p><strong>Теорема (билет 14.2):</strong> \(\|A\|=\sup_{x\ne 0}\frac{\|Ax\|}{\|x\|}\) удовлетворяет всем трём аксиомам нормы в \(B(E)\).</p></div>
    <details class="proof"><summary>Проверка трёх аксиом нормы в \(B(E)\) (билет 14.2)</summary>
      <ol class="proof-steps">
        <li><p><strong>1. Определённость (\(\|A\|\ge 0\), \(\|A\|=0 \iff A=0\)).</strong> \(\|A\|\ge 0\) и \(\|0\|=0\) очевидны. Обратно: если \(\|A\|=0\), то \(\forall x\in E:\ 0\le\|Ax\|\le\|A\|\|x\|=0 \implies Ax=0\ \forall x\in E \implies A=0\).</p></li>
        <li><p><strong>2. Однородность (\(\|\alpha A\|=|\alpha|\|A\|\)).</strong></p>
        \[\|\alpha A\|=\sup_{x\ne 0}\frac{\|\alpha Ax\|}{\|x\|}=|\alpha|\sup_{x\ne 0}\frac{\|Ax\|}{\|x\|}=|\alpha|\cdot\|A\|.\]</li>
        <li><p><strong>3. Неравенство треугольника (\(\|A+B\|\le\|A\|+\|B\|\)).</strong> Для любого \(x\in E\):</p>
        \[\|(A+B)x\|\le \|Ax\|+\|Bx\|\le \|A\|\|x\|+\|B\|\|x\|=(\|A\|+\|B\|)\|x\|.\]
        <p>Так как \(\|A+B\|\) — наименьшая константа в такой оценке (<a href="#bilet-11">билет 11</a>), имеем \(\|A+B\|\le\|A\|+\|B\|\).</p></li>
      </ol>
    </details>

    <h3>Полнота \(B(E)\) (без доказательства)</h3>
    <div class="note note-thm">
      <p><strong>Теорема (без доказательства, фото 13):</strong></p>
      <div class="formal-line">\[(E\text{ — банахово пространство}) \implies \big(B(E)\text{ с операторной нормой — банахово пространство}\big).\]</div>
      <p class="plain-explain"><strong>Словами:</strong> сами операторы становятся «векторами» полного нормированного пространства, поэтому к ним применимы сходимость по норме (\(A_n\to A \iff \|A_n-A\|\to 0\)), фундаментальность и сходимость операторных рядов (ряд Неймана, <a href="#bilet-17">билет 17</a>).</p>
    </div>
    <figure class="note-diagram">
      <figcaption>Как работает полнота \(B(E)\) в курсе (билет 14.3)</figcaption>
      <div class="note-flow">
        <span class="flow-node">\(E\) (векторы \(x\), \(\|x\|\))</span>
        <span class="flow-arrow" aria-hidden="true">→</span>
        <span class="flow-node">\(B(E)\) (операторы \(A\), \(\|A\|\))</span>
        <span class="flow-arrow" aria-hidden="true">\(\xrightarrow{E\text{ полное}\Rightarrow B(E)\text{ полное}}\)</span>
        <span class="flow-node">ряд Неймана \(\sum A^j\) сходится при \(\|A\|\lt 1\)</span>
      </div>
    </figure>`,
  cards: [
    [String.raw`Как доказать линейность \(B(E)\)?`, String.raw`Проверить замкнутость \(\|(\alpha A)x\|\le(|\alpha|C)\|x\|\), \(\|(A+B)x\|\le(C+C')\|x\|\), линейность \(\alpha A\) и \(A+B\), а 8 аксиом наследуются поточечно от \(E\).`],
    [String.raw`Как доказать \(\|A+B\|\le\|A\|+\|B\|\)?`, String.raw`Из \(\|(A+B)x\|\le\|Ax\|+\|Bx\|\le(\|A\|+\|B\|)\|x\|\) и минимальности операторной нормы \(\|A+B\|\).`],
    [String.raw`При каком условии \(B(E)\) полно?`, String.raw`Если пространство \(E\) банахово (полно), то \(B(E)\) с операторной нормой тоже банахово (без доказательства).`]
  ]
},
{
  id: 15,
  title: 'Примеры ограниченных интегральных операторов в C[a,b] и L₂(a,b)',
  source: 'Фото билета 15 (20261201_140907.jpg) · конспект, фото 14–15',
  body: String.raw`
    <h3>Интегральный оператор с непрерывным ядром в \(C[a,b]\)</h3>
    <div class="note note-thm">
      <p><strong>Теорема (фото 14–15 и билет 15.1):</strong> пусть \((Au)(x)=\int_a^b K(x,y)u(y)\,dy\).</p>
      <div class="formal-line">\[K\in C([a,b]^2) \implies A\in B(C[a,b])\ \text{и}\ \|A\|_C\le M(b-a),\quad\text{где } M=\max_{x,y\in[a,b]}|K(x,y)|.\]</div>
      <p class="plain-explain"><strong>Словами:</strong> непрерывное на квадрате ядро задаёт ограниченный линейный оператор из \(C[a,b]\) в \(C[a,b]\), а его норму оценивает произведение максимума модуля ядра на длину отрезка.</p>
    </div>
    <details class="proof"><summary>Доказательство ограниченности в \(C[a,b]\) (фото 14 и билет 15.1)</summary>
      <ol class="proof-steps">
        <li><p><strong>1. Линейность и максимум ядра.</strong> Линейность \(A\) следует из линейности интеграла. Так как \(K(x,y)\) непрерывна на компакте \([a,b]^2\), по теореме Вейерштрасса существует \(M=\max_{x,y\in[a,b]}|K(x,y)|\lt+\infty\).</p></li>
        <li><p><strong>2. Поточечная оценка интеграла.</strong> Для любой \(u\in C[a,b]\) и любого \(x\in[a,b]\):</p>
        \[|(Au)(x)|=\left|\int_a^b K(x,y)u(y)\,dy\right| \le \int_a^b |K(x,y)|\cdot|u(y)|\,dy \le \int_a^b M\|u\|_C\,dy = M(b-a)\|u\|_C.\]</li>
        <li><p><strong>3. Взятие максимума по \(x\).</strong> Правая часть от \(x\) не зависит, поэтому (с учётом \(Au\in C[a,b]\) ниже):</p>
        \[\|Au\|_C = \max_{x\in[a,b]}|(Au)(x)| \le M(b-a)\|u\|_C \implies \|A\|_C\le M(b-a).\]</li>
      </ol>
    </details>
    <details class="proof"><summary>Упражнение из конспекта (фото 14): доказательство \(Au\in C[a,b]\)</summary>
      <ol class="proof-steps">
        <li><p><strong>1. Равномерная непрерывность ядра (теорема Кантора).</strong> Так как \(K\in C([a,b]^2)\), то \(\forall\varepsilon\gt 0\ \exists\delta\gt 0\), такое что \(\forall x,x',y\in[a,b]\): \(|x-x'|\lt\delta \implies |K(x,y)-K(x',y)|\lt \frac{\varepsilon}{(b-a)(\|u\|_C+1)}\).</p></li>
        <li><p><strong>2. Оценка разности \((Au)(x)-(Au)(x')\).</strong> При \(|x-x'|\lt\delta\):</p>
        \[|(Au)(x)-(Au)(x')|\le \int_a^b |K(x,y)-K(x',y)|\cdot |u(y)|\,dy \lt \frac{\varepsilon}{(b-a)(\|u\|_C+1)}\cdot\|u\|_C(b-a)\lt\varepsilon.\]
        <p>Значит, \(Au\) непрерывна на \([a,b]\), то есть \(Au\in C[a,b]\).</p></li>
      </ol>
    </details>

    <h3>Оператор Гильберта–Шмидта в \(L_2(a,b)\)</h3>
    <div class="note note-thm">
      <p><strong>Теорема (фото 14 и билет 15.2):</strong> пусть \((Au)(x)=\int_a^b K(x,y)u(y)\,dy\).</p>
      <div class="formal-line">\[\int_a^b dx\int_a^b |K(x,y)|^2\,dy \lt +\infty \implies A\in B(L_2(a,b))\ \text{и}\ \|A\|_{L_2}\le \left(\int_a^b dx\int_a^b |K(x,y)|^2\,dy\right)^{1/2}.\]</div>
      <p class="plain-explain"><strong>Словами:</strong> если квадрат модуля ядра интегрируем по всему квадрату, то оператор действует в \(L_2(a,b)\) и его норма не превосходит \(L_2\)-нормы ядра.</p>
    </div>
    <div class="note note-warn"><p><strong>Уточнение к фото 14 конспекта:</strong> на фото 14 написано \(\langle K(x,\cdot),u\rangle^2\) без модулей. Правильно (как в билете 15.2) сначала внести модуль под интеграл, а затем применить Коши–Буняковского к вещественным функциям \(|K(x,\cdot)|\) и \(|u|\).</p></div>
    <details class="proof"><summary>Доказательство ограниченности в \(L_2(a,b)\) (фото 14 и билет 15.2)</summary>
      <ol class="proof-steps">
        <li><p><strong>1. Фиксируем \(x\) и применяем Коши–Буняковского по \(y\).</strong></p>
        \[|(Au)(x)|^2 \le \left(\int_a^b |K(x,y)|\cdot |u(y)|\,dy\right)^2 = \big(|K(x,\cdot)|,|u|\big)^2 \le \|K(x,\cdot)\|^2\|u\|^2 = \left(\int_a^b |K(x,y)|^2\,dy\right)\|u\|^2.\]</li>
        <li><p><strong>2. Интегрируем обе части по \(x\in(a,b)\).</strong> Константа \(\|u\|^2\) выносится за интеграл:</p>
        \[\|Au\|^2 = \int_a^b |(Au)(x)|^2\,dx \le \left(\int_a^b dx\int_a^b |K(x,y)|^2\,dy\right)\|u\|^2.\]</li>
        <li><p><strong>3. Извлекаем корень.</strong> Получаем \(Au\in L_2(a,b)\) и \(\|Au\|\le \left(\int_a^b dx\int_a^b |K(x,y)|^2\,dy\right)^{1/2}\|u\|\), что и даёт оценку для \(\|A\|_{L_2}\).</p></li>
      </ol>
    </details>
    <div class="note note-example"><p><strong>Проверка точности оценки:</strong> при \(K(x,y)\equiv 1\) и \(u(x)\equiv 1\) в обоих пространствах оценка превращается в точное равенство \(\|A\|=b-a\).</p></div>`,
  cards: [
    [String.raw`Какие оценки операторной нормы дают интегральные операторы в \(C[a,b]\) и \(L_2(a,b)\)?`, String.raw`В \(C[a,b]\): \(\|A\|_C\le M(b-a)\) (\(M=\max_{[a,b]^2}|K|\)); в \(L_2(a,b)\): \(\|A\|_{L_2}\le\left(\int_a^b\int_a^b|K(x,y)|^2\,dy\,dx\right)^{1/2}\).`],
    [String.raw`На какой теореме основано доказательство \(Au\in C[a,b]\)?`, String.raw`На теореме Кантора о равномерной непрерывности \(K(x,y)\) на компактном квадрате \([a,b]^2\).`],
    [String.raw`Как устроены 2 главных шага оценки в \(L_2(a,b)\)?`, String.raw`1) При фиксированном \(x\) оценить \(|(Au)(x)|^2\le(|K(x,\cdot)|,|u|)^2\le\left(\int_a^b|K(x,y)|^2\,dy\right)\|u\|^2\) по КБШ; 2) проинтегрировать по \(x\) и извлечь корень.`]
  ]
},
{
  id: 16,
  title: 'Обратный оператор, однозначная разрешимость и резольвента',
  source: 'Фото билета 16 (20261201_140907.jpg, 20261201_140919.jpg) · конспект, фото 16, 34 и 35',
  body: String.raw`
    <h3>Определение обратного оператора</h3>
    <div class="note note-def">
      <p><strong>Обратный оператор (фото 16 и билет 16.1):</strong> пусть \(A:E\to E\) — линейный оператор.</p>
      <div class="formal-line">\[B=A^{-1} \iff \big(AB=I\ \text{и}\ BA=I\big),\]</div>
      <p class="plain-explain"><strong>Словами:</strong> \(A^{-1}\) «отменяет» действие \(A\) с обеих сторон (\(Ix=x\)). В бесконечномерных пространствах обязательно требовать <strong>оба</strong> условия: и правое \(AB=I\), и левое \(BA=I\).</p>
    </div>
    <details class="proof"><summary>Единственность обратного оператора</summary>
      <ol class="proof-steps">
        <li><p><strong>1.</strong> Пусть \(B\) и \(C\) — два обратных к \(A\) оператора, то есть \(BA=I\) и \(AC=I\).</p></li>
        <li><p><strong>2.</strong> По ассоциативности композиции: \(B = BI = B(AC) = (BA)C = IC = C\).</p></li>
      </ol>
    </details>

    <h3>Связь однозначной разрешимости \(Au=f\) с существованием \(A^{-1}\)</h3>
    <div class="note note-thm">
      <p><strong>Теорема (фото 16 и билет 16.2):</strong></p>
      <div class="formal-line">\[\big(\forall f\in E\ \exists!\,u\in E:\ Au=f\big) \iff \exists A^{-1}\qquad (\text{и тогда } u=A^{-1}f).\]</div>
      <p class="plain-explain"><strong>Словами:</strong> уравнение \(Au=f\) имеет ровно одно решение для каждой правой части тогда и только тогда, когда оператор \(A\) обратим.</p>
    </div>
    <div data-diagram="16"></div>
    <details class="proof"><summary>Доказательство равносильности и линейности \(A^{-1}\) (билет 16.2)</summary>
      <ol class="proof-steps">
        <li><p><strong>1. \((\Leftarrow)\) Существование решения.</strong> Пусть \(\exists A^{-1}\). Для любого \(f\in E\) возьмём \(u:=A^{-1}f\): тогда \(Au=A(A^{-1}f)=(AA^{-1})f=If=f\) — решение есть.</p></li>
        <li><p><strong>2. \((\Leftarrow)\) Единственность решения.</strong> Пусть \(Au=f\). Подействуем слева оператором \(A^{-1}\):</p>
        \[A^{-1}(Au)=A^{-1}f \implies (A^{-1}A)u=A^{-1}f \implies u=A^{-1}f.\]
        <p>Любое решение обязано совпасть с \(A^{-1}f\).</p></li>
        <li><p><strong>3. \((\Rightarrow)\) Построение \(B\) и проверка \(AB=BA=I\).</strong> Пусть \(\forall f\in E\ \exists!\,u_f\in E:\ Au_f=f\). Определим \(Bf:=u_f\). Тогда:</p>
        <ul>
          <li>\(\forall f\in E:\ A(Bf)=Au_f=f \implies AB=I\);</li>
          <li>\(\forall u\in E\) положим \(g:=Au\); тогда \(u\) — решение \(Av=g\), и по единственности \(u=u_g=Bg=B(Au) \implies BA=I\).</li>
        </ul></li>
        <li><p><strong>4. Линейность \(B\).</strong> Для любых \(f_1,f_2\in E\) и \(\alpha,\beta\in\mathbb C\):</p>
        \[A(\alpha Bf_1+\beta Bf_2)=\alpha A(Bf_1)+\beta A(Bf_2)=\alpha f_1+\beta f_2.\]
        <p>По единственности решения для правой части \(\alpha f_1+\beta f_2\) имеем \(B(\alpha f_1+\beta f_2)=\alpha Bf_1+\beta Bf_2\). Значит \(B=A^{-1}\) линеен.</p></li>
      </ol>
    </details>
    <div class="note note-nb"><p>По теореме Банаха об обратном операторе (б/д), если \(E\) банахово и \(A\in B(E)\) обратим на всём \(E\), то \(A^{-1}\in B(E)\).</p></div>

    <h3>Сведение интегрального уравнения к \((I-A)u=f\)</h3>
    <div class="note note-nb">
      <div class="formal-line">\[u+\lambda Ku=f \;\overset{A:=-\lambda K}{\Longleftrightarrow}\; (I-A)u=f \;\overset{\exists(I+\lambda K)^{-1}}{\Longleftrightarrow}\; u=(I+\lambda K)^{-1}f.\]</div>
      <p class="plain-explain"><strong>Словами (фото 16 и билет 16.3):</strong> переписав уравнение 2-го рода через \(I-A\), мы сводим вопрос об однозначной разрешимости к вопросу о существовании \((I-A)^{-1}\).</p>
    </div>

    <h3>Резольвента</h3>
    <div class="note note-def">
      <p><strong>Резольвента оператора \(K\) (фото 34–35 и билет 16.4):</strong></p>
      <div class="formal-line">\[R(\lambda,K):=(I-\lambda K)^{-1};\qquad \text{вне полюсов }R(\lambda,K):\quad u-\lambda Ku=f \iff u=R(\lambda,K)f.\]</div>
      <p class="plain-explain"><strong>Словами:</strong> резольвента — это оператор-функция от параметра \(\lambda\), сразу выдающая решение уравнения по правой части \(f\). В записи со знаком плюс (\(u+\lambda Ku=f\)) решением служит \((I+\lambda K)^{-1}f=R(-\lambda,K)f\).</p>
    </div>
    <div class="note note-example"><p><strong>Пример:</strong> для \(K=cI\) имеем \(R(\lambda,K)=\frac{1}{1-\lambda c}I\) при \(\lambda\ne 1/c\); точка \(\lambda=1/c\) — полюс резольвенты (характеристическое число).</p></div>`,
  cards: [
    [String.raw`Запишите определение \(A^{-1}\) и теорему о связи с разрешимостью через \(\iff\) и \(\exists!\).`, String.raw`\(B=A^{-1}\iff(AB=I\text{ и }BA=I)\). Теорема: \((\forall f\in E\ \exists!\,u\in E:\ Au=f)\iff \exists A^{-1}\) (и \(u=A^{-1}f\)).`],
    [String.raw`Как определяется резольвента \(R(\lambda,K)\) и когда верно \(u=R(\lambda,K)f\)?`, String.raw`\(R(\lambda,K)=(I-\lambda K)^{-1}\); вне полюсов резольвенты \(u-\lambda Ku=f \iff u=R(\lambda,K)f\).`]
  ]
},
{
  id: 17,
  title: 'Теорема о ряде Неймана',
  source: 'Фото билета 17 (20261201_140930.jpg) · конспект, фото 16–17 и 24',
  body: String.raw`
    <h3>Формулировка теоремы о ряде Неймана</h3>
    <div class="note note-thm">
      <p><strong>Теорема (ряд Неймана, фото 16 и билет 17.1):</strong></p>
      <div class="formal-line">\[\big(E\text{ банахово},\ A\in B(E),\ \|A\|\lt 1\big) \implies \exists(I-A)^{-1}=\sum_{j=0}^\infty A^j\in B(E)\quad (A^0=I),\qquad \|(I-A)^{-1}\|\le\frac{1}{1-\|A\|}.\]</div>
      <p class="plain-explain"><strong>Словами:</strong> операторный аналог суммы геометрической прогрессии \(\frac{1}{1-q}=\sum_{j=0}^\infty q^j\). Если норма оператора \(A\) строго меньше \(1\), оператор \(I-A\) обратим, а его обратный равен сумме степеней \(A^j\).</p>
    </div>

    <h3>Лемма о норме произведения и полное доказательство теоремы</h3>
    <div class="note note-thm">
      <p><strong>Лемма (фото 16 и билет 17.2):</strong></p>
      <div class="formal-line">\[A,B\in B(E) \implies AB\in B(E)\ \text{и}\ \|AB\|\le\|A\|\cdot\|B\|; \qquad \text{следствие:}\ \forall j\ge 0\quad \|A^j\|\le\|A\|^j.\]</div>
    </div>
    <details class="proof"><summary>Доказательство леммы и следствия \(\|A^j\|\le\|A\|^j\)</summary>
      <ol class="proof-steps">
        <li><p><strong>1. Оценка композиции.</strong> Для любого \(x\in E\) дважды применяем рабочее неравенство <a href="#bilet-11">билета 11</a>:</p>
        \[\|(AB)x\|=\|A(Bx)\|\le \|A\|\cdot\|Bx\|\le \|A\|\cdot\|B\|\cdot\|x\|.\]</li>
        <li><p><strong>2. Переход к операторной норме.</strong> Так как \(\|AB\|\) — наименьшая константа в оценке \(\|(AB)x\|\le C\|x\|\), имеем \(\|AB\|\le\|A\|\|B\|\).</p></li>
        <li><p><strong>3. Индукция по \(j\).</strong> База \(j=0\): \(\|I\|=1=\|A\|^0\); \(j=1\): \(\|A\|=\|A\|^1\). Шаг \(j\to j+1\): \(\|A^{j+1}\|=\|A\cdot A^j\|\le\|A\|\|A^j\|\le\|A\|^{j+1}\).</p></li>
      </ol>
    </details>

    <div class="note note-warn"><p><strong>Главный пробел рукописного билета 17 (фото 140930):</strong> там было написано <em>«доказательство теоремы сложное и громоздкое, не привожу его»</em>. Ниже оно разобрано по 5 простым шагам точно по фото 16–17 конспекта.</p></div>
    <details class="proof"><summary>Полное доказательство теоремы о ряде Неймана (фото 16–17)</summary>
      <ol class="proof-steps">
        <li><p><strong>1. Вводим частичные суммы.</strong> \(S_N:=\sum_{j=0}^N A^j = I+A+\dots+A^N\in B(E)\).</p></li>
        <li><p><strong>2. Доказываем фундаментальность \(\{S_N\}\) в \(B(E)\).</strong> Для любых \(N\in\mathbb N\) и \(p\ge 1\) по неравенству треугольника и лемме \(\|A^j\|\le\|A\|^j\):</p>
        \[\|S_{N+p}-S_N\| = \left\|\sum_{j=N+1}^{N+p} A^j\right\| \le \sum_{j=N+1}^{N+p} \|A\|^j = \|A\|^{N+1}\big(1+\|A\|+\dots+\|A\|^{p-1}\big) \le \frac{\|A\|^{N+1}}{1-\|A\|}\xrightarrow[N\to\infty]{} 0.\]
        <p>Оценка не зависит от \(p\) и стремится к \(0\) (так как \(\|A\|\lt 1\)), значит \(\{S_N\}\) фундаментальна в \(B(E)\).</p></li>
        <li><p><strong>3. Переход к пределу по полноте \(B(E)\).</strong> Так как \(E\) банахово, по <a href="#bilet-14">билету 14</a> пространство \(B(E)\) полно \(\implies \exists S\in B(E):\ \|S-S_N\|\to 0\), то есть \(S=\sum_{j=0}^\infty A^j\).</p></li>
        <li><p><strong>4. Оценка нормы \(\|S\|\).</strong> \(\forall N:\ \|S_N\|\le\sum_{j=0}^N\|A\|^j\le\frac{1}{1-\|A\|}\). Переходя к пределу \(N\to\infty\) (так как \(\big|\|S\|-\|S_N\|\big|\le\|S-S_N\|\to 0\)), получаем \(\|S\|\le\frac{1}{1-\|A\|}\).</p></li>
        <li><p><strong>5. Проверка \(S=(I-A)^{-1}\) через телескопическую сумму.</strong> Раскрывая скобки, видим сокращение всех средних членов:</p>
        \[(I-A)S_N=(I-A)(I+A+\dots+A^N)=I-A^{N+1}=S_N(I-A).\]
        <p>При \(N\to\infty\): \(\|(I-A)S-(I-A)S_N\|\le\|I-A\|\|S-S_N\|\to 0\) и \(\|A^{N+1}\|\le\|A\|^{N+1}\to 0\). Значит</p>
        \[(I-A)S = \lim_{N\to\infty}(I-A^{N+1}) = I,\qquad S(I-A)=I \implies S=(I-A)^{-1}.\]</li>
      </ol>
    </details>

    <h3>Что это даёт для интегрального уравнения и круги сходимости</h3>
    <div class="note note-summary">
      <p><strong>Применение к \(u+\lambda Ku=f\) (положим \(A=-\lambda K\), \(\|A\|=|\lambda|\|K\|\)):</strong></p>
      <div class="formal-line">\[|\lambda|\lt\frac{1}{\|K\|} \implies \exists(I+\lambda K)^{-1},\qquad u=(I+\lambda K)^{-1}f=\sum_{j=0}^\infty(-\lambda K)^j f.\]</div>
      <p class="plain-explain"><strong>Если известна лишь оценка \(\|K\|\le C\):</strong> тогда \(|\lambda|\lt\frac{1}{C} \implies |\lambda|\lt\frac{1}{\|K\|}\), то есть ряд Неймана гарантированно сходится в меньшем круге \(|\lambda|\lt\frac{1}{C}\).</p>
    </div>
    <div data-diagram="17"></div>
    <div class="note note-warn"><p><strong>Внимание на модули и строгость знака:</strong> в билете 17.3 (<code>140930.jpg</code>) дважды пропущен модуль у \(\lambda\), а на фото 24 конспекта стоит нестрогое \(\le\). Правильно всегда писать строго с модулем: \(|\lambda|\lt 1/\|K\|\) и \(|\lambda|\lt 1/C\).</p></div>`,
  cards: [
    [String.raw`Сформулируйте теорему о ряде Неймана в кванторах/импликации.`, String.raw`\((E\text{ банахово},\ A\in B(E),\ \|A\|\lt 1)\implies \exists(I-A)^{-1}=\sum_{j=0}^\infty A^j\in B(E)\) и \(\|(I-A)^{-1}\|\le\frac{1}{1-\|A\|}\).`],
    [String.raw`Назовите 5 шагов доказательства теоремы о ряде Неймана.`, String.raw`1) \(S_N=\sum_{j=0}^N A^j\); 2) \(\|S_{N+p}-S_N\|\le\frac{\|A\|^{N+1}}{1-\|A\|}\to 0\); 3) полнота \(B(E)\implies S_N\to S\); 4) \(\|S\|\le\frac{1}{1-\|A\|}\); 5) \((I-A)S_N=I-A^{N+1}\to I\implies S=(I-A)^{-1}\).`],
    [String.raw`В каком круге гарантирована сходимость для \(u+\lambda Ku=f\) при \(\|K\|\le C\)?`, String.raw`В открытом круге \(|\lambda|\lt 1/C\) (вложенном в круг \(|\lambda|\lt 1/\|K\|\)).`]
  ]
},
{
  id: 18,
  title: 'Сходимость ряда Неймана для оператора Вольтерра в L₂[a,b] и C[a,b]',
  source: 'Фото билета 18 (20261201_140930.jpg, 20261201_140939.jpg) · конспект, фото 18–24',
  body: String.raw`
    <h3>Постановка задачи и отличие от Фредгольма</h3>
    <div class="note note-thm">
      <p><strong>Теорема (фото 18–23):</strong> пусть \(-\infty\lt a\lt b\lt +\infty\), \((Vu)(x)=\int_a^x V(x,y)u(y)\,dy\), ядро ограничено: \(\exists C\gt 0:\ |V(x,y)|\le C\) при \(a\le y\le x\le b\).</p>
      <div class="formal-line">\[\forall\lambda\in\mathbb C:\quad \exists(I+\lambda V)^{-1}=\sum_{j=0}^\infty(-\lambda V)^j\in B(E),\qquad \forall f\in E\ \exists!\,u=(I+\lambda V)^{-1}f.\]</div>
      <p class="plain-explain"><strong>Словами:</strong> в \(L_2(a,b)\) (а при непрерывном ядре \(V\) — и в \(C[a,b]\)) ряд Неймана для оператора Вольтерра сходится при <strong>любом \(\lambda\in\mathbb C\)</strong>, потому что переменный верхний предел даёт в знаменателе факториал \(j!\).</p>
    </div>

    <h3>Итерированные ядра</h3>
    <div class="note note-def">
      <p><strong>Итерированные ядра \(V_j(x,y)\) (фото 18–20 и билет 18.2):</strong></p>
      <div class="formal-line">\[(V^j u)(x)=\int_a^x V_j(x,y)u(y)\,dy;\qquad V_1(x,y)=V(x,y),\quad V_j(x,y)=\int_y^x V(x,s)V_{j-1}(s,y)\,ds\ (j\ge 2).\]</div>
      <p class="plain-explain"><strong>Словами:</strong> любая степень оператора Вольтерра снова является оператором Вольтерра, а её ядро получается рекуррентным интегрированием по треугольнику \(y\le s\le x\).</p>
    </div>
    <div data-diagram="18"></div>
    <details class="proof"><summary>Вывод формулы итерированных ядер (фото 18–20)</summary>
      <ol class="proof-steps">
        <li><p><strong>1. База \(j=2\) и смена порядка интегрирования.</strong> В \((V^2 u)(x)=\int_a^x V(x,s)\left(\int_a^s V(s,y)u(y)\,dy\right)ds\) область — треугольник \(a\le y\le s\le x\). Меняя порядок интегрирования (фиксируем \(y\in[a,x]\), тогда \(s\in[y,x]\)):</p>
        \[(V^2 u)(x)=\int_a^x u(y)\left(\int_y^x V(x,s)V(s,y)\,ds\right)dy=\int_a^x V_2(x,y)u(y)\,dy.\]</li>
        <li><p><strong>2. Шаг индукции \(j-1\to j\).</strong> Подставляя \((V^{j-1}u)(s)=\int_a^s V_{j-1}(s,y)u(y)\,dy\) в \(V(V^{j-1}u)(x)\) и меняя пределы точно так же:</p>
        \[(V^j u)(x)=\int_a^x u(y)\left(\int_y^x V(x,s)V_{j-1}(s,y)\,ds\right)dy = \int_a^x V_j(x,y)u(y)\,dy.\]</li>
      </ol>
    </details>

    <h3>Оценка \(|V_j|\) и сходимость в \(L_2(a,b)\)</h3>
    <div class="note note-warn"><p><strong>Две важные пометки:</strong> (1) В рукописном билете 18 (<code>140939.jpg</code>) все доказательства ниже были пропущены. (2) На <strong>фото 23 конспекта</strong> три арифметические ошибки: вместо \(\frac{j^2}{(2j-1)2j}\le \frac{1}{2}\) написано \(\le\frac{1}{8}\), затем извлечён корень как \(\frac{1}{4}\) и получена сумма \(\le\frac{1}{4}e^{C(b-a)|\lambda|}\) (ложно уже при \(j=0\), ведь \(\|I\|=1\)). Ниже — чистый верный расчёт.</p></div>
    <details class="proof"><summary>Доказательство оценки \(|V_j|\) и сходимости в \(L_2(a,b)\) (фото 20–23)</summary>
      <ol class="proof-steps">
        <li><p><strong>1. Разминка для \(j=1,2,3\) (фото 21–22).</strong> При \(a\le y\le x\le b\) и \(|V|\le C\):</p>
        \[|V_1|\le C,\qquad |V_2(x,y)|\le\int_y^x C^2\,ds = C^2(x-y),\qquad |V_3(x,y)|\le\int_y^x C^3(s-y)\,ds = C^3\frac{(x-y)^2}{2}.\]</li>
        <li><p><strong>2. Индукция для \(|V_j(x,y)|\le C^j\frac{(x-y)^{j-1}}{(j-1)!}\).</strong> База \(j=1\) верна. Шаг \(j-1\to j\):</p>
        \[|V_j(x,y)|\le \int_y^x C\cdot C^{j-1}\frac{(s-y)^{j-2}}{(j-2)!}\,ds = C^j\left[\frac{(s-y)^{j-1}}{(j-1)!}\right]_{s=y}^{s=x} = C^j\frac{(x-y)^{j-1}}{(j-1)!}.\]</li>
        <li><p><strong>3. Оценка \(L_2\)-нормы через Гильберта–Шмидта.</strong> По <a href="#bilet-1">билету 1</a> и <a href="#bilet-15">билету 15</a> (продолжив \(V_j\) нулём при \(y\gt x\)):</p>
        \[\|V^j\|_{L_2}^2 \le \int_a^b dx\int_a^x |V_j(x,y)|^2\,dy \le \frac{C^{2j}}{((j-1)!)^2}\int_a^b dx\int_a^x (x-y)^{2j-2}\,dy.\]
        <p>Считаем внутренний и внешний интегралы:</p>
        \[\int_a^x (x-y)^{2j-2}\,dy = \frac{(x-a)^{2j-1}}{2j-1},\qquad \int_a^b \frac{(x-a)^{2j-1}}{2j-1}\,dx = \frac{(b-a)^{2j}}{(2j-1)\cdot 2j}.\]</li>
        <li><p><strong>4. Переход к \(j!\).</strong> При всех \(j\ge 1\) имеем \(2j-1\ge j\) и \(2j\ge j \implies (2j-1)\cdot 2j\ge j^2 \implies ((j-1)!)^2(2j-1)2j \ge (j!)^2\). Отсюда</p>
        \[\|V^j\|_{L_2}^2 \le \frac{C^{2j}(b-a)^{2j}}{(j!)^2} \implies \|V^j\|_{L_2} \le \frac{C^j(b-a)^j}{j!}\qquad (\text{верно и при }j=0:\ \|I\|=1).\]</li>
        <li><p><strong>5. Сходимость ряда Неймана \(\forall\lambda\in\mathbb C\).</strong></p>
        \[\sum_{j=0}^\infty \|(-\lambda V)^j\|_{L_2} \le \sum_{j=0}^\infty \frac{\big(|\lambda|C(b-a)\big)^j}{j!} = e^{|\lambda|C(b-a)} \lt +\infty.\]
        <p>Отсюда \(\{S_N=\sum_{j=0}^N(-\lambda V)^j\}\) фундаментальна в полном пространстве \(B(L_2(a,b))\), сходится к \(S\in B(L_2)\), а так как \(\|(-\lambda V)^{N+1}\|\to 0\), то \((I+\lambda V)S=S(I+\lambda V)=I\), то есть \(S=(I+\lambda V)^{-1}\).</p></li>
      </ol>
    </details>

    <h3>Сходимость в \(C[a,b]\)</h3>
    <details class="proof"><summary>Доказательство для \(C[a,b]\) (упражнение с фото 23, пропущено в билете 18)</summary>
      <ol class="proof-steps">
        <li><p><strong>1. Действие в \(C[a,b]\).</strong> При непрерывном ядре \(V(x,y)\) на \(a\le y\le x\le b\) оператор \(V\) переводит \(C[a,b]\) в \(C[a,b]\) (аналогично <a href="#bilet-15">билету 15</a>).</p></li>
        <li><p><strong>2. Индуктивная оценка \(|(V^j u)(x)|\le \frac{C^j(x-a)^j}{j!}\|u\|_C\).</strong> База \(j=1\): \(|(Vu)(x)|\le\int_a^x C\|u\|_C\,dy = C(x-a)\|u\|_C\). Шаг \(j-1\to j\):</p>
        \[|(V^j u)(x)|=|V(V^{j-1}u)(x)|\le \int_a^x C\cdot\frac{C^{j-1}(s-a)^{j-1}}{(j-1)!}\|u\|_C\,ds = \frac{C^j(x-a)^j}{j!}\|u\|_C.\]</li>
        <li><p><strong>3. Норма и сходимость \(\forall\lambda\in\mathbb C\).</strong> Заменяя \(x-a\le b-a\) и беря \(\max\), получаем \(\|V^j\|_C\le \frac{C^j(b-a)^j}{j!}\), откуда \(\sum_{j=0}^\infty\|(-\lambda V)^j\|_C\le e^{|\lambda|C(b-a)}\lt +\infty\), и в полном пространстве \(B(C[a,b])\) ряд Неймана сходится к \((I+\lambda V)^{-1}\).</p></li>
      </ol>
    </details>
    <div class="note note-summary">
      <p><strong>Итоговая цепочка оценок (для обоих пространств \(L_2(a,b)\) и \(C[a,b]\)):</strong></p>
      <div class="formal-line">\[|V|\le C \implies |V_j|\le C^j\frac{(x-y)^{j-1}}{(j-1)!} \implies \|V^j\|\le\frac{C^j(b-a)^j}{j!} \implies \sum_{j=0}^\infty\|(-\lambda V)^j\|\le e^{|\lambda|C(b-a)}\lt\infty\ \forall\lambda\in\mathbb C.\]</div>
    </div>`,
  cards: [
    [String.raw`Как задаются итерированные ядра \(V_j(x,y)\) и какова оценка \(|V_j|\) при \(|V|\le C\)?`, String.raw`\(V_1=V\), \(V_j(x,y)=\int_y^x V(x,s)V_{j-1}(s,y)\,ds\); по индукции \(|V_j(x,y)|\le C^j\frac{(x-y)^{j-1}}{(j-1)!}\).`],
    [String.raw`Какова оценка \(\|V^j\|\) в \(L_2(a,b)\) и \(C[a,b]\) и почему ряд сходится при всех \(\lambda\in\mathbb C\)?`, String.raw`В обоих пространствах \(\|V^j\|\le \frac{C^j(b-a)^j}{j!}\), поэтому \(\sum_{j=0}^\infty\|(-\lambda V)^j\|\le e^{|\lambda|C(b-a)}\lt\infty\) для любого \(\lambda\in\mathbb C\).`]
  ]
},
{
  id: 19,
  title: 'Метод последовательных приближений и связь с рядом Неймана',
  source: 'Фото билета 19 (20261201_140950.jpg) · конспект, фото 17–19',
  body: String.raw`
    <h3>Схема метода последовательных приближений</h3>
    <div class="note note-def">
      <p><strong>Итерационная схема для \(u+\lambda Au=f\) (фото 17 и билет 19.1):</strong> переписываем уравнение как \(u=f-\lambda Au\) (задача о неподвижной точке) и строим последовательность:</p>
      <div class="formal-line">\[u_0=0,\qquad u_n=f-\lambda Au_{n-1}\quad (n\ge 1).\]</div>
      <p class="plain-explain"><strong>Первые члены:</strong> \(u_1=f\); \(u_2=f-\lambda Af=(I-\lambda A)f\); \(u_3=\big(I-\lambda A+(-\lambda A)^2\big)f\).</p>
    </div>

    <h3>Связь с рядом Неймана и прямой предельный переход</h3>
    <div class="note note-thm">
      <p><strong>Теорема (билет 19.2):</strong> пусть \(E\) банахово, \(A\in B(E)\), \(S_N:=\sum_{j=0}^N(-\lambda A)^j\).</p>
      <div class="formal-line">\[1)\ u_0=0 \implies \forall n\ge 1:\ u_n=S_{n-1}f=\sum_{j=0}^{n-1}(-\lambda A)^j f; \qquad 2)\ \big(S_N\to (I+\lambda A)^{-1}\big) \implies u_n\to u=(I+\lambda A)^{-1}f.\]</div>
      <p class="plain-explain"><strong>Словами:</strong> \(n\)-е приближение метода — это просто \(n\)-я частичная сумма ряда Неймана, применённая к правой части \(f\). Значит, при \(|\lambda|\lt 1/\|A\|\) (а для Вольтерра — при всех \(\lambda\)) метод сходится к единственному решению.</p>
    </div>
    <div class="note note-warn"><p><strong>Описка в рукописном билете 19 (фото 140950):</strong> в трёх местах потерян знак минус внутри \((-\lambda A)^j\) (написано \((\lambda A)^j\)). Для уравнения \(u+\lambda Au=f\) знаки обязаны чередоваться!</p></div>
    <details class="proof"><summary>Доказательство (индукция, сходимость и прямой предельный переход с фото 17)</summary>
      <ol class="proof-steps">
        <li><p><strong>1. Индукция для \(u_n = \sum_{j=0}^{n-1}(-\lambda A)^j f\).</strong> База \(n=1\): \(u_1=f=S_0 f\). Шаг \(n-1\to n\):</p>
        \[u_n = f - \lambda A\left(\sum_{j=0}^{n-2}(-\lambda A)^j f\right) = f + \sum_{j=0}^{n-2}(-\lambda A)^{j+1}f = \sum_{j=0}^{n-1}(-\lambda A)^j f = S_{n-1}f.\]
        <p>(При произвольном старте \(u_0\in E\): \(u_n=S_{n-1}f+(-\lambda A)^n u_0\), и при \(|\lambda|\|A\|\lt 1\) хвост \((-\lambda A)^n u_0\to 0\).)</p></li>
        <li><p><strong>2. Сходимость из ряда Неймана.</strong> Если \(S_{n-1}\to (I+\lambda A)^{-1}\) в \(B(E)\), то \(\|u_n-(I+\lambda A)^{-1}f\|\le\|S_{n-1}-(I+\lambda A)^{-1}\|\cdot\|f\|\to 0\).</p></li>
        <li><p><strong>3. Прямой предельный переход (NB фото 17).</strong> Если напрямую доказано, что \(\{u_n\}\) фундаментальна в полном \(E\), то \(\exists u=\lim_{n\to\infty}u_n\). Так как \(A\in B(E)\) непрерывен (<a href="#bilet-13">билет 13</a>), в \(u_n=f-\lambda Au_{n-1}\) переставляем \(A\) с пределом (<a href="#bilet-12">билет 12</a>):</p>
        \[u=\lim_{n\to\infty}u_n = f-\lambda\lim_{n\to\infty}Au_{n-1} = f-\lambda A\left(\lim_{n\to\infty}u_{n-1}\right)=f-\lambda Au \implies u+\lambda Au=f.\]</li>
      </ol>
    </details>

    <h3>Разобранный пример из конспекта (фото 17–18)</h3>
    <div data-diagram="19"></div>
    <div class="note note-example"><p><strong>Пример (фото 17–18):</strong> \(u(x)=f(x)+\lambda\int_0^x e^{x-t}u(t)\,dt\) (\(u_0=0\), \(u_1=f\)).</p></div>
    <details class="proof"><summary>Вычисление \(u_2, u_3, \dots, u_n\) переменой порядка интегрирования (фото 17–18)</summary>
      <ol class="proof-steps">
        <li><p><strong>1. Второе приближение:</strong> \(u_2(x)=f(x)+\lambda\int_0^x e^{x-t}f(t)\,dt\).</p></li>
        <li><p><strong>2. Третье приближение и смена пределов.</strong> Подставляем \(u_2\), упрощаем \(e^{x-t}e^{t-s}=e^{x-s}\) и меняем порядок интегрирования на треугольнике \(0\le s\le t\le x\):</p>
        \[\int_0^x dt\int_0^t e^{x-s}f(s)\,ds = \int_0^x e^{x-s}f(s)\left(\int_s^x dt\right)ds = \int_0^x e^{x-s}(x-s)f(s)\,ds.\]
        <p>Отсюда \(u_3(x)=f(x)+\lambda\int_0^x e^{x-t}\big(1+\lambda(x-t)\big)f(t)\,dt\).</p></li>
        <li><p><strong>3. Общий член \(u_n\) и предел.</strong> По индукции собираем ряд экспоненты:</p>
        \[u_n(x)=f(x)+\lambda\int_0^x e^{x-t}\left(\sum_{j=0}^{n-2}\frac{\lambda^j(x-t)^j}{j!}\right)f(t)\,dt \xrightarrow[n\to\infty]{} f(x)+\lambda\int_0^x e^{(\lambda+1)(x-t)}f(t)\,dt.\]</li>
      </ol>
    </details>`,
  cards: [
    [String.raw`Как связаны итерации \(u_0=0, u_n=f-\lambda Au_{n-1}\) с рядом Неймана?`, String.raw`\(\forall n\ge 1:\ u_n=S_{n-1}f=\sum_{j=0}^{n-1}(-\lambda A)^j f\). Сходимость ряда Неймана влечёт \(u_n\to (I+\lambda A)^{-1}f\).`],
    [String.raw`Как напрямую доказать, что предел фундаментальной \(\{u_n\}\) решает \(u+\lambda Au=f\)?`, String.raw`Полнота \(E\implies u_n\to u\); ограниченность \(A\implies\) непрерывность \(A\implies\) в \(u_n=f-\lambda Au_{n-1}\) переходим к пределу и получаем \(u=f-\lambda Au\).`]
  ]
},
{
  id: 20,
  title: 'Метод Лапласа и уравнение Абеля первого рода',
  source: 'Фото билета 20 (20261201_140950.jpg, 20261201_141003.jpg, 20261201_141012.jpg) · конспект, фото 24–28',
  body: String.raw`
    <h3>Преобразование Лапласа и формула обращения</h3>
    <div class="note note-def">
      <p><strong>Прямое и обратное (Бромвича) преобразования Лапласа (фото 24 и билет 20.1):</strong> для \(u\) на \([0,+\infty)\) с \(|u(x)|\le Me^{ax}\):</p>
      <div class="formal-line">\[\widehat u(p)=(\mathcal L u)(p)=\int_0^\infty e^{-px}u(x)\,dx,\qquad (\mathcal L^{-1}\widehat u)(x)=\frac{1}{2\pi i}\int_{c-i\infty}^{c+i\infty} e^{px}\widehat u(p)\,dp,\]</div>
      <p class="plain-explain"><strong>Где берётся \(c\):</strong> вертикальная прямая \(\operatorname{Re} p=c\) выбирается правее всех особых точек (вычетов) образа \(\widehat u(p)\).</p>
    </div>
    <div data-diagram="20"></div>

    <h3>Свёртка и теорема о свёртке</h3>
    <div class="note note-def">
      <div class="formal-line">\[(f*g)(x):=\int_0^x f(t)g(x-t)\,dt.\]</div>
    </div>
    <div class="note note-thm">
      <p><strong>Теорема о свёртке (фото 24 и билет 20.3):</strong></p>
      <div class="formal-line">\[\mathcal L(f*g)(p) = (\mathcal L f)(p)\cdot(\mathcal L g)(p).\]</div>
      <p class="plain-explain"><strong>Словами:</strong> преобразование Лапласа превращает сложную интегральную свёртку в обычное умножение образов.</p>
    </div>
    <details class="proof"><summary>Доказательство теоремы о свёртке (фото 24)</summary>
      <ol class="proof-steps">
        <li><p><strong>1. Перестановка пределов интегрирования.</strong> Область \(0\le t\le x\lt\infty\) записываем как \(0\le t\lt\infty,\ t\le x\lt\infty\):</p>
        \[\mathcal L(f*g)(p)=\int_0^\infty e^{-px}\left(\int_0^x f(t)g(x-t)\,dt\right)dx = \int_0^\infty f(t)\left(\int_t^\infty e^{-px}g(x-t)\,dx\right)dt.\]</li>
        <li><p><strong>2. Замена \(s=x-t\) (\(x=t+s,\ dx=ds\)).</strong> Интегралы разделяются:</p>
        \[\mathcal L(f*g)(p)=\int_0^\infty f(t)\left(\int_0^\infty e^{-p(t+s)}g(s)\,ds\right)dt = \left(\int_0^\infty e^{-pt}f(t)\,dt\right)\left(\int_0^\infty e^{-ps}g(s)\,ds\right)=(\mathcal Lf)(p)(\mathcal Lg)(p).\]</li>
      </ol>
    </details>

    <h3>Метод Лапласа для уравнений с разностным ядром</h3>
    <div class="note note-def">
      <p>Если \(K(x,t)=k(x-t)\), то уравнение Вольтерра \(u(x)+\lambda\int_0^x k(x-t)u(t)\,dt=f(x)\) имеет вид \(u+\lambda(k*u)=f\):</p>
      <div class="formal-line">\[u+\lambda(k*u)=f \;\xrightarrow{\mathcal L}\; \widehat u+\lambda\widehat k\widehat u=\widehat f \iff \widehat u(p)=\frac{\widehat f(p)}{1+\lambda\widehat k(p)} \;\xrightarrow{\mathcal L^{-1}}\; u(x).\]</div>
    </div>
    <details class="proof"><summary>Два примера метода Лапласа из конспекта (фото 25 и 27–28)</summary>
      <ol class="proof-steps">
        <li><p><strong>1. Пример 1 (фото 25):</strong> \(u(x)=1+2\sin x-\int_0^x u(t)\,dt\). Так как \(\widehat 1=\frac{1}{p}\), \(\widehat{\sin x}=\frac{1}{p^2+1}\):</p>
        \[\widehat u=\frac{1}{p}+\frac{2}{p^2+1}-\frac{1}{p}\widehat u \implies \frac{p+1}{p}\widehat u=\frac{(p+1)^2}{p(p^2+1)} \implies \widehat u=\frac{p+1}{p^2+1} \implies u(x)=\cos x+\sin x.\]</li>
        <li><p><strong>2. Пример 3 с вычетами (фото 27–28):</strong> \(u(x)=1-\lambda\int_0^x(x-t)u(t)\,dt\) (\(\lambda\gt 0\)). Из \(\mathcal L(x)=\frac{1}{p^2}\) имеем \(\widehat u=\frac{1}{p}-\frac{\lambda}{p^2}\widehat u \implies \widehat u=\frac{p}{p^2+\lambda}\). Замыкаем контур Бромвича влево (\(x\gt 0\), простые полюсы \(p=\pm i\sqrt\lambda\)):</p>
        \[u(x)=\sum_{\pm}\operatorname{res}_{p=\pm i\sqrt\lambda}\frac{p e^{px}}{p^2+\lambda} = \frac{i\sqrt\lambda e^{i\sqrt\lambda x}}{2i\sqrt\lambda}+\frac{-i\sqrt\lambda e^{-i\sqrt\lambda x}}{-2i\sqrt\lambda}=\cos(\sqrt\lambda\,x).\]</li>
      </ol>
    </details>

    <h3>Уравнение Абеля первого рода</h3>
    <div class="note note-example">
      <p><strong>Физическая задача (спуск без трения, фото 25):</strong> \(\frac{v^2}{2}+gy=gy_0 \implies v=\sqrt{2g(y_0-y)}\), время спуска \(T(y_0)=\int_0^{y_0}\frac{s'(y)\,dy}{\sqrt{2g(y_0-y)}}\). Положив \(x=y_0\), \(u(y)=s'(y)\), \(f(x)=\sqrt{2g}\,T(x)\), получаем <strong>уравнение Абеля 1-го рода</strong>:</p>
      \[\int_0^x \frac{u(y)}{\sqrt{x-y}}\,dy = f(x).\]
    </div>
    <div class="note note-thm">
      <p><strong>Формула обращения Абеля (фото 26–27):</strong></p>
      <div class="formal-line">\[f\in C^1[0,b] \implies u(x)=\frac{1}{\pi}\frac{d}{dx}\int_0^x \frac{f(y)}{\sqrt{x-y}}\,dy = \frac{1}{\pi}\left(\frac{f(0)}{\sqrt x}+\int_0^x\frac{f'(y)}{\sqrt{x-y}}\,dy\right).\]</div>
    </div>
    <details class="proof"><summary>Решение уравнения Абеля методом Лапласа (фото 26–27)</summary>
      <ol class="proof-steps">
        <li><p><strong>1. Запись через свёртку.</strong> При \(k(x):=x^{-1/2}\) уравнение принимает вид \(k*u=f\).</p></li>
        <li><p><strong>2. Образ ядра \(\mathcal L(x^{-1/2})\) (фото 26).</strong> При \(p\gt 0\) делаем замену \(z=px\) (\(dx=dz/p\)) и используем \(\Gamma(\alpha)=\int_0^\infty z^{\alpha-1}e^{-z}\,dz\):</p>
        \[\widehat k(p)=\int_0^\infty e^{-px}x^{-1/2}\,dx = \frac{1}{\sqrt p}\int_0^\infty z^{-1/2}e^{-z}\,dz = \frac{\Gamma(1/2)}{\sqrt p} = \sqrt{\frac{\pi}{p}}.\]</li>
        <li><p><strong>3. Вынос \(\frac{d}{dx}\) в интеграле Бромвича (фото 26).</strong> Из \(\sqrt{\frac{\pi}{p}}\,\widehat u=\widehat f\) получаем</p>
        \[\widehat u(p)=\sqrt{\frac{p}{\pi}}\,\widehat f(p)=\frac{p}{\pi}\left(\sqrt{\frac{\pi}{p}}\,\widehat f(p)\right)=\frac{p}{\pi}\mathcal L(k*f)(p).\]
        <p>В формуле Бромвича заменяем \(p e^{px}=\frac{d}{dx}(e^{px})\) и выносим производную за интеграл:</p>
        \[u(x)=\frac{1}{2\pi i}\int_{1-i\infty}^{1+i\infty} e^{px}\frac{p}{\pi}\mathcal L(k*f)(p)\,dp = \frac{1}{\pi}\frac{d}{dx}(k*f)(x) = \frac{1}{\pi}\frac{d}{dx}\int_0^x\frac{f(y)}{\sqrt{x-y}}\,dy.\]
        <p><em>Строгое обоснование:</em> \(\mathcal L(h')=p\widehat h-h(0)\) для \(h=k*f\), где \(h(0)=0\) (так как \(|h(x)|\le 2\|f\|_C\sqrt x\to 0\)).</p></li>
        <li><p><strong>4. Явное дифференцирование по Лейбницу (фото 27).</strong> Замена \(s=\sqrt{x-y}\) (\(\frac{dy}{\sqrt{x-y}}=-2\,ds\)) убирает особенность:</p>
        \[\int_0^x\frac{f(y)}{\sqrt{x-y}}\,dy = 2\int_0^{\sqrt x} f(x-s^2)\,ds.\]
        <p>Дифференцируем по \(x\) (по верхнему пределу и под интегралом) и возвращаемся к \(y=x-s^2\):</p>
        \[2\frac{d}{dx}\int_0^{\sqrt x} f(x-s^2)\,ds = 2\left(f(0)\cdot\frac{1}{2\sqrt x} + \int_0^{\sqrt x} f'(x-s^2)\,ds\right) = \frac{f(0)}{\sqrt x} + \int_0^x\frac{f'(y)}{\sqrt{x-y}}\,dy.\]
        <p>Деление на \(\pi\) завершает вывод.</p></li>
      </ol>
    </details>
    <details class="proof"><summary>Дополнительно: \(\Gamma(1/2)=\sqrt\pi\) и проверка на \(f(x)=x\)</summary>
      <ol class="proof-steps">
        <li><p><strong>1. Вычисление \(\Gamma(1/2)\).</strong> При \(z=t^2\): \(\Gamma(1/2)=\int_{-\infty}^\infty e^{-t^2}\,dt\), и в полярных координатах \(\Gamma(1/2)^2=\int_0^{2\pi}d\varphi\int_0^\infty re^{-r^2}\,dr=\pi \implies \Gamma(1/2)=\sqrt\pi\).</p></li>
        <li><p><strong>2. Проверка на \(f(x)=x\).</strong> Формула даёт \(u(x)=\frac{2}{\pi}\sqrt x\); подстановка \(y=xt\) возвращает \(\int_0^x\frac{\frac{2}{\pi}\sqrt y}{\sqrt{x-y}}\,dy=\frac{2x}{\pi}\int_0^1\sqrt{\frac{t}{1-t}}\,dt=x\).</p></li>
      </ol>
    </details>`,
  cards: [
    [String.raw`Как звучит теорема о свёртке для преобразования Лапласа?`, String.raw`Для \((f*g)(x)=\int_0^x f(t)g(x-t)\,dt\) выполнено \(\mathcal L(f*g)(p)=\mathcal Lf(p)\cdot\mathcal Lg(p)\).`],
    [String.raw`Как находят \(\mathcal L(x^{-1/2})\)?`, String.raw`Заменой \(z=px\) (\(p\gt 0\)): \(\frac{1}{\sqrt p}\int_0^\infty z^{-1/2}e^{-z}\,dz=\frac{\Gamma(1/2)}{\sqrt p}=\sqrt{\frac{\pi}{p}}\).`],
    [String.raw`Назовите обе формы решения уравнения Абеля \(\int_0^x\frac{u(y)}{\sqrt{x-y}}\,dy=f(x)\).`, String.raw`\(u(x)=\frac{1}{\pi}\frac{d}{dx}\int_0^x\frac{f(y)}{\sqrt{x-y}}\,dy = \frac{1}{\pi}\left(\frac{f(0)}{\sqrt x}+\int_0^x\frac{f'(y)}{\sqrt{x-y}}\,dy\right)\).`]
  ]
}
);
