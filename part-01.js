window.TICKETS.push(
{
  id: 1,
  title: 'Интегральные уравнения и оператор Гильберта–Шмидта',
  source: 'Фото билета 20261201_140622.jpg · конспект, фото 1–5 и 14',
  body: String.raw`
    <h3>Общий вид линейного интегрального уравнения</h3>
    <div class="note note-def">
      <p><strong>Общий вид линейного интегрального уравнения:</strong></p>
      <div class="formal-line">\[C(x)u(x)+\lambda\int_a^b K(x,y)u(y)\,dy=f(x).\]</div>
      <p class="plain-explain"><strong>Расшифровка:</strong> \(u\) — неизвестная функция; \(f\) — правая часть; \(K(x,y)\) — ядро; \(C(x)\) — коэффициент; \(\lambda\in\mathbb C\) — спектральный параметр.</p>
    </div>
    <div class="note note-def">
      <p><strong>Интегральный оператор \(K\) и линейность уравнения:</strong></p>
      <div class="formal-line">\[(Ku)(x)=\int_a^b K(x,y)u(y)\,dy,\qquad (Au)(x)=C(x)u(x)+\lambda(Ku)(x).\]
      \[A\text{ линеен} \iff \forall\alpha,\beta\in\mathbb C\ \forall u,v:\quad A(\alpha u+\beta v)=\alpha Au+\beta Av.\]</div>
      <p class="plain-explain"><strong>Словами:</strong> оператор \(K\) берёт функцию \(u(y)\), умножает на ядро и интегрирует по \(y\) — остаётся функция от \(x\). Так как интеграл линеен, оператор \(A\) линеен, поэтому уравнение \(Au=f\) называется линейным.</p>
    </div>
    <div class="note note-nb"><p>Для контраста (фото 1): \(u'(x)=u(u(x))\) — функционально-дифференциальное, а \(u'(x)+\int_a^b u(t)\,dt=f(x)\) — интегро-дифференциальное уравнение (не чисто интегральное).</p></div>

    <h3>Однородные и неоднородные уравнения</h3>
    <div class="note note-def">
      <div class="formal-line">\[\text{Уравнение }Au=f\text{ однородно} \iff f\equiv 0\quad (Au=0); \qquad \text{неоднородно} \iff f\not\equiv 0.\]</div>
    </div>
    <div class="note note-thm">
      <p><strong>Структура множества решений (фото 2):</strong></p>
      <div class="formal-line">\[Au=0,\ Av=0 \implies \forall\alpha,\beta\in\mathbb C:\ A(\alpha u+\beta v)=0; \qquad U_{\text{о.н.}}=U_{\text{ч.н.}}+U_{\text{о.о.}}.\]</div>
      <p class="plain-explain"><strong>Словами:</strong> решения однородного уравнения образуют линейное пространство; любое решение неоднородного уравнения равно сумме одного частного решения и некоторого решения однородного уравнения.</p>
    </div>
    <details class="proof"><summary>Доказательство линейной структуры решений (фото 2)</summary>
      <ol class="proof-steps">
        <li><p><strong>1. Решения \(Au=0\) образуют линейное пространство.</strong> Пусть \(Au=0\), \(Av=0\) и \(\alpha,\beta\in\mathbb C\). По линейности \(A\):</p>
        \[A(\alpha u+\beta v)=\alpha Au+\beta Av=\alpha\cdot 0+\beta\cdot 0=0.\]
        <p>Значит, любая линейная комбинация снова решает \(Au=0\) (при этом конечного базиса может и не быть).</p></li>
        <li><p><strong>2. Общее решение неоднородного уравнения.</strong> Пусть \(u_0\) — фиксированное частное решение (\(Au_0=f\)), а \(u\) — любое решение (\(Au=f\)). Для разности \(w=u-u_0\) имеем</p>
        \[A(u-u_0)=Au-Au_0=f-f=0 \implies w=u-u_0\in U_{\text{о.о.}} \implies u=u_0+w.\]</li>
      </ol>
    </details>

    <h3>Уравнения первого, второго и третьего рода</h3>
    <div class="note note-def">
      <p><strong>Классификация по коэффициенту \(C(x)\):</strong></p>
      <div class="formal-line">\[\text{1-й род} \iff C(x)\equiv 0:\quad \int_a^b K(x,y)u(y)\,dy=f(x)\quad (Ku=f).\]
      \[\text{2-й род} \iff \forall x:\ C(x)\ne 0 \implies u(x)+\lambda\int_a^b\widehat K(x,y)u(y)\,dy=\widehat f(x),\]</div>
      <p class="plain-explain"><strong>Словами:</strong> в 1-м роде неизвестная \(u\) спрятана только под интегралом (параметр \(\lambda\) включают в ядро \(K\)). Во 2-м роде на \(C(x)\ne 0\) можно разделить: \(\widehat K(x,y)=\frac{K(x,y)}{C(x)}\), \(\widehat f(x)=\frac{f(x)}{C(x)}\), и \(u(x)\) стоит отдельно вне интеграла.</p>
    </div>
    <div class="note note-nb"><p>Если \(C(x)=0\) лишь в отдельных точках, уравнение называется <strong>уравнением 3-го рода</strong> (в курсе не изучается). Запись \(u-\lambda Ku=f\) (в билетах 21–25) получается из \(u+\lambda Ku=f\) заменой \(\lambda\mapsto-\lambda\).</p></div>
    <div class="note note-example"><p><strong>Пример уравнения 1-го рода (фото 3):</strong> \(\int_{-\infty}^{+\infty} e^{ix\xi}u(\xi)\,d\xi=f(x)\). Это обратное преобразование Фурье с ядром \(e^{ix\xi}\); его решение \(u=F^{-1}[f]\).</p></div>

    <h3>Уравнения Фредгольма и Вольтерра</h3>
    <div class="note note-def">
      <p><strong>Классификация по пределам интегрирования:</strong></p>
      <div class="formal-line">\[\text{Фредгольм:}\quad (Ku)(x)=\int_a^b K(x,y)u(y)\,dy \qquad (\text{1-й род: }Ku=f,\ \text{2-й род: }u+\lambda Ku=f).\]
      \[\text{Вольтерра:}\quad (Vu)(x)=\int_a^x V(x,y)u(y)\,dy \qquad (\text{1-й род: }Vu=f,\ \text{2-й род: }u+\lambda Vu=f).\]</div>
      <p class="plain-explain"><strong>Словами:</strong> у Фредгольма оба предела постоянные (\(a\) и \(b\)), у Вольтерра верхний предел переменный и равен \(x\).</p>
    </div>
    <div data-diagram="1"></div>
    <div class="note note-thm"><p><strong>Утверждение:</strong> оператор Вольтерра — частный случай оператора Фредгольма.</p></div>
    <details class="proof"><summary>Доказательство (билет 1.3 и фото 4)</summary>
      <ol class="proof-steps">
        <li><p><strong>1. Доопределим ядро нулём при \(y\gt x\).</strong> На квадрате \([a,b]^2\) зададим ядро:</p>
        \[K(x,y)=\begin{cases} V(x,y), &amp; y\le x,\\ 0, &amp; y\gt x. \end{cases}\]</li>
        <li><p><strong>2. Разобьём интеграл по \([a,b]\) точкой \(x\).</strong> Тогда хвост от \(x\) до \(b\) обнуляется:</p>
        \[(Ku)(x)=\int_a^b K(x,y)u(y)\,dy=\int_a^x V(x,y)u(y)\,dy+\int_x^b 0\cdot u(y)\,dy=(Vu)(x).\]</li>
      </ol>
    </details>
    <details class="proof"><summary>Пример (фото 4): задача Коши \(u'+a(x)u=f\) как уравнение Вольтерра 2-го рода</summary>
      <ol class="proof-steps">
        <li><p><strong>1. Условие.</strong> Дано \(u'(x)+a(x)u(x)=f(x)\), \(u(0)=u_0\).</p></li>
        <li><p><strong>2. Интегрируем на \([0,x]\).</strong> Так как \(\int_0^x u'(y)\,dy=u(x)-u_0\), получаем уравнение Вольтерра 2-го рода:</p>
        \[u(x)+\int_0^x a(y)u(y)\,dy = u_0+\int_0^x f(y)\,dy.\]</li>
      </ol>
    </details>

    <h3>Оператор Гильберта–Шмидта</h3>
    <div class="note note-def">
      <p><strong>Оператор Гильберта–Шмидта в \(L_2(a,b)\):</strong></p>
      <div class="formal-line">\[(Ku)(x)=\int_a^b K(x,y)u(y)\,dy\text{ — оператор Гильберта–Шмидта} \iff \int_a^b dx\int_a^b |K(x,y)|^2\,dy \lt +\infty.\]</div>
      <p class="plain-explain"><strong>Словами:</strong> это интегральный оператор в \(L_2(a,b)\), ядро которого квадратично интегрируемо по обоим переменным на квадрате \((a,b)^2\). В <a href="#bilet-15">билете 15</a> мы докажем, что такой оператор всегда ограничен в \(L_2(a,b)\).</p>
    </div>
    <div class="note note-example"><p><strong>Сводный пример (фото 5):</strong> \(u(x)-\lambda\int_0^1 \sin(x-y)u(y)\,dy=x\). Это неоднородное уравнение Фредгольма 2-го рода с разностным вырожденным ядром (\(\sin(x-y)=\sin x\cos y-\cos x\sin y\)), а оператор здесь — Гильберта–Шмидта, так как ядро непрерывно на \([0,1]^2\).</p></div>`,
  cards: [
    [String.raw`Как формально различаются уравнения 1-го и 2-го рода, Фредгольма и Вольтерра?`, String.raw`1-й род \(\iff C\equiv 0\) (\(Ku=f\)); 2-й род \(\iff \forall x\ C(x)\ne 0\) (\(u+\lambda\widehat Ku=\widehat f\)). Фредгольм: \(\int_a^b\); Вольтерра: \(\int_a^x\).`],
    [String.raw`Как доказать, что решения \(Au=0\) линейны, а \(U_{\text{о.н.}}=U_{\text{ч.н.}}+U_{\text{о.о.}}\)?`, String.raw`Из линейности \(A\): \(A(\alpha u+\beta v)=\alpha Au+\beta Av=0\); для частного \(u_0\) и любого \(u\) имеем \(A(u-u_0)=f-f=0\), значит \(u-u_0\in U_{\text{о.о.}}\).`],
    [String.raw`Как показать, что оператор Вольтерра — частный случай оператора Фредгольма?`, String.raw`Доопределить \(K(x,y)=V(x,y)\) при \(y\le x\) и \(0\) при \(y\gt x\); тогда \(\int_a^b Ku=\int_a^x Vu+\int_x^b 0=Vu\).`],
    [String.raw`Какое условие задаёт оператор Гильберта–Шмидта?`, String.raw`\(\int_a^b dx\int_a^b |K(x,y)|^2\,dy \lt +\infty\) в пространстве \(L_2(a,b)\).`]
  ]
},
{
  id: 2,
  title: 'Пространства функций L₂(a,b) и C[a,b]',
  source: 'Фото билета 20261201_140622.jpg и 20261201_140632.jpg · конспект, фото 5–9 и 11',
  body: String.raw`
    <h3>Линейное пространство</h3>
    <div class="note note-def">
      <p><strong>Линейное (векторное) пространство \(E\) над полем \(K\) (\(K=\mathbb C\) или \(\mathbb R\)):</strong></p>
      <div class="formal-line">\[1)\ \forall x,y\in E:\ x+y\in E; \qquad \forall x\in E\ \forall\alpha\in K:\ \alpha x\in E; \qquad 2)\ \text{выполнены 8 аксиом.}\]</div>
      <p class="plain-explain"><strong>Словами:</strong> элементы можно складывать и умножать на числа, не выходя из \(E\), и эти операции подчиняются привычным правилам алгебры. Для функций операции поточечные: \((f+g)(x)=f(x)+g(x)\), \((\alpha f)(x)=\alpha f(x)\).</p>
    </div>
    <details><summary>Восемь аксиом линейного пространства (билет 2.1)</summary>
      <ol>
        <li>\(\forall x,y\in E:\ x+y=y+x\).</li>
        <li>\(\forall x,y,z\in E:\ (x+y)+z=x+(y+z)\).</li>
        <li>\(\exists!\,0\in E:\ \forall x\in E\quad x+0=x\).</li>
        <li>\(\forall x\in E\ \exists!\,(-x)\in E:\ x+(-x)=0\).</li>
        <li>\(\forall x\in E:\ 1\cdot x=x\).</li>
        <li>\(\forall\alpha,\beta\in K\ \forall x\in E:\ \alpha(\beta x)=(\alpha\beta)x\).</li>
        <li>\(\forall\alpha,\beta\in K\ \forall x\in E:\ (\alpha+\beta)x=\alpha x+\beta x\).</li>
        <li>\(\forall\alpha\in K\ \forall x,y\in E:\ \alpha(x+y)=\alpha x+\alpha y\).</li>
      </ol>
    </details>
    <div class="note note-nb"><p><strong>Аналогия с \(\mathbb R^n\) и \(\mathbb C^n\) (фото 5–6):</strong> в \(\mathbb C^n\) скалярное произведение \((z,w)=\sum_{j=1}^n z_j\overline{w_j}\) и норма \(\|z\|=\sqrt{(z,z)}\). В \(L_2(a,b)\) сумма заменяется интегралом.</p></div>

    <h3>Пространство \(L_2(a,b)\)</h3>
    <div class="note note-def">
      <p><strong>Определение \(L_2(a,b)\), скалярного произведения и нормы:</strong></p>
      <div class="formal-line">\[f\in L_2(a,b) \iff \int_a^b |f(x)|^2\,dx \lt +\infty;\qquad f\sim g \iff \int_a^b |f(x)-g(x)|^2\,dx=0.\]
      \[(f,g)=\int_a^b f(x)\overline{g(x)}\,dx,\qquad \|f\|=\sqrt{(f,f)}=\left(\int_a^b |f(x)|^2\,dx\right)^{1/2}.\]</div>
      <p class="plain-explain"><strong>Словами:</strong> в \(L_2(a,b)\) лежат классы функций, квадрат модуля которых интегрируем на \((a,b)\). Две функции с нулевым интегралом квадрата разности считаются одним элементом (зачем это нужно — см. <a href="#bilet-3">билет 3</a>).</p>
    </div>
    <div class="note note-nb"><p><strong>Вспомогательный факт (фото 6):</strong> \(\forall z=x+iy\in\mathbb C:\ |z|^2=z\overline z=x^2+y^2\) и \(\operatorname{Re} z\le |z|\), так как \(x\le |x|=\sqrt{x^2}\le\sqrt{x^2+y^2}=|z|\).</p></div>
    <div class="note note-thm">
      <p><strong>Лемма о линейности \(L_2(a,b)\) (фото 6–7 и билет 2.2):</strong></p>
      <div class="formal-line">\[\forall f,g\in L_2(a,b)\ \forall\alpha\in\mathbb C \implies f+g\in L_2(a,b)\ \text{и}\ \alpha f\in L_2(a,b).\]</div>
      <p class="plain-explain"><strong>Словами:</strong> сумма двух функций из \(L_2\) и произведение на число снова лежат в \(L_2\), то есть \(L_2(a,b)\) — линейное пространство.</p>
    </div>
    <details class="proof"><summary>Доказательство замкнутости \(L_2(a,b)\) (фото 6–7)</summary>
      <ol class="proof-steps">
        <li><p><strong>1. Раскрываем \(|f+g|^2\) в каждой точке.</strong></p>
        \[|f+g|^2=(f+g)\overline{(f+g)}=(f+g)(\overline f+\overline g)=|f|^2+f\overline g+\overline f g+|g|^2.\]</li>
        <li><p><strong>2. Сворачиваем смешанные слагаемые в \(2\operatorname{Re}(f\overline g)\).</strong> Так как \(\overline f g=\overline{f\overline g}\), а \(z+\overline z=2\operatorname{Re} z\):</p>
        \[|f+g|^2=|f|^2+2\operatorname{Re}(f\overline g)+|g|^2.\]</li>
        <li><p><strong>3. Оцениваем \(\operatorname{Re}\) через модуль.</strong> Используем \(\operatorname{Re} z\le |z|\) и \(|f\overline g|=|f||\overline g|=|f||g|\):</p>
        \[|f+g|^2\le |f|^2+2|f\overline g|+|g|^2=|f|^2+2|f||g|+|g|^2.\]</li>
        <li><p><strong>4. Избавляемся от произведения \(2|f||g|\).</strong> Из \((a-b)^2\ge 0 \implies 2ab\le a^2+b^2\) при \(a=|f(x)|,\ b=|g(x)|\):</p>
        \[|f+g|^2 \le |f|^2+(|f|^2+|g|^2)+|g|^2 = 2|f|^2+2|g|^2.\]</li>
        <li><p><strong>5. Интегрируем и проверяем \(\alpha f\).</strong> \(\int_a^b |f+g|^2\,dx \le 2\int_a^b |f|^2\,dx+2\int_a^b |g|^2\,dx \lt +\infty \implies f+g\in L_2(a,b)\). Для числа \(\alpha\in\mathbb C\): \(\int_a^b |\alpha f|^2\,dx=|\alpha|^2\int_a^b |f|^2\,dx \lt +\infty \implies \alpha f\in L_2(a,b)\). Все 8 аксиом выполняются поточечно.</p></li>
      </ol>
    </details>

    <h3>Пространство \(C[a,b]\)</h3>
    <div class="note note-def">
      <p><strong>Определение \(C[a,b]\) и равномерной нормы:</strong></p>
      <div class="formal-line">\[f\in C[a,b] \iff f\text{ непрерывна на }[a,b]; \qquad \|f\|=\max_{x\in[a,b]}|f(x)|.\]</div>
      <p class="plain-explain"><strong>Словами:</strong> это пространство всех непрерывных на отрезке \([a,b]\) функций; «длина» функции измеряется самым большим её отклонением от нуля на отрезке.</p>
    </div>
    <ul>
      <li><strong>Линейное пространство:</strong> сумма непрерывных функций и умножение на число сохраняют непрерывность.</li>
      <li><strong>Почему \(\max\), а не \(\sup\):</strong> по теореме Вейерштрасса непрерывная \(|f|\) на замкнутом отрезке \([a,b]\) ограничена и достигает максимума (на интервале \((a,b)\) пришлось бы писать \(\sup\)).</li>
      <li><strong>Сходимость по норме (фото 8):</strong> \(\|f_n-f\|\to 0 \iff \max_{x\in[a,b]}|f_n(x)-f(x)|\to 0 \iff f_n\rightrightarrows f\) (равномерная сходимость).</li>
      <li><strong>Скалярного произведения нет:</strong> норма \(\max|f|\) при \(a\lt b\) не порождается никаким скалярным произведением (\(C[a,b]\) — банахово, но не гильбертово пространство).</li>
    </ul>
    <div class="note note-warn"><p><strong>Ловушка из рукописного билета 2.3 (фото 140632):</strong> нельзя говорить <em>«СП не существует, т.к. это банахово пространство»</em> — любое гильбертово пространство тоже банахово! Отсутствие СП доказывается через тождество параллелограмма.</p></div>
    <details class="proof"><summary>Доказательство: норма в \(C[a,b]\) (\(a\lt b\)) не порождается скалярным произведением</summary>
      <ol class="proof-steps">
        <li><p><strong>1. Тождество параллелограмма.</strong> Если \(\|f\|^2=(f,f)\), то при сложении \((f+g,f+g)+(f-g,f-g)\) смешанные члены исчезают:</p>
        \[\|f+g\|^2+\|f-g\|^2=2\|f\|^2+2\|g\|^2.\]</li>
        <li><p><strong>2. Подбираем две функции на \([a,b]\).</strong> Возьмём \(f(x)=1\) и \(g(x)=\frac{2(x-a)}{b-a}-1\). Тогда \(g(a)=-1\), \(g(b)=1\), значит \(\|f\|=\|g\|=1\).</p></li>
        <li><p><strong>3. Получаем противоречие.</strong> \((f+g)(b)=2\), \((f-g)(a)=2 \implies \|f+g\|=\|f-g\|=2\). Слева \(2^2+2^2=8\), справа \(2\cdot 1^2+2\cdot 1^2=4\): \(8\ne 4\), значит скалярного произведения с такой нормой не существует.</p></li>
      </ol>
    </details>`,
  cards: [
    [String.raw`Как формально определяются \(L_2(a,b)\) и \(C[a,b]\) и их нормы?`, String.raw`\(f\in L_2(a,b)\iff \int_a^b |f|^2\,dx\lt+\infty\), \(\|f\|=\sqrt{\int_a^b |f|^2\,dx}\); \(f\in C[a,b]\iff f\) непрерывна на \([a,b]\), \(\|f\|=\max_{x\in[a,b]}|f(x)|\).`],
    [String.raw`По какой цепочке неравенств доказывается \(f,g\in L_2\implies f+g\in L_2\)?`, String.raw`\(|f+g|^2=|f|^2+2\operatorname{Re}(f\overline g)+|g|^2\le |f|^2+2|f||g|+|g|^2\le 2|f|^2+2|g|^2\).`],
    [String.raw`Почему норма в \(C[a,b]\) (\(a\lt b\)) не порождается скалярным произведением?`, String.raw`Для \(f=1\) и \(g=\frac{2(x-a)}{b-a}-1\) имеем \(\|f\|=\|g\|=1\), \(\|f+g\|=\|f-g\|=2\), что нарушает тождество параллелограмма (\(8\ne 4\)).`]
  ]
},
{
  id: 3,
  title: 'Определение нормы и проверка её свойств в L₂(a,b) и C[a,b]',
  source: 'Фото билета 20261201_140645.jpg и 20261201_140658.jpg · конспект, фото 9–11',
  body: String.raw`
    <h3>Определение нормы</h3>
    <div class="note note-def">
      <p>Пусть \(E\) — линейное пространство над \(\mathbb C\) (или \(\mathbb R\)). Функция \(\|\cdot\|:E\to[0,+\infty)\) называется <strong>нормой</strong>, если \(\forall x,y\in E,\ \forall\alpha\in\mathbb C\):</p>
      <div class="formal-line">
        <ol>
          <li>\(\|x\|\ge 0\), и \(\|x\|=0 \iff x=0\) <em>(неотрицательность и невырожденность)</em>;</li>
          <li>\(\|\alpha x\|=|\alpha|\cdot\|x\|\) <em>(однородность)</em>;</li>
          <li>\(\|x+y\|\le \|x\|+\|y\|\) <em>(неравенство треугольника)</em>.</li>
        </ol>
      </div>
      <p class="plain-explain"><strong>Словами:</strong> норма обобщает длину вектора: нулевая длина бывает только у нулевого элемента, растяжение в \(\alpha\) раз меняет длину в \(|\alpha|\) раз, а длина суммы не больше суммы длин.</p>
    </div>

    <h3>Проверка свойств нормы в \(L_2(a,b)\)</h3>
    <p>Проверяем \(\|f\|=\left(\int_a^b |f(x)|^2\,dx\right)^{1/2}\) в порядке конспекта и билета: <strong>свойство 2 → свойство 3 → свойство 1</strong>.</p>
    <details class="proof"><summary>Проверка всех трёх свойств нормы в \(L_2(a,b)\) (фото 9–11)</summary>
      <ol class="proof-steps">
        <li><p><strong>1. Свойство 2 (однородность).</strong> Выносим константу \(|\alpha|^2\) из-под интеграла:</p>
        \[\|\alpha f\|^2=\int_a^b |\alpha f(x)|^2\,dx=|\alpha|^2\int_a^b |f(x)|^2\,dx=|\alpha|^2\|f\|^2 \implies \|\alpha f\|=|\alpha|\cdot\|f\|.\]</li>
        <li><p><strong>2. Свойство 3 (неравенство треугольника).</strong> Из леммы <a href="#bilet-2">билета 2</a> имеем \(|f+g|^2\le |f|^2+2|f||g|+|g|^2\). Интегрируем по \([a,b]\):</p>
        \[\|f+g\|^2\le \|f\|^2+2\int_a^b |f(x)||g(x)|\,dx+\|g\|^2.\]
        <p><strong>Как мы пришли к \((|f|,|g|)\)?</strong> Так как \(|g(x)|\ge 0\) вещественно, то \(|g|=\overline{|g|}\), значит \(\int_a^b |f||g|\,dx=\int_a^b |f|\overline{|g|}\,dx=(|f|,|g|)\). Применяем <a href="#bilet-4">неравенство Коши–Буняковского</a> и замечаем \(\||f|\|=\|f\|\), \(\||g|\|=\|g\|\):</p>
        \[\|f+g\|^2\le \|f\|^2+2(|f|,|g|)+\|g\|^2 \le \|f\|^2+2\|f\|\|g\|+\|g\|^2 = (\|f\|+\|g\|)^2 \implies \|f+g\|\le \|f\|+\|g\|.\]</li>
        <li><p><strong>3. Свойство 1 (определённость и контрпример из конспекта).</strong> \(\|f\|\ge 0\) очевидно (подынтегральная функция \(|f|^2\ge 0\)). Но из \(\|f\|=0\) <em>не следует</em> поточечное \(f\equiv 0\) — пример с фото 11:</p>
        \[f(x)=\begin{cases} 1, &amp; x=\frac{a+b}{2},\\ 0, &amp; x\ne\frac{a+b}{2} \end{cases} \implies \int_a^b |f(x)|^2\,dx=0,\quad\text{но } f\not\equiv 0.\]
        <p><strong>Выход:</strong> элементы \(L_2(a,b)\) — это классы эквивалентности (\(f\sim g \iff \int_a^b|f-g|^2\,dx=0\)). Тогда \(\|f\|=0 \iff f=0\) как элемент \(L_2(a,b)\).</p></li>
      </ol>
    </details>

    <h3>Проверка свойств нормы в \(C[a,b]\)</h3>
    <p>Проверяем \(\|f\|=\max_{x\in[a,b]}|f(x)|\) в порядке <strong>1 → 2 → 3</strong>.</p>
    <details class="proof"><summary>Проверка всех трёх свойств нормы в \(C[a,b]\) (фото 11)</summary>
      <ol class="proof-steps">
        <li><p><strong>1. Свойство 1 (определённость).</strong> \(\|f\|\ge 0\) и \(\|0\|=0\) очевидны. Обратно:</p>
        \[\|f\|=\max_{x\in[a,b]}|f(x)|=0 \implies \forall x\in[a,b]:\ 0\le |f(x)|\le \max|f|=0 \implies \forall x:\ f(x)=0.\]</li>
        <li><p><strong>2. Свойство 2 (однородность).</strong></p>
        \[\|\alpha f\|=\max_{x\in[a,b]}|\alpha f(x)|=|\alpha|\max_{x\in[a,b]}|f(x)|=|\alpha|\cdot\|f\|.\]</li>
        <li><p><strong>3. Свойство 3 (неравенство треугольника).</strong> Зафиксируем произвольное \(x\in[a,b]\). По неравенству треугольника для комплексных чисел:</p>
        \[|f(x)+g(x)|\le |f(x)|+|g(x)|\le \|f\|+\|g\|.\]
        <p>Правая часть \(\|f\|+\|g\|\) от \(x\) не зависит, поэтому берём \(\max\) по \(x\in[a,b]\) от левой части: \(\|f+g\|\le \|f\|+\|g\|\).</p></li>
      </ol>
    </details>`,
  cards: [
    [String.raw`Запишите три аксиомы нормы в кванторах.`, String.raw`\(\forall x,y\in E\ \forall\alpha\in\mathbb C\): 1) \(\|x\|\ge 0\) и \(\|x\|=0\iff x=0\); 2) \(\|\alpha x\|=|\alpha|\|x\|\); 3) \(\|x+y\|\le\|x\|+\|y\|\).`],
    [String.raw`Какой пример в \(L_2(a,b)\) объясняет переход к классам эквивалентности?`, String.raw`\(f(x)=1\) при \(x=(a+b)/2\) и \(0\) иначе: \(\int_a^b |f|^2\,dx=0\), но поточечно \(f\not\equiv 0\).`],
    [String.raw`Как при проверке треугольника в \(L_2\) переходят от \(\int|f||g|\,dx\) к \((|f|,|g|)\)?`, String.raw`Так как \(|g(x)|\ge 0\) вещественно, \(|g|=\overline{|g|}\), поэтому \(\int_a^b |f||g|\,dx=\int_a^b |f|\overline{|g|}\,dx=(|f|,|g|)\le \|f\|\|g\|\).`]
  ]
},
{
  id: 4,
  title: 'Неравенство Коши–Буняковского',
  source: 'Фото билета 20261201_140658.jpg · конспект, фото 10',
  body: String.raw`
    <h3>Формулировка</h3>
    <div class="note note-thm">
      <p><strong>Теорема (неравенство Коши–Буняковского):</strong> пусть \(E\) — линейное пространство со скалярным произведением \((\cdot,\cdot)\) и нормой \(\|x\|=\sqrt{(x,x)}\). Тогда:</p>
      <div class="formal-line">\[\forall x,y\in E:\qquad |(x,y)|\le \|x\|\cdot\|y\|; \qquad |(x,y)|=\|x\|\|y\| \iff x,y\text{ линейно зависимы}.\]</div>
      <p class="plain-explain"><strong>Словами:</strong> модуль скалярного произведения двух элементов никогда не больше произведения их норм. В \(L_2(a,b)\) это даёт \(\left|\int_a^b f(x)\overline{g(x)}\,dx\right|\le\|f\|\|g\|\) (и для модулей \(\int_a^b|f||g|\,dx\le\|f\|\|g\|\)).</p>
    </div>

    <h3>Доказательство</h3>
    <div class="note note-warn"><p><strong>Ловушка из рукописного билета 4.1 (фото 140658):</strong> в билете было написано \((cy,cy)=c^2\|y\|^2=\frac{(x,y)^2}{\|y\|^4}\|y\|^2\). Для комплексного \(c\) это ошибка: второй множитель выносится с сопряжением, то есть \((cy,cy)=c\overline c(y,y)=|c|^2\|y\|^2=\frac{|(x,y)|^2}{\|y\|^2}\) (как на фото 10 конспекта).</p></div>
    <details class="proof"><summary>Доказательство через ортогональный остаток \(x-cy\) (фото 10 и билет 4.1)</summary>
      <ol class="proof-steps">
        <li><p><strong>1. Тривиальный случай \(y=0\).</strong> Тогда \((x,0)=0\) и \(\|0\|=0\), так что \(0\le 0\) верно.</p></li>
        <li><p><strong>2. Выбор числа \(c\) при \(y\ne 0\).</strong> При \(y\ne 0\) имеем \((y,y)=\|y\|^2\gt 0\), поэтому можно делить на \(\|y\|^2\). Положим</p>
        \[c=\frac{(x,y)}{(y,y)}=\frac{(x,y)}{\|y\|^2}.\]</li>
        <li><p><strong>3. Раскрываем \(\|x-cy\|^2\ge 0\).</strong> По линейности по 1-му аргументу и сопряжённой линейности по 2-му (\((u,\alpha v)=\overline\alpha(u,v)\), а в \(L_2\) также \((g,f)=\overline{(f,g)}\)):</p>
        \[0\le \|x-cy\|^2=(x-cy,x-cy)=(x,x)-(x,cy)-(cy,x)+(cy,cy)=\|x\|^2-\overline c(x,y)-c\overline{(x,y)}+|c|^2\|y\|^2.\]</li>
        <li><p><strong>4. Подставляем \(c\) и приводим подобные.</strong> Так как \(\|y\|^2\in\mathbb R\), то \(\overline c=\frac{\overline{(x,y)}}{\|y\|^2}\). Все три слагаемых дают одну и ту же дробь:</p>
        \[\overline c(x,y)=\frac{|(x,y)|^2}{\|y\|^2},\qquad c\overline{(x,y)}=\frac{|(x,y)|^2}{\|y\|^2},\qquad |c|^2\|y\|^2=\frac{|(x,y)|^2}{\|y\|^4}\cdot\|y\|^2=\frac{|(x,y)|^2}{\|y\|^2}.\]
        <p>Подставляем обратно — два последних члена сокращаются:</p>
        \[0\le \|x\|^2-\frac{|(x,y)|^2}{\|y\|^2}-\frac{|(x,y)|^2}{\|y\|^2}+\frac{|(x,y)|^2}{\|y\|^2}=\|x\|^2-\frac{|(x,y)|^2}{\|y\|^2}.\]</li>
        <li><p><strong>5. Завершение и случай равенства.</strong> Переносим дробь влево, умножаем на \(\|y\|^2\gt 0\) и извлекаем корень:</p>
        \[|(x,y)|^2\le \|x\|^2\|y\|^2 \implies |(x,y)|\le \|x\|\cdot\|y\|.\]
        <p>При \(y\ne 0\) равенство \(\iff \|x-cy\|^2=0 \iff x=cy\), то есть \(x\) и \(y\) линейно зависимы.</p></li>
      </ol>
    </details>`,
  cards: [
    [String.raw`Сформулируйте неравенство Коши–Буняковского и условие равенства.`, String.raw`\(\forall x,y\in E:\ |(x,y)|\le\|x\|\|y\|\); равенство \(\iff x,y\) линейно зависимы.`],
    [String.raw`Какой вектор и какое число \(c\) берут в доказательстве при \(y\ne 0\)?`, String.raw`Берут \(c=(x,y)/\|y\|^2\) и раскрывают \(0\le\|x-cy\|^2=\|x\|^2-\overline c(x,y)-c\overline{(x,y)}+|c|^2\|y\|^2=\|x\|^2-\frac{|(x,y)|^2}{\|y\|^2}\).`],
    [String.raw`Почему в комплексном пространстве \((cy,cy)=|c|^2\|y\|^2\), а не \(c^2\|y\|^2\)?`, String.raw`Потому что скалярное произведение сопряжённо-линейно по второму аргументу: \((cy,cy)=c\overline c(y,y)=|c|^2\|y\|^2\).`]
  ]
},
{
  id: 5,
  title: 'Неравенство треугольника для нормы, порождённой скалярным произведением',
  source: 'Фото билета 20261201_140715.jpg · конспект, фото 5–6 и 9–10',
  body: String.raw`
    <h3>Скалярное произведение</h3>
    <div class="note note-def">
      <p><strong>Скалярное произведение</strong> на линейном пространстве \(E\) над \(K\) (\(\mathbb C\) или \(\mathbb R\)) — это отображение \((\cdot,\cdot):E\times E\to K\), для которого \(\forall x,y,z\in E,\ \forall\alpha,\beta\in K\):</p>
      <div class="formal-line">
        <ol>
          <li>\((x,x)\ge 0\), и \((x,x)=0 \iff x=0\);</li>
          <li>\((\alpha x+\beta y, z)=\alpha(x,z)+\beta(y,z)\) <em>(линейность по 1-му аргументу)</em>;</li>
          <li>\((x,y)=\overline{(y,x)}\) <em>(эрмитова симметрия; над \(\mathbb R\) просто \((x,y)=(y,x)\))</em>.</li>
        </ol>
      </div>
      <p class="plain-explain"><strong>Следствие из 2 и 3:</strong> сопряжённая линейность по 2-му аргументу: \((x,\alpha y)=\overline{(\alpha y,x)}=\overline{\alpha(y,x)}=\overline\alpha(x,y)\).</p>
    </div>

    <h3>Норма, порождённая скалярным произведением, и примеры</h3>
    <div class="note note-def">
      <div class="formal-line">\[\|x\|:=\sqrt{(x,x)}.\]</div>
      <p class="plain-explain"><strong>Словами:</strong> аксиома 1 нормы сразу следует из аксиомы 1 скалярного произведения, а однородность видна из \(\|\alpha x\|^2=(\alpha x,\alpha x)=\alpha\overline\alpha(x,x)=|\alpha|^2\|x\|^2\). Остаётся доказать неравенство треугольника.</p>
    </div>
    <div class="note note-example">
      <p><strong>Основные примеры (фото 5–6 и билет 5.2):</strong></p>
      <ul>
        <li>\(\mathbb R^n\): \((x,y)=\sum_{j=1}^n x_j y_j\), \(\|x\|=\sqrt{\sum_{j=1}^n x_j^2}\).</li>
        <li>\(\mathbb C^n\): \((z,w)=\sum_{j=1}^n z_j\overline{w_j}\), \(\|z\|=\sqrt{\sum_{j=1}^n |z_j|^2}\).</li>
        <li>\(L_2(a,b)\): \((f,g)=\int_a^b f(x)\overline{g(x)}\,dx\), \(\|f\|=\sqrt{\int_a^b |f(x)|^2\,dx}\).</li>
      </ul>
    </div>

    <h3>Неравенство треугольника</h3>
    <div class="note note-thm">
      <p><strong>Теорема (билет 5.3):</strong> для нормы \(\|x\|=\sqrt{(x,x)}\), порождённой скалярным произведением:</p>
      <div class="formal-line">\[\forall x,y\in E:\qquad \|x+y\|\le \|x\|+\|y\|.\]</div>
    </div>
    <figure class="note-diagram">
      <figcaption>Цепочка оценки перекрёстного члена</figcaption>
      <div class="note-flow">
        <span class="flow-node">\(\|x+y\|^2=\|x\|^2+2\operatorname{Re}(x,y)+\|y\|^2\)</span>
        <span class="flow-arrow" aria-hidden="true">→</span>
        <span class="flow-node">\(\operatorname{Re}(x,y)\le |(x,y)|\)</span>
        <span class="flow-arrow" aria-hidden="true">→</span>
        <span class="flow-node">\(|(x,y)|\le \|x\|\|y\|\)</span>
        <span class="flow-arrow" aria-hidden="true">→</span>
        <span class="flow-node">\((\|x\|+\|y\|)^2\)</span>
      </div>
    </figure>
    <details class="proof"><summary>Доказательство в три шага (билет 5.3)</summary>
      <ol class="proof-steps">
        <li><p><strong>1. Работаем с квадратом нормы.</strong> Раскрываем \((x+y,x+y)\), заменяем \((y,x)=\overline{(x,y)}\) и пользуемся \(z+\overline z=2\operatorname{Re} z\):</p>
        \[\|x+y\|^2=(x+y,x+y)=(x,x)+(x,y)+(y,x)+(y,y)=\|x\|^2+(x,y)+\overline{(x,y)}+\|y\|^2=\|x\|^2+2\operatorname{Re}(x,y)+\|y\|^2.\]</li>
        <li><p><strong>2. Оцениваем перекрёстный член.</strong> Сначала свойство комплексных чисел \(\operatorname{Re} z\le |z|\) (фото 6), затем <a href="#bilet-4">неравенство Коши–Буняковского</a>:</p>
        \[\operatorname{Re}(x,y)\le |(x,y)|\le \|x\|\cdot\|y\|.\]</li>
        <li><p><strong>3. Собираем полный квадрат и извлекаем корень.</strong></p>
        \[\|x+y\|^2=\|x\|^2+2\operatorname{Re}(x,y)+\|y\|^2 \le \|x\|^2+2\|x\|\|y\|+\|y\|^2 = (\|x\|+\|y\|)^2.\]
        <p>Обе части неотрицательны \(\implies \|x+y\|\le \|x\|+\|y\|\).</p></li>
      </ol>
    </details>`,
  cards: [
    [String.raw`Запишите три аксиомы скалярного произведения в кванторах.`, String.raw`1) \((x,x)\ge 0\) и \((x,x)=0\iff x=0\); 2) \((\alpha x+\beta y,z)=\alpha(x,z)+\beta(y,z)\); 3) \((x,y)=\overline{(y,x)}\).`],
    [String.raw`Какие два неравенства дают переход от \(\|x+y\|^2=\|x\|^2+2\operatorname{Re}(x,y)+\|y\|^2\) к \((\|x\|+\|y\|)^2\)?`, String.raw`\(\operatorname{Re}(x,y)\le |(x,y)|\) и \(|(x,y)|\le\|x\|\|y\|\) (Коши–Буняковский).`]
  ]
},
{
  id: 6,
  title: 'Определение сходимости по норме',
  source: 'Фото билета 20261201_140725.jpg · конспект, фото 8 и 11',
  body: String.raw`
    <h3>Определение сходимости по норме</h3>
    <div class="note note-def">
      <p>Пусть \(E\) — линейное нормированное пространство, \(\{x_n\}\subset E\), \(x\in E\). Последовательность \(\{x_n\}\) <strong>сходится к \(x\) по норме</strong> (\(x_n\to x\)):</p>
      <div class="formal-line">\[x_n\xrightarrow[n\to\infty]{} x \iff \|x_n-x\|\xrightarrow[n\to\infty]{} 0 \iff \forall\varepsilon\gt 0\ \exists N(\varepsilon)\in\mathbb N:\ \forall n\gt N(\varepsilon)\quad \|x_n-x\|\lt\varepsilon.\]</div>
      <p class="plain-explain"><strong>Словами:</strong> какую бы малую точность \(\varepsilon\gt 0\) мы ни задали, найдётся номер \(N(\varepsilon)\), начиная с которого расстояние по норме между \(x_n\) и пределом \(x\) меньше \(\varepsilon\).</p>
    </div>
    <div class="note note-thm">
      <p><strong>Единственность предела:</strong></p>
      <div class="formal-line">\[(x_n\to x\ \text{и}\ x_n\to y) \implies x=y.\]</div>
    </div>
    <details class="proof"><summary>Доказательство единственности предела</summary>
      <ol class="proof-steps">
        <li><p><strong>1. Применяем неравенство треугольника.</strong> Для каждого \(n\in\mathbb N\):</p>
        \[0\le \|x-y\|=\|(x-x_n)+(x_n-y)\|\le \|x_n-x\|+\|x_n-y\|\xrightarrow[n\to\infty]{} 0+0=0.\]</li>
        <li><p><strong>2. Вывод.</strong> Значит \(\|x-y\|=0 \iff x-y=0 \iff x=y\).</p></li>
      </ol>
    </details>

    <h3>Как выглядит сходимость в \(C[a,b]\) и \(L_2(a,b)\)</h3>
    <div class="note note-nb">
      <div class="formal-line">
        <p>В \(C[a,b]\): \(\ f_n\to f \iff \max_{x\in[a,b]}|f_n(x)-f(x)|\to 0 \iff f_n\rightrightarrows f\) <em>(равномерная сходимость, фото 8)</em>.</p>
        <p>В \(L_2(a,b)\): \(\ f_n\to f \iff \int_a^b |f_n(x)-f(x)|^2\,dx\to 0\) <em>(сходимость в среднем квадратичном)</em>.</p>
      </div>
    </div>
    <div class="note note-example"><p><strong>Пример:</strong> для \(f_n(x)=x^n\) на \([0,1]\): в \(L_2(0,1)\) имеем \(\|f_n-0\|_2^2=\int_0^1 x^{2n}\,dx=\frac{1}{2n+1}\to 0\), значит \(f_n\to 0\); а в \(C[0,1]\) имеем \(\|f_n-0\|_C=1\not\to 0\), поэтому предела в \(C[0,1]\) нет.</p></div>`,
  cards: [
    [String.raw`Запишите определение сходимости по норме через \(\iff\) и кванторы.`, String.raw`\(x_n\to x \iff \|x_n-x\|\to 0 \iff \forall\varepsilon\gt 0\ \exists N(\varepsilon)\in\mathbb N:\ \forall n\gt N(\varepsilon)\ \|x_n-x\|\lt\varepsilon\).`],
    [String.raw`Что означает сходимость по норме в \(C[a,b]\) и \(L_2(a,b)\)?`, String.raw`В \(C[a,b]\) — равномерную сходимость \(\max|f_n-f|\to 0\); в \(L_2(a,b)\) — сходимость в среднем квадратичном \(\int_a^b|f_n-f|^2\,dx\to 0\).`],
    [String.raw`Как доказать единственность предела по норме?`, String.raw`\(0\le\|x-y\|\le\|x_n-x\|+\|x_n-y\|\to 0\implies\|x-y\|=0\implies x=y\).`]
  ]
},
{
  id: 7,
  title: 'Определение фундаментальной последовательности',
  source: 'Фото билета 20261201_140725.jpg · конспект, фото 11–12',
  body: String.raw`
    <h3>Определение фундаментальной последовательности</h3>
    <div class="note note-def">
      <p>Пусть \(E\) — линейное нормированное пространство. Последовательность \(\{x_n\}\subset E\) называется <strong>фундаментальной</strong> (последовательностью Коши):</p>
      <div class="formal-line">\[\{x_n\}\text{ фундаментальна} \iff \forall\varepsilon\gt 0\ \exists N(\varepsilon)\in\mathbb N:\ \forall n,m\gt N(\varepsilon)\quad \|x_n-x_m\|\lt\varepsilon.\]</div>
      <p class="plain-explain"><strong>Словами:</strong> начиная с некоторого номера \(N(\varepsilon)\), <em>любые два</em> члена последовательности (не только соседние!) оказываются на расстоянии меньше \(\varepsilon\) друг от друга — причём сам предел в определении не упоминается.</p>
    </div>
    <figure class="note-diagram">
      <figcaption>Порядок выбора величин в определении</figcaption>
      <div class="note-flow">
        <span class="flow-node">\(\forall\varepsilon\gt 0\)</span>
        <span class="flow-arrow" aria-hidden="true">→</span>
        <span class="flow-node">\(\exists N(\varepsilon)\in\mathbb N\)</span>
        <span class="flow-arrow" aria-hidden="true">→</span>
        <span class="flow-node">\(\forall n,m\gt N(\varepsilon):\ \|x_n-x_m\|\lt\varepsilon\)</span>
      </div>
    </figure>

    <h3>Связь с полнотой и почему недостаточно близости соседей</h3>
    <div class="note note-def">
      <div class="formal-line">\[E\text{ полно} \iff \forall\{x_n\}\subset E:\ \big(\{x_n\}\text{ фундаментальна} \implies \exists x\in E:\ x_n\to x\big).\]</div>
      <p class="plain-explain"><strong>Словами:</strong> полнота (<a href="#bilet-10">билет 10</a>) означает, что каждая фундаментальная последовательность действительно сходится к элементу этого же пространства \(E\).</p>
    </div>
    <div class="note note-nb"><p><strong>Важно:</strong> нельзя заменить \(\forall n,m\gt N\) на условие \(\|x_{n+1}-x_n\|\to 0\). Например, для частичных сумм гармонического ряда \(s_n=\sum_{k=1}^n\frac{1}{k}\) разность соседей \(|s_{n+1}-s_n|=\frac{1}{n+1}\to 0\), но \(|s_{2n}-s_n|=\sum_{k=n+1}^{2n}\frac{1}{k}\ge \frac{n}{2n}=\frac{1}{2}\) — последовательность не фундаментальна.</p></div>`,
  cards: [
    [String.raw`Запишите определение фундаментальной последовательности в кванторах.`, String.raw`\(\{x_n\}\) фундаментальна \(\iff \forall\varepsilon\gt 0\ \exists N(\varepsilon)\in\mathbb N:\ \forall n,m\gt N(\varepsilon)\ \|x_n-x_m\|\lt\varepsilon\).`],
    [String.raw`Почему для фундаментальности недостаточно \(\|x_{n+1}-x_n\|\to 0\)?`, String.raw`У гармонических сумм \(s_n=\sum_{k=1}^n 1/k\) имеем \(s_{n+1}-s_n\to 0\), но \(s_{2n}-s_n\ge 1/2\).`]
  ]
},
{
  id: 8,
  title: 'Сходящаяся последовательность фундаментальна',
  source: 'Фото билета 20261201_140725.jpg (в конспекте фото 12 пропущена лекция 2)',
  body: String.raw`
    <h3>Формулировка и доказательство</h3>
    <div class="note note-thm">
      <p><strong>Теорема (билет 8.1):</strong> пусть \(E\) — линейное нормированное пространство. Тогда:</p>
      <div class="formal-line">\[\big(\exists x\in E:\ x_n\xrightarrow[n\to\infty]{} x\big) \implies \{x_n\}\text{ фундаментальна}.\]</div>
      <p class="plain-explain"><strong>Словами:</strong> если члены последовательности сближаются с одним общим пределом \(x\), то они автоматически сближаются и друг с другом (через неравенство треугольника).</p>
    </div>
    <figure class="note-diagram">
      <figcaption>Схема доказательства через общий предел \(x\)</figcaption>
      <div class="note-flow">
        <span class="flow-node">\(\|x_n-x\|\lt\varepsilon/2\)</span>
        <span class="flow-arrow" aria-hidden="true">→</span>
        <span class="flow-node">\(\|x_n-x_m\|=\|(x_n-x)+(x-x_m)\|\)</span>
        <span class="flow-arrow" aria-hidden="true">→</span>
        <span class="flow-node">\(\le\|x_n-x\|+\|x_m-x\|\lt\varepsilon\)</span>
      </div>
    </figure>
    <details class="proof"><summary>Доказательство (билет 8.1)</summary>
      <ol class="proof-steps">
        <li><p><strong>1. Выбираем порог \(N\) для точности \(\varepsilon/2\).</strong> Зафиксируем произвольное \(\varepsilon\gt 0\). Так как \(x_n\to x\), для числа \(\varepsilon/2\gt 0\) найдётся \(N=N(\varepsilon/2)\in\mathbb N\), такое что</p>
        \[\forall n\gt N:\qquad \|x_n-x\|\lt\frac{\varepsilon}{2}.\]</li>
        <li><p><strong>2. Прибавляем и вычитаем \(x\) и применяем неравенство треугольника.</strong> Для любых \(n,m\gt N\):</p>
        \[\|x_n-x_m\|=\|(x_n-x)+(x-x_m)\|\le \|x_n-x\|+\|x-x_m\|.\]</li>
        <li><p><strong>3. Используем симметрию \(\|x-x_m\|=\|x_m-x\|\) и складываем.</strong> Так как оба номера \(n,m\gt N\), получаем</p>
        \[\|x_n-x_m\|\le \|x_n-x\|+\|x_m-x\| \lt \frac{\varepsilon}{2}+\frac{\varepsilon}{2}=\varepsilon.\]
        <p>По определению (<a href="#bilet-7">билет 7</a>) последовательность \(\{x_n\}\) фундаментальна.</p></li>
      </ol>
    </details>
    <div class="note note-nb"><p>Полнота пространства \(E\) здесь не используется — предел \(x\in E\) уже дан. Обратная импликация верна только в полных пространствах (<a href="#bilet-9">билет 9</a> и <a href="#bilet-10">билет 10</a>).</p></div>`,
  cards: [
    [String.raw`Как доказать импликацию \((x_n\to x)\implies(\{x_n\}\text{ фундаментальна})\)?`, String.raw`Для \(\varepsilon\gt 0\) взять \(N\) с \(\|x_n-x\|\lt\varepsilon/2\) при \(n\gt N\); тогда при \(n,m\gt N\) имеем \(\|x_n-x_m\|=\|(x_n-x)+(x-x_m)\|\le\|x_n-x\|+\|x_m-x\|\lt\varepsilon\).`],
    [String.raw`Нужна ли полнота пространства для этой теоремы?`, String.raw`Нет: предел \(x\in E\) уже дан по условию.`]
  ]
},
{
  id: 9,
  title: 'Пример фундаментальной последовательности, не имеющей предела',
  source: 'Фото билета 20261201_140747.jpg · конспект, фото 12',
  body: String.raw`
    <h3>Построение примера</h3>
    <div class="note note-example">
      <p><strong>Пример неполного пространства (фото 12 и билет 9.1):</strong></p>
      <div class="formal-line">\[E=C[-1,1],\qquad \|f\|_1=\int_{-1}^1|f(x)|\,dx;\qquad f_n(x)=\begin{cases} 1, &amp; x\ge \frac{1}{n},\\ nx, &amp; -\frac{1}{n}\le x\le \frac{1}{n},\\ -1, &amp; x\le -\frac{1}{n}. \end{cases}\]</div>
      <p class="plain-explain"><strong>Цель примера:</strong> показать, что \(\{f_n\}\subset C[-1,1]\) фундаментальна по \(\|\cdot\|_1\), но \(\neg\exists g\in C[-1,1]:\ \|f_n-g\|_1\to 0\).</p>
    </div>
    <details><summary>Быстрая проверка аксиом нормы для \(\|f\|_1=\int_{-1}^1|f(x)|\,dx\) на \(C[-1,1]\)</summary>
      <ol class="proof-steps">
        <li><p><strong>1. Неотрицательность и невырожденность.</strong> \(\|f\|_1\ge 0\) очевидно; если \(f\in C[-1,1]\) и \(\int_{-1}^1|f(x)|\,dx=0\), то \(f\equiv 0\) (иначе в точке \(|f(x_0)|\gt 0\) по непрерывности \(|f|\gt |f(x_0)|/2\) на отрезке, и интеграл строго положителен).</p></li>
        <li><p><strong>2. Однородность и треугольник.</strong> \(\|\alpha f\|_1=|\alpha|\|f\|_1\) и \(\|f+g\|_1=\int_{-1}^1|f+g|\,dx\le\int_{-1}^1(|f|+|g|)\,dx=\|f\|_1+\|g\|_1\).</p></li>
      </ol>
    </details>
    <div data-diagram="9"></div>

    <h3>Доказательство фундаментальности через площадь треугольника</h3>
    <details class="proof"><summary>Вычисление \(\|f_n-f_m\|_1\) через площадь \(\triangle ABC\) (фото 12 и билет 9.1)</summary>
      <ol class="proof-steps">
        <li><p><strong>1. Пользуемся нечётностью функций \(f_n, f_m\).</strong> Пусть \(m\gt n\). Тогда \(|f_n(x)-f_m(x)|\) — чётная функция, поэтому интеграл по \([-1,1]\) равен удвоенному интегралу по \([0,1]\):</p>
        \[\|f_n-f_m\|_1=\int_{-1}^1|f_n(x)-f_m(x)|\,dx = 2\int_0^1|f_n(x)-f_m(x)|\,dx.\]</li>
        <li><p><strong>2. Геометрия области между графиками на \([0,1]\).</strong> При \(x\ge 1/n\) обе функции равны \(1\), поэтому разность отлична от нуля лишь на \([0,1/n]\). Между графиками образуется треугольник \(ABC\) с вершинами \(A(0,0)\), \(B(1/m,1)\) и \(C(1/n,1)\): основание \(BC=\frac{1}{n}-\frac{1}{m}\), высота \(h=1\).</p></li>
        <li><p><strong>3. Интеграл = площадь треугольника \(\frac{1}{2}\cdot a\cdot h\).</strong></p>
        \[\|f_n-f_m\|_1 = 2\cdot\frac{1}{2}\cdot 1\cdot\left|\frac{1}{n}-\frac{1}{m}\right| = \left|\frac{1}{n}-\frac{1}{m}\right| \lt \frac{1}{\min(n,m)} \xrightarrow[n,m\to\infty]{} 0.\]
        <p>Значит, \(\forall\varepsilon\gt 0\) при \(n,m\gt 1/\varepsilon\) имеем \(\|f_n-f_m\|_1\lt\varepsilon\) — последовательность \(\{f_n\}\) фундаментальна.</p></li>
      </ol>
    </details>

    <h3>Отсутствие предела в \(C[-1,1]\)</h3>
    <div class="note note-nb">
      <div class="formal-line">\[f_n(x)\xrightarrow[n\to\infty]{}\operatorname{sign}(x)=\begin{cases} 1, &amp; x\gt 0,\\ 0, &amp; x=0,\\ -1, &amp; x\lt 0, \end{cases} \qquad \operatorname{sign}(x)\notin C[-1,1].\]</div>
      <p class="plain-explain"><strong>Главный вывод (фото 12):</strong> <em>полнота — это свойство нормы</em>. На том же множестве \(C[-1,1]\) с равномерной нормой \(\max|f|\) пространство полно, а с интегральной нормой \(\|\cdot\|_1\) — неполно.</p>
    </div>
    <details class="proof"><summary>Строгое доказательство (на допвопрос): \(\neg\exists g\in C[-1,1]:\ \|f_n-g\|_1\to 0\)</summary>
      <ol class="proof-steps">
        <li><p><strong>1. Расстояние от \(f_n\) до \(\operatorname{sign}(x)\).</strong> Между \(f_n\) и \(\operatorname{sign}\) на \([0,1]\) лежит треугольник с основанием \(1/n\) и высотой \(1\) (и симметричный на \([-1,0]\)), поэтому</p>
        \[\|f_n-\operatorname{sign}\|_1 = 2\cdot\frac{1}{2}\cdot 1\cdot\frac{1}{n} = \frac{1}{n}\xrightarrow[n\to\infty]{} 0.\]</li>
        <li><p><strong>2. Предположим, что \(\exists g\in C[-1,1]:\ \|f_n-g\|_1\to 0\).</strong> По неравенству треугольника для \(\|\cdot\|_1\):</p>
        \[0\le \int_{-1}^1|g(x)-\operatorname{sign}(x)|\,dx \le \|g-f_n\|_1+\|f_n-\operatorname{sign}\|_1 \xrightarrow[n\to\infty]{} 0.\]</li>
        <li><p><strong>3. Противоречие в нуле.</strong> Интегралы неотрицательных непрерывных функций \(|g(x)-1|\) на \((0,1]\) и \(|g(x)+1|\) на \([-1,0)\) равны нулю, откуда \(g(x)=1\) при \(x\gt 0\) и \(g(x)=-1\) при \(x\lt 0\). Тогда \(\lim_{x\to 0+}g(x)=1\ne -1=\lim_{x\to 0-}g(x)\), что противоречит непрерывности \(g\) в нуле.</p></li>
      </ol>
    </details>`,
  cards: [
    [String.raw`Задайте пространство, норму и функции \(f_n\) для примера фундаментальной последовательности без предела.`, String.raw`\(E=C[-1,1]\), \(\|f\|_1=\int_{-1}^1|f(x)|\,dx\), \(f_n(x)=1\) при \(x\ge 1/n\), \(nx\) при \(|x|\le 1/n\), \(-1\) при \(x\le -1/n\).`],
    [String.raw`Как вычисляется \(\|f_n-f_m\|_1\) через площадь треугольника?`, String.raw`По нечётности \(2\int_0^1|f_n-f_m|\,dx = 2\cdot\frac12\cdot 1\cdot|1/n-1/m| = |1/n-1/m|\lt \frac{1}{\min(n,m)}\to 0\).`],
    [String.raw`Как строго доказать, что никакая \(g\in C[-1,1]\) не может быть \(\|\cdot\|_1\)-пределом \(f_n\)?`, String.raw`Так как \(\|f_n-\operatorname{sign}\|_1=1/n\to 0\), из \(\|f_n-g\|_1\to 0\) следовало бы \(\int_{-1}^1|g-\operatorname{sign}|\,dx=0\), значит \(g(x)=1\) при \(x\gt 0\) и \(-1\) при \(x\lt 0\) — разрыв в \(0\).`]
  ]
},
{
  id: 10,
  title: 'Определение полного пространства и примеры полных пространств',
  source: 'Фото билета 20261201_140747.jpg и 20261201_140759.jpg · конспект, фото 11–13',
  body: String.raw`
    <h3>Определения полного, банахова и гильбертова пространств</h3>
    <div class="note note-def">
      <p><strong>Полное (банахово) и гильбертово пространства:</strong></p>
      <div class="formal-line">\[E\text{ полно (банахово)} \iff \forall\{x_n\}\subset E:\ \big(\{x_n\}\text{ фундаментальна} \implies \exists x\in E:\ x_n\to x\big).\]
      \[E\text{ гильбертово} \iff E\text{ банахово и }\exists\text{ скалярное произведение }(\cdot,\cdot):\ \|x\|=\sqrt{(x,x)}.\]</div>
      <p class="plain-explain"><strong>Словами:</strong> в полном (банаховом) пространстве у любой фундаментальной последовательности есть предел внутри самого \(E\). Если к полноте добавить скалярное произведение, получаем гильбертово пространство.</p>
    </div>
    <div class="note note-nb">
      <div class="formal-line">\[\text{В полном пространстве }E:\qquad \{x_n\}\text{ сходится} \iff \{x_n\}\text{ фундаментальна}.\]</div>
      <p class="plain-explain">Импликация \((\Rightarrow)\) верна всегда (<a href="#bilet-8">билет 8</a>), а \((\Leftarrow)\) — в точности определение полноты.</p>
    </div>
    <div data-diagram="10"></div>

    <h3>Примеры полных пространств</h3>
    <ol>
      <li><strong>\(\mathbb R\) и \(\mathbb C\) с нормой \(|z|\):</strong> полнота \(\mathbb R\) — критерий Коши из матанализа. Для фундаментальной \(\{z_n\}\subset\mathbb C\) (\(z_n=a_n+ib_n\)): \(|a_n-a_m|,|b_n-b_m|\le|z_n-z_m| \implies \{a_n\},\{b_n\}\) фундаментальны в \(\mathbb R \implies a_n\to a,\ b_n\to b \implies z_n\to a+ib\in\mathbb C\).</li>
      <li><strong>\(\mathbb R^n\) и \(\mathbb C^n\) с нормой \(\|x\|=\sqrt{\sum_{j=1}^n |x_j|^2}\):</strong> \(|x_n^{(j)}-x_m^{(j)}|\le\|x_n-x_m\|\) даёт фундаментальность и сходимость каждой координаты.</li>
      <li><strong>\(C[a,b]\) с равномерной нормой \(\|f\|=\max_{x\in[a,b]}|f(x)|\)</strong> (доказательство ниже).</li>
      <li><strong>\(L_2(a,b)\) с нормой \(\|f\|=\sqrt{\int_a^b |f(x)|^2\,dx}\)</strong> (полно по теореме Рисса–Фишера, в курсе без доказательства).</li>
      <li><strong>\(B(E)\)</strong> с операторной нормой при банаховом \(E\) (без доказательства — фото 13 и <a href="#bilet-14">билет 14</a>).</li>
    </ol>
    <details class="proof"><summary>Доказательство полноты \(C[a,b]\) (билет 10.2, опционально)</summary>
      <ol class="proof-steps">
        <li><p><strong>1. Поточечная фундаментальность и предельная функция \(f(x)\).</strong> Пусть \(\{f_n\}\subset C[a,b]\) фундаментальна в \(\max\)-норме. Для любого фиксированного \(x\in[a,b]\):</p>
        \[|f_n(x)-f_m(x)|\le \max_{t\in[a,b]}|f_n(t)-f_m(t)|=\|f_n-f_m\|\xrightarrow[n,m\to\infty]{} 0.\]
        <p>Значит, числовая последовательность \(\{f_n(x)\}\) фундаментальна в \(\mathbb C\), поэтому в каждой точке \(x\in[a,b]\) существует предел \(f(x):=\lim_{n\to\infty}f_n(x)\).</p></li>
        <li><p><strong>2. Равномерная сходимость \(f_n\rightrightarrows f\).</strong> Зададим \(\varepsilon\gt 0\). По фундаментальности \(\exists N(\varepsilon)\in\mathbb N\), такое что \(\forall n,m\gt N\ \forall x\in[a,b]:\ |f_n(x)-f_m(x)|\lt\varepsilon\). Фиксируя \(n\gt N\) и переходя к пределу \(m\to\infty\), получаем</p>
        \[\forall x\in[a,b]:\ |f_n(x)-f(x)|\le\varepsilon \implies \sup_{x\in[a,b]}|f_n(x)-f(x)|\le\varepsilon \implies f_n\rightrightarrows f.\]</li>
        <li><p><strong>3. Непрерывность \(f\in C[a,b]\) (метод \(\varepsilon/3\)).</strong> Выберем \(n\) с \(\sup_t|f_n(t)-f(t)|\lt\varepsilon/3\); по непрерывности \(f_n\) в \(x_0\) найдётся \(\delta\gt 0\), что \(|f_n(x)-f_n(x_0)|\lt\varepsilon/3\) при \(|x-x_0|\lt\delta\). Тогда</p>
        \[|f(x)-f(x_0)|\le |f(x)-f_n(x)|+|f_n(x)-f_n(x_0)|+|f_n(x_0)-f(x_0)| \lt \frac{\varepsilon}{3}+\frac{\varepsilon}{3}+\frac{\varepsilon}{3}=\varepsilon.\]
        <p>Итак, \(f\in C[a,b]\) и \(\|f_n-f\|=\max|f_n-f|\to 0\).</p></li>
      </ol>
    </details>`,
  cards: [
    [String.raw`Запишите определения полного (банахова) и гильбертова пространств через \(\iff\) и кванторы.`, String.raw`\(E\) банахово \(\iff \forall\{x_n\}\subset E:\ (\{x_n\}\text{ фунд.}\implies \exists x\in E:\ x_n\to x)\). \(E\) гильбертово \(\iff\) банахово и норма порождена скалярным произведением.`],
    [String.raw`Назовите 5 примеров полных пространств из курса.`, String.raw`\(\mathbb R, \mathbb C\); \(\mathbb R^n, \mathbb C^n\); \(C[a,b]\) с \(\max|f|\); \(L_2(a,b)\); \(B(E)\) при банаховом \(E\).`],
    [String.raw`Назовите 3 шага доказательства полноты \(C[a,b]\).`, String.raw`1) \(|f_n(x)-f_m(x)|\le\|f_n-f_m\|\implies \exists f(x)=\lim f_n(x)\); 2) при \(m\to\infty\) из \(|f_n(x)-f_m(x)|\lt\varepsilon\) следует \(f_n\rightrightarrows f\); 3) равномерный предел непрерывных непрерывен (\(\varepsilon/3\)).`]
  ]
}
);
