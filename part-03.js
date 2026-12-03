window.TICKETS.push(
{
  id: 21,
  title: 'Характеристические числа и собственные функции линейного оператора',
  source: 'Фото билета 20261201_141012.jpg · конспект, фото 36–37 и 42',
  body: String.raw`
    <h3>Характеристические и собственные числа, собственные функции</h3>
    <div class="note note-def">
      <p>Пусть \(A:E\to E\) — линейный оператор.</p>
      <div class="formal-line">
        <p>\(\lambda\in\mathbb C\) — <strong>характеристическое число (х.ч.)</strong> \(A \iff \exists u\in E,\ u\ne 0:\quad u-\lambda Au=0\).</p>
        <p>\(u\ne 0\) — <strong>собственная функция (СФ)</strong>, отвечающая х.ч. \(\lambda \iff u-\lambda Au=0\).</p>
        <p>\(\mu\in\mathbb C\) — <strong>собственное число (с.ч.)</strong> \(A \iff \exists u\in E,\ u\ne 0:\quad Au=\mu u\).</p>
      </div>
      <p class="plain-explain"><strong>Словами:</strong> \(\lambda=0\) никогда не бывает х.ч. (при \(\lambda=0\) из \(u-0\cdot Au=0\) следует \(u=0\)). Как подчеркнуто на фото 36, важно не путать с.ч. \(\mu\) из линейной алгебры с х.ч. \(\lambda\) из интегральных уравнений \(u-\lambda Ku=f\).</p>
    </div>

    <h3>Связь характеристических и собственных чисел</h3>
    <div class="note note-thm">
      <p><strong>Теорема (билет 21.2):</strong></p>
      <div class="formal-line">\[\forall\lambda\ne 0:\qquad \big(\lambda\text{ — х.ч. }A\big) \iff \left(\mu=\frac{1}{\lambda}\text{ — с.ч. }A\right),\]</div>
      <p class="plain-explain"><strong>Словами:</strong> ненулевые х.ч. и с.ч. взаимно обратны, а их собственные функции совпадают. Единственное исключение — число \(\mu=0\): оно может быть с.ч. (если \(\ker A\ne\{0\}\)), но не отвечает никакому \(\lambda\).</p>
    </div>
    <details class="proof"><summary>Доказательство связи \(\lambda\) и \(\mu=1/\lambda\)</summary>
      <ol class="proof-steps">
        <li><p><strong>1. Учитываем \(\lambda\ne 0\).</strong> Число \(\lambda=0\) характеристическим быть не может, значит \(\lambda\ne 0\) (и \(\mu=1/\lambda\ne 0\)).</p></li>
        <li><p><strong>2. Делим на \(\lambda\ne 0\).</strong></p>
        \[u-\lambda Au=0 \iff \lambda Au=u \iff Au=\frac{1}{\lambda}u = \mu u.\]
        <p>Одно и то же ненулевое \(u\ne 0\) удовлетворяет обоим уравнениям \(\implies\) собственные функции общие.</p></li>
      </ol>
    </details>
    <div data-diagram="21"></div>

    <h3>Кратность и оценки для \(|\mu|\) и \(|\lambda|\)</h3>
    <div class="note note-def">
      <div class="formal-line">\[\text{Кратность х.ч. }\lambda := \dim\ker(I-\lambda A).\]</div>
      <p class="plain-explain"><strong>Словами:</strong> максимальное число линейно независимых собственных функций, отвечающих этому \(\lambda\).</p>
    </div>
    <div class="note note-thm">
      <p><strong>Оценки через норму оператора \(A\in B(E)\):</strong></p>
      <div class="formal-line">\[\forall\mu\text{ (с.ч.)}:\ |\mu|\le\|A\|; \qquad \forall\lambda\text{ (х.ч., }A\ne 0\text{)}:\ |\lambda|\ge\frac{1}{\|A\|}.\]</div>
      <p class="plain-explain"><strong>Словами:</strong> внутри круга \(|\lambda|\lt 1/\|A\|\) характеристических чисел нет, а снаружи круга \(|\mu|\le\|A\|\) нет собственных чисел.</p>
    </div>
    <details class="proof"><summary>Доказательство оценок \(|\mu|\le\|A\|\) и \(|\lambda|\ge 1/\|A\|\) (восполняет пробел билета 21)</summary>
      <ol class="proof-steps">
        <li><p><strong>1. Оценка для с.ч. \(\mu\).</strong> Пусть \(Au=\mu u\) и \(u\ne 0\) (\(\|u\|\gt 0\)). По рабочему неравенству <a href="#bilet-11">билета 11</a>:</p>
        \[|\mu|\cdot\|u\|=\|\mu u\|=\|Au\|\le \|A\|\cdot\|u\| \implies |\mu|\le\|A\|.\]</li>
        <li><p><strong>2. Переход к х.ч. \(\lambda\).</strong> Подставляем \(\mu=1/\lambda\): \(\frac{1}{|\lambda|}\le\|A\|\). При \(A=0\) х.ч. нет вовсе; при \(A\ne 0\) делим на \(\|A\|\gt 0\) и получаем \(|\lambda|\ge\frac{1}{\|A\|}\).</p></li>
        <li><p><strong>3. Связь с рядом Неймана.</strong> При \(|\lambda|\lt 1/\|A\|\) оператор \(I-\lambda A\) обратим (<a href="#bilet-17">билет 17</a>), значит \(u-\lambda Au=0 \implies u=0\), то есть х.ч. в этом круге нет.</p></li>
      </ol>
    </details>
    <div class="note note-nb"><p><strong>Из конспекта (фото 36–37, 42):</strong> у конечномерного оператора х.ч. конечное число; у вполне непрерывного (в т.ч. Гильберта–Шмидта) — каждое х.ч. имеет конечную кратность, и в любом круге \(|\lambda|\le R\) лежит не более конечного числа х.ч.</p></div>
    <div class="note note-example"><p><strong>Пример:</strong> \((Au)(x)=2\int_0^1 u(y)\,dy\) в \(L_2(0,1)\): при \(\mu\ne 0\) имеем \(u=\text{const}\implies \mu=2\) (кратность \(1\)), значит единственное х.ч. \(\lambda=1/2\) с СФ \(u\equiv 1\). Также \(\mu=0\) — с.ч. (при \(\int_0^1 u=0\)), но парного \(\lambda\) у него нет.</p></div>`,
  cards: [
    [String.raw`Запишите определения х.ч., с.ч. и теорему об их связи через \(\iff\) и \(\exists\).`, String.raw`\(\lambda\) — х.ч. \(\iff\exists u\ne 0:\ u-\lambda Au=0\); \(\mu\) — с.ч. \(\iff\exists u\ne 0:\ Au=\mu u\). При \(\lambda\ne 0\): (\(\lambda\) — х.ч.) \(\iff\) (\(\mu=1/\lambda\) — с.ч.), СФ общие.`],
    [String.raw`Как доказать оценки \(|\mu|\le\|A\|\) и \(|\lambda|\ge 1/\|A\|\)?`, String.raw`Из \(Au=\mu u\) при \(u\ne 0\): \(|\mu|\|u\|=\|Au\|\le\|A\|\|u\|\implies |\mu|\le\|A\|\), а при \(\mu=1/\lambda\): \(|\lambda|\ge 1/\|A\|\).`]
  ]
},
{
  id: 22,
  title: 'Союзное уравнение и сопряжённый оператор в L₂[a,b]',
  source: 'Фото билета 22 (20261201_141012.jpg, 20261201_141025.jpg) · конспект, фото 42–43 и 45',
  body: String.raw`
    <h3>Сопряжённый оператор в \(L_2(a,b)\)</h3>
    <div class="note note-def">
      <p>В \(L_2(a,b)\) со скалярным произведением \((x,y)=\int_a^b x(t)\overline{y(t)}\,dt\) (в конспекте \(\langle x,y\rangle\)) для \(A\in B(L_2(a,b))\):</p>
      <div class="formal-line">\[A^*\text{ — сопряжённый к }A \iff \forall x,y\in L_2(a,b):\quad (Ax,y)=(x,A^*y).\]</div>
      <p class="plain-explain"><strong>Словами:</strong> оператор \(A^*\) — это способ перенести действие оператора \(A\) с первого аргумента скалярного произведения на второй.</p>
    </div>
    <div class="note note-thm">
      <p><strong>Теорема существования и ограниченности \(A^*\) (фото 43 и билет 22.1):</strong></p>
      <div class="formal-line">\[\forall A\in B(L_2(a,b))\ \exists!\,A^*\in B(L_2(a,b)):\quad A^*\text{ линеен и } \|A^*\|\le\|A\|\ (\text{более того, }\|A^*\|=\|A\|).\]</div>
    </div>
    <details class="proof"><summary>Доказательство существования, линейности и ограниченности \(A^*\) (фото 43 и билет 22.1)</summary>
      <ol class="proof-steps">
        <li><p><strong>1. Существование и единственность (теорема Рисса).</strong> Фиксируем \(y\in L_2(a,b)\) и задаём функционал \(l_y(x):=(Ax,y)\). Он линеен по \(x\) и ограничен:</p>
        \[|l_y(x)|=|(Ax,y)|\le \|Ax\|\|y\|\le (\|A\|\|y\|)\|x\|.\]
        <p>По теореме Рисса в гильбертовом пространстве \(\exists!\,z\in L_2(a,b):\ \forall x\ l_y(x)=(x,z)\). Обозначим \(A^*y:=z\); тогда \((Ax,y)=(x,A^*y)\).</p></li>
        <li><p><strong>2. Линейность \(A^*\) (упражнение с фото 43).</strong> Для любых \(y_1,y_2\in L_2(a,b)\), \(\alpha\in\mathbb C\) и всех \(x\in L_2(a,b)\):</p>
        \[(x,A^*(y_1+y_2))=(Ax,y_1+y_2)=(Ax,y_1)+(Ax,y_2)=(x,A^*y_1+A^*y_2),\]
        \[(x,A^*(\alpha y))=(Ax,\alpha y)=\overline\alpha(Ax,y)=\overline\alpha(x,A^*y)=(x,\alpha A^*y).\]
        <p>По единственности представления получаем \(A^*(y_1+y_2)=A^*y_1+A^*y_2\) и \(A^*(\alpha y)=\alpha A^*y\).</p></li>
        <li><p><strong>3. Ограниченность \(\|A^*\|\le\|A\|\) (и равенство \(\|A^*\|=\|A\|\)).</strong> Если \(A^*y=0\), оценка \(\|A^*y\|\le\|A\|\|y\|\) тривиальна. При \(A^*y\ne 0\) положим \(x=A^*y\):</p>
        \[\|A^*y\|^2=(A^*y,A^*y)=(AA^*y,y)\le \|AA^*y\|\|y\|\le \|A\|\|A^*y\|\|y\| \implies \|A^*y\|\le\|A\|\|y\| \implies \|A^*\|\le\|A\|.\]
        <p>Кроме того, \((A^*u,v)=\overline{(v,A^*u)}=\overline{(Av,u)}=(u,Av)\implies (A^*)^*=A \implies \|A\|=\|(A^*)^*\|\le\|A^*\|\), значит \(\|A^*\|=\|A\|\).</p></li>
      </ol>
    </details>

    <h3>Сопряжённый к интегральному оператору</h3>
    <div class="note note-thm">
      <p><strong>Теорема (фото 43):</strong> для оператора Гильберта–Шмидта \((Kf)(x)=\int_a^b K(x,y)f(y)\,dy\) в \(L_2(a,b)\):</p>
      <div class="formal-line">\[(K^*g)(x)=\int_a^b K^*(x,y)g(y)\,dy, \qquad\text{где } K^*(x,y)=\overline{K(y,x)}.\]</div>
      <p class="plain-explain"><strong>Словами:</strong> чтобы получить ядро сопряжённого оператора, нужно поменять местами аргументы \(x\leftrightarrow y\) и взять комплексное сопряжение.</p>
    </div>
    <div class="note note-warn"><p><strong>Критичный пробел в рукописном билете 22.2 (фото 141025):</strong> там вместо вывода стояла одна фраза <em>«после преобр-й получаем»</em>. Ниже — полный вывод с фото 43 через теорему Фубини.</p></div>
    <details class="proof"><summary>Доказательство формулы \(K^*(x,y)=\overline{K(y,x)}\) по Фубини (фото 43)</summary>
      <ol class="proof-steps">
        <li><p><strong>1. Записываем \((Kf,g)\) как двойной интеграл.</strong> Для произвольных \(f,g\in L_2(a,b)\):</p>
        \[(Kf,g)=\int_a^b (Kf)(x)\overline{g(x)}\,dx = \int_a^b \overline{g(x)}\left(\int_a^b K(x,y)f(y)\,dy\right)dx.\]
        <p>(Условие Фубини выполнено, т.к. \(\iint |K||f||g|\le\|K\|_{L_2((a,b)^2)}\|f\|\|g\|\lt\infty\).)</p></li>
        <li><p><strong>2. Меняем порядок интегрирования по теореме Фубини.</strong></p>
        \[(Kf,g)=\int_a^b f(y)\left(\int_a^b K(x,y)\overline{g(x)}\,dx\right)dy.\]</li>
        <li><p><strong>3. Двойное сопряжение во внутреннем интеграле (трюк фото 43).</strong> Используем \(z=\overline{\overline z}\) и \(\overline{a\overline b}=\overline a b\):</p>
        \[\int_a^b K(x,y)\overline{g(x)}\,dx = \overline{\int_a^b \overline{K(x,y)}g(x)\,dx}.\]</li>
        <li><p><strong>4. Считываем \(K^*g\) и переименовываем переменные \(y\leftrightarrow x\).</strong></p>
        \[(Kf,g)=\int_a^b f(y)\,\overline{\left(\int_a^b \overline{K(x,y)}g(x)\,dx\right)}\,dy=(f,K^*g) \implies (K^*g)(y)=\int_a^b \overline{K(x,y)}g(x)\,dx.\]
        <p>Меняя буквы \(y\leftrightarrow x\), получаем \((K^*g)(x)=\int_a^b \overline{K(y,x)}g(y)\,dy\), то есть \(K^*(x,y)=\overline{K(y,x)}\).</p></li>
      </ol>
    </details>

    <h3>Союзное уравнение</h3>
    <div class="note note-def">
      <p><strong>Союзное уравнение к \(u(x)-\lambda\int_a^b K(x,y)u(y)\,dy=f(x)\):</strong></p>
      <div class="formal-line">\[v(x)-\overline\lambda\int_a^b \overline{K(y,x)}v(y)\,dy = g(x) \qquad \big(\text{в }L_2:\ v-\overline\lambda K^*v=g\big).\]</div>
      <p class="plain-explain"><strong>Зачем отдельный термин «союзное» (фото 45):</strong> в пространстве \(C[a,b]\) нет скалярного произведения и абстрактного \(K^*\), но сама явная формула с \(\overline\lambda\) и \(\overline{K(y,x)}\) остаётся осмысленной — её и называют союзным уравнением.</p>
    </div>
    <div class="note note-example"><p><strong>Пример:</strong> для \(u(x)-i\int_0^1 ix\,u(y)\,dy=f(x)\) союзное уравнение имеет \(\overline\lambda=-i\) и \(\overline{K(y,x)}=-iy\): \(v(x)+i\int_0^1 (-iy)v(y)\,dy=g(x)\).</p></div>`,
  cards: [
    [String.raw`Запишите определение \(A^*\) через \(\iff\) и кванторы и формулу ядра \(K^*\).`, String.raw`\(A^*\) сопряжён к \(A\iff \forall x,y\in L_2(a,b):\ (Ax,y)=(x,A^*y)\). Для оператора Г–Ш: \(K^*(x,y)=\overline{K(y,x)}\).`],
    [String.raw`На каких двух шагах держится вывод \(K^*(x,y)=\overline{K(y,x)}\)?`, String.raw`1) Перестановка интегралов в \((Kf,g)\) по теореме Фубини; 2) двойное сопряжение \(\int K(x,y)\overline{g(x)}\,dx=\overline{\int \overline{K(x,y)}g(x)\,dx}\).`]
  ]
},
{
  id: 23,
  title: 'Теорема и альтернатива Фредгольма',
  source: 'Фото билета 23 (20261201_141036.jpg, 20261201_141045.jpg) · конспект, фото 40–45',
  body: String.raw`
    <h3>Формулировка теоремы Фредгольма для оператора Гильберта–Шмидта</h3>
    <div class="note note-thm">
      <p><strong>Теорема Фредгольма (фото 44 и билет 23.1).</strong> Пусть \(K\) — оператор Гильберта–Шмидта в \(L_2(a,b)\) (\(\iint|K(x,y)|^2\,dy\,dx\lt\infty\)), и рассматриваются уравнения \(u-\lambda Ku=f\) и \(v-\overline\lambda K^*v=0\). Тогда:</p>
      <ol>
        <li><strong>Конечность и равенство размерностей ядер:</strong>
        \[\dim\ker(I-\lambda K) = \dim\ker(I-\overline\lambda K^*) = m \lt +\infty.\]
        <em>Словами:</em> однородное уравнение \(u-\lambda Ku=0\) и союзное однородное \(v-\overline\lambda K^*v=0\) имеют либо только нулевые решения (\(m=0\)), либо одинаковое конечное число \(m\ge 1\) линейно независимых решений \(u_1,\dots,u_m\) и \(v_1,\dots,v_m\).</li>
        <li><strong>Нерезонансный случай (\(m=0\), \(\lambda\) — не х.ч.):</strong>
        \[\big(u-\lambda Ku=0 \implies u=0\big) \implies \forall f\in L_2(a,b)\ \exists!\,u\in L_2(a,b):\ u-\lambda Ku=f\quad \big(u=R(\lambda,K)f\big).\]</li>
        <li><strong>Условие разрешимости в резонансном случае (\(m\ge 1\), \(\lambda\) — х.ч.):</strong>
        \[\big(\exists u:\ u-\lambda Ku=f\big) \iff \forall j=1,\dots,m:\ (f,v_j)=0 \qquad \big(\text{то есть } f\perp\ker(I-\overline\lambda K^*)\big).\]</li>
        <li><strong>Общее решение при \(m\ge 1\) и выполненном условии \((f,v_j)=0\):</strong>
        \[u = u_0 + \sum_{j=1}^m c_j u_j\qquad \big(u_0\text{ — частное решение},\ c_j\in\mathbb C\text{ произвольные}\big).\]</li>
      </ol>
    </div>

    <h3>Альтернатива Фредгольма и краткая запись</h3>
    <div class="note note-thm">
      <p><strong>Следствие (альтернатива Фредгольма, фото 44 и билет 23.2):</strong> для уравнения \(u-\lambda Ku=f\) с оператором Гильберта–Шмидта верно ровно одно из двух:</p>
      <div class="formal-line">\[\text{либо }\Big(\forall f\in L_2(a,b)\ \exists!\,u:\ u-\lambda Ku=f\Big), \qquad \text{либо }\Big(\exists u\ne 0:\ u-\lambda Ku=0\Big).\]</div>
    </div>
    <div class="note note-summary">
      <p><strong>Краткая шпаргалка (как внизу билета 23):</strong></p>
      <div class="formal-line">
        <p>\(\lambda\) не х.ч. \(\iff \ker(I-\lambda K)=\{0\} \implies \forall f\ \exists!\,u=R(\lambda,K)f\).</p>
        <p>\(\lambda\) — х.ч. \(\iff m=\dim\ker(I-\lambda K)=\dim\ker(I-\overline\lambda K^*)\ge 1 \implies \big(\text{решение }\exists \iff f\perp v_1,\dots,v_m\big)\), и \(u=u_0+\sum_{j=1}^m c_j u_j\).</p>
      </div>
    </div>
    <div data-diagram="23"></div>

    <h3>Замечание о \(C[a,b]\) и идея доказательства из конспекта</h3>
    <div class="note note-nb"><p><strong>Замечание о \(C[a,b]\) (фото 44–45 и зелёная рамка билета 23):</strong> теорема и альтернатива Фредгольма верны и в \(C[a,b]\) для непрерывного ядра \(K(x,y)\). Так как в \(C[a,b]\) нет скалярного произведения, вместо \(K^*\) берут союзное однородное уравнение \(v(x)-\overline\lambda\int_a^b\overline{K(y,x)}v(y)\,dy=0\), а условие разрешимости записывают как \(\int_a^b f(x)\overline{v_j(x)}\,dx=0\) (\(j=1,\dots,m\)).</p></div>
    <div class="note note-example"><p><strong>Пример:</strong> \((Ku)(x)=\int_0^1 u(y)\,dy\). При \(\lambda\ne 1\): единственное решение \(u=f+\frac{\lambda}{1-\lambda}\int_0^1 f\). При \(\lambda=1\): \(u_1\equiv 1\), \(v_1\equiv 1\), разрешимость \(\iff \int_0^1 f(x)\,dx=0\), и тогда \(u(x)=f(x)+c\).</p></div>
    <details class="proof"><summary>Идея доказательства в конспекте (фото 40–42): двойной ряд Фурье и сведение к конечному рангу</summary>
      <ol class="proof-steps">
        <li><p><strong>1. Приближение ядра Г–Ш вырожденными ядрами (фото 40–41).</strong> Частичная сумма двойного ряда Фурье \(K_N(x,y)=\sum_{n,m=-N}^N C_{n,m}e^{in\frac{2\pi}{b-a}x}e^{im\frac{2\pi}{b-a}y}\) задаёт конечномерный оператор \(F_N\) с \(\|K-F_N\|\le\|K-K_N\|_{L_2((a,b)^2)}\to 0\), то есть \(K\) — вполне непрерывный (компактный) оператор.</p></li>
        <li><p><strong>2. Разбиение \(K=F_\varepsilon+(K-F_\varepsilon)\) и ряд Неймана (фото 41–42).</strong> При фиксированном \(\lambda\ne 0\) подбираем конечномерный \(F_\varepsilon\) так, чтобы \(\|K-F_\varepsilon\|\lt 1/|\lambda|\). По <a href="#bilet-17">билету 17</a> оператор \(B:=I-\lambda(K-F_\varepsilon)\) обратим.</p></li>
        <li><p><strong>3. Сведение к конечномерному уравнению.</strong> Так как \(I-\lambda K=B(I-\lambda B^{-1}F_\varepsilon)\), уравнение \(u-\lambda Ku=f\) равносильно \(u-\lambda F(\lambda)u=\widetilde f\) с конечномерным оператором \(F(\lambda)=B^{-1}F_\varepsilon\) и \(\widetilde f=B^{-1}f\). Далее применяют <a href="#bilet-25">билет 25</a> и теоремы линейной алгебры для СЛАУ.</p></li>
      </ol>
    </details>`,
  cards: [
    [String.raw`Запишите 4 пункта теоремы Фредгольма через \(\dim\ker\) и \(\iff\).`, String.raw`1) \(\dim\ker(I-\lambda K)=\dim\ker(I-\overline\lambda K^*)=m\lt\infty\); 2) \(m=0\implies\forall f\ \exists!\,u=R(\lambda,K)f\); 3) \(m\ge 1\implies(\exists u\iff f\perp v_1,\dots,v_m)\); 4) \(u=u_0+\sum_{j=1}^m c_j u_j\).`],
    [String.raw`Как формулируется альтернатива Фредгольма?`, String.raw`Либо \((\forall f\ \exists!\,u:\ u-\lambda Ku=f)\), либо \((\exists u\ne 0:\ u-\lambda Ku=0)\).`],
    [String.raw`Что меняется в формулировке для пространства \(C[a,b]\)?`, String.raw`Вместо \(K^*\) используют союзное уравнение \(v(x)-\overline\lambda\int_a^b\overline{K(y,x)}v(y)\,dy=0\), а ортогональность пишут явно: \(\int_a^b f(x)\overline{v_j(x)}\,dx=0\).`]
  ]
},
{
  id: 24,
  title: 'Образ оператора, конечномерный оператор и вырожденное ядро',
  source: 'Фото билета 20261201_141045.jpg · конспект, фото 28–29 и 39',
  body: String.raw`
    <h3>Образ оператора</h3>
    <div class="note note-def">
      <p>Пусть \(K:E\to E\) — линейный оператор.</p>
      <div class="formal-line">\[R(K):=\{y\in E\mid \exists x\in E:\ y=Kx\}.\]</div>
      <p class="plain-explain"><strong>Словами:</strong> образ оператора — это множество всех его значений. Так как \(K\) линеен, \(R(K)\) всегда является линейным подпространством в \(E\).</p>
    </div>
    <details class="proof"><summary>Проверка, что \(R(K)\) — линейное подпространство в \(E\)</summary>
      <ol class="proof-steps">
        <li><p><strong>1.</strong> \(0=K0\in R(K)\).</p></li>
        <li><p><strong>2.</strong> Если \(y_1=Kx_1,\ y_2=Kx_2\in R(K)\), то \(\alpha y_1+\beta y_2=K(\alpha x_1+\beta x_2)\in R(K)\).</p></li>
      </ol>
    </details>

    <h3>Конечномерный оператор и его общий вид</h3>
    <div class="note note-def">
      <div class="formal-line">\[K\text{ — конечномерный оператор (конечного ранга)} \iff \dim R(K)=N\lt +\infty.\]</div>
      <p class="plain-explain"><strong>Словами:</strong> образ \(R(K)\) конечномерен, то есть все значения \(Ku\) лежат в конечномерном подпространстве (имеют конечный базис).</p>
    </div>
    <div class="note note-thm">
      <p><strong>Общий вид конечномерного оператора (фото 29, 39 и билет 24.2):</strong></p>
      <div class="formal-line">\[K\text{ конечномерен} \iff \exists N\ge 0,\ \varphi_1,\dots,\varphi_N\in E,\ l_1,\dots,l_N:E\to\mathbb C\text{ (лин. функц.)}:\quad Ku=\sum_{j=1}^N l_j(u)\varphi_j\quad (*).\]</div>
    </div>
    <details class="proof"><summary>Доказательство критерия \(Ku=\sum_{j=1}^N l_j(u)\varphi_j\) (билет 24.2)</summary>
      <ol class="proof-steps">
        <li><p><strong>1. \((\Rightarrow)\) Выбираем базис в \(R(K)\).</strong> Пусть \(\dim R(K)=N\), и \(\varphi_1,\dots,\varphi_N\) — базис \(R(K)\). Тогда \(\forall u\in E\ \exists!\,l_1(u),\dots,l_N(u)\in\mathbb C:\ Ku=\sum_{j=1}^N l_j(u)\varphi_j\). По линейности \(K\) и единственности координат в базисе:</p>
        \[\sum_{j=1}^N l_j(\alpha u+\beta v)\varphi_j = K(\alpha u+\beta v) = \alpha Ku+\beta Kv = \sum_{j=1}^N\big(\alpha l_j(u)+\beta l_j(v)\big)\varphi_j \implies l_j(\alpha u+\beta v)=\alpha l_j(u)+\beta l_j(v),\]
        <p>то есть \(l_j\) — линейные функционалы на \(E\).</p></li>
        <li><p><strong>2. \((\Leftarrow)\) Включение в линейную оболочку.</strong> Если \(Ku=\sum_{j=1}^N l_j(u)\varphi_j\), то \(R(K)\subseteq\mathcal L\{\varphi_1,\dots,\varphi_N\} \implies \dim R(K)\le N\lt +\infty\).</p></li>
      </ol>
    </details>

    <h3>Вырожденное ядро</h3>
    <div class="note note-def">
      <div class="formal-line">\[K(x,t)\text{ — вырожденное ядро} \iff K(x,t)=\sum_{j=1}^N \varphi_j(x)\psi_j(t).\]</div>
      <p class="plain-explain"><strong>Словами:</strong> переменные \(x\) и \(t\) разделяются в конечную сумму произведений функций только от \(x\) и только от \(t\).</p>
    </div>
    <div class="note note-example"><p><strong>Пример (фото 28):</strong> \(K(x,y)=\cos\alpha(x-y)=\cos\alpha x\cos\alpha y+\sin\alpha x\sin\alpha y\) — вырожденное ядро (\(N=2\)).</p></div>

    <h3>Интегральный оператор с вырожденным ядром и обратный вопрос</h3>
    <div class="note note-thm">
      <p><strong>Теорема (фото 29 и билет 24.4):</strong></p>
      <div class="formal-line">
        <p>1) \(K(x,t)=\sum_{j=1}^N\varphi_j(x)\psi_j(t) \implies\) интегральный оператор \(K\) конечномерен (\(\dim R(K)\le N\)).</p>
        <p>2) Обратно: в \(L_2(a,b)\) всякий \(K\in B(L_2)\) конечного ранга имеет вырожденное ядро; в \(C[a,b]\) — <strong>не всякий</strong>.</p>
      </div>
    </div>
    <details class="proof"><summary>Доказательство прямой части, обратного факта в \(L_2\) и контрпримера в \(C[0,1]\)</summary>
      <ol class="proof-steps">
        <li><p><strong>1. Вырожденное ядро \(\implies\) конечномерность.</strong> Выносим \(\varphi_j(x)\) за интеграл по \(t\):</p>
        \[(Ku)(x)=\int_a^b\left(\sum_{j=1}^N\varphi_j(x)\psi_j(t)\right)u(t)\,dt = \sum_{j=1}^N \varphi_j(x)\underbrace{\int_a^b \psi_j(t)u(t)\,dt}_{l_j(u)} \implies R(K)\subseteq\mathcal L\{\varphi_1,\dots,\varphi_N\}.\]</li>
        <li><p><strong>2. Обратно в \(L_2(a,b)\) (теорема Рисса).</strong> Выберем ортонормированный базис \(\varphi_1,\dots,\varphi_N\) в \(R(K)\). Тогда \(l_j(u)=(Ku,\varphi_j)\), откуда \(|l_j(u)|\le\|K\|\|\varphi_j\|\|u\|\) (\(l_j\) ограничен). По теореме Рисса \(\exists\psi_j\in L_2(a,b):\ l_j(u)=\int_a^b \psi_j(t)u(t)\,dt \implies K(x,t)=\sum_{j=1}^N\varphi_j(x)\psi_j(t)\).</p></li>
        <li><p><strong>3. Контрпример в \(C[0,1]\) (фото 29 и билет 24.4).</strong> Оператор \((Ku)(x)=u(0)\cdot x+\int_0^1 u(t)\,dt\) ограничен и конечномерен (\(\varphi_1=x,\ l_1(u)=u(0);\ \varphi_2=1,\ l_2(u)=\int_0^1 u(t)\,dt\), \(\dim R(K)=2\)), но не представим никаким интегральным ядром \(\int_0^1 K(x,t)u(t)\,dt\): для \(u_n(t)=\max(0,1-nt)\) имеем \((Ku_n)(1)=1+\frac{1}{2n}\to 1\), тогда как \(\int_0^1 K(1,t)u_n(t)\,dt\to 0\) по теореме Лебега.</p></li>
      </ol>
    </details>`,
  cards: [
    [String.raw`Запишите через \(\iff\) определения конечномерного оператора и вырожденного ядра.`, String.raw`\(K\) конечномерен \(\iff \dim R(K)\lt\infty \iff Ku=\sum_{j=1}^N l_j(u)\varphi_j\). Ядро вырождено \(\iff K(x,t)=\sum_{j=1}^N\varphi_j(x)\psi_j(t)\).`],
    [String.raw`Приведите пример конечномерного оператора в \(C[0,1]\), не имеющего интегрального ядра.`, String.raw`\((Ku)(x)=u(0)\cdot x+\int_0^1 u(t)\,dt\): \(\dim R(K)=2\), но функционал \(u(0)\) не задаётся интегралом \(\int_0^1 \psi(t)u(t)\,dt\).`]
  ]
},
{
  id: 25,
  title: 'Сведение уравнения второго рода с конечномерным оператором к СЛАУ',
  source: 'Конспект, фото 29–38 (в фото расписанных билетов отсутствует)',
  body: String.raw`
    <h3>Сведение уравнения к СЛАУ (метод I)</h3>
    <div class="note note-def">
      <p>Пусть \(Ku=\sum_{j=1}^J l_j(u)\varphi_j\) — конечномерный оператор, и решается уравнение \(u-\lambda Ku=f\):</p>
      <div class="formal-line">\[y_j:=l_j(u),\quad A_{kj}:=l_k(\varphi_j),\quad b_k:=l_k(f) \implies (I-\lambda A)\bar y=\bar b,\qquad u=f+\lambda\sum_{j=1}^J y_j\varphi_j.\]</div>
      <p class="plain-explain"><strong>Словами (фото 30):</strong> неизвестные числа \(y_j=l_j(u)\) выражают \(u=f+\lambda\sum y_j\varphi_j\); подействовав на это равенство каждым функционалом \(l_k\), получаем обычную СЛАУ размера \(J\times J\).</p>
    </div>
    <div class="note note-nb"><p><strong>О знаке в конспекте:</strong> на фото 30 стоит знак плюс (\(u+\lambda Ku=f \to (I+\lambda A)\bar y=\bar b,\ u=f-\lambda\sum y_j\varphi_j\)), а в примерах на фото 33–38 и в теории Фредгольма — знак минус. Переход: \(\lambda\leftrightarrow -\lambda\).</p></div>
    <div data-diagram="25"></div>

    <h3>Доказательство равносильности (биекция решений)</h3>
    <div class="note note-thm">
      <p><strong>Теорема о биекции (фото 35–36):</strong> отображения \(g(u):=\big(l_1(u),\dots,l_J(u)\big)\) и \(h(\bar y):=f+\lambda\sum_{j=1}^J y_j\varphi_j\) взаимно обратны на множествах решений:</p>
      <div class="formal-line">\[\big(u\text{ решает }u-\lambda Ku=f\big) \iff \big(\bar y=g(u)\text{ решает }(I-\lambda A)\bar y=\bar b\text{ и }u=h(\bar y)\big).\]</div>
    </div>
    <details class="proof"><summary>Полное доказательство биекции \(g\circ h=\mathrm{id}\), \(h\circ g=\mathrm{id}\) (фото 30–31, 35–36)</summary>
      <ol class="proof-steps">
        <li><p><strong>1. \(g\) переводит решение уравнения в решение СЛАУ.</strong> Если \(u-\lambda\sum_{j=1}^J l_j(u)\varphi_j=f\), то, действуя \(l_k\) и подставляя \(y_j=l_j(u)\), получаем \(y_k-\lambda\sum_{j=1}^J A_{kj}y_j=b_k\), то есть \((I-\lambda A)\bar y=\bar b\).</p></li>
        <li><p><strong>2. \(h\) переводит решение СЛАУ в решение уравнения (фото 30–31).</strong> Пусть \((I-\lambda A)\bar y=\bar b\), и \(u:=h(\bar y)=f+\lambda\sum_{j=1}^J y_j\varphi_j\). Вычислим \(l_k(u)\):</p>
        \[l_k(u)=l_k(f)+\lambda\sum_{j=1}^J y_j l_k(\varphi_j)=b_k+\lambda(A\bar y)_k = y_k\qquad (\text{т.к. }\bar y=\bar b+\lambda A\bar y).\]
        <p>Значит \(Ku=\sum_{j=1}^J l_j(u)\varphi_j=\sum_{j=1}^J y_j\varphi_j\), откуда \(u-\lambda Ku=f\).</p></li>
        <li><p><strong>3. Проверка \(g\circ h=\mathrm{id}\).</strong> Из вычисления в п. 2 сразу имеем \(\big((g\circ h)(\bar y)\big)_k=l_k(u)=y_k \implies (g\circ h)(\bar y)=\bar y\).</p></li>
        <li><p><strong>4. Проверка \(h\circ g=\mathrm{id}\).</strong> Для любого решения \(u\) уравнения \(u-\lambda Ku=f\):</p>
        \[(h\circ g)(u)=f+\lambda\sum_{j=1}^J l_j(u)\varphi_j = f+\lambda Ku = u.\]</li>
        <li><p><strong>5. Следствия о числе решений и х.ч. (фото 36–37).</strong> Отображения \(g,h\) задают биекцию (причём при \(f=0\) имеем \(u=0\iff \bar y=0\)). Поэтому: (а) при \(\det(I-\lambda A)\ne 0\) решение единственно; (б) х.ч. оператора \(K\) — это в точности корни \(\det(I-\lambda A)=0\), значит их не более \(J\) и кратность каждого конечна.</p></li>
      </ol>
    </details>

    <h3>Условие равносильности и метод II</h3>
    <div class="note note-nb">
      <p><strong>Роль линейной независимости \(\varphi_1,\dots,\varphi_J\) (NB фото 30 и метод II с фото 35):</strong></p>
      <ul>
        <li><strong>Метод I (через \(y_k=l_k(u)\)):</strong> доказанная выше биекция \(g\circ h=\mathrm{id},\ h\circ g=\mathrm{id}\) верна при <em>любых</em> \(\varphi_j\), но в конспекте (фото 30) сразу фиксируют: <em>«считаем, что \(\varphi_j\) линейно независимы»</em>, чтобы не тащить лишние уравнения.</li>
        <li><strong>Метод II (подстановка \(u=f+\sum_{j=1}^J C_j\varphi_j\) и приравнивание коэффициентов при \(\varphi_j\), фото 35):</strong> здесь переход от равенства \(\sum_{j=1}^J(\dots)\varphi_j=0\) к обнулению каждого коэффициента равносилен <strong>тогда и только тогда, когда функции \(\varphi_1,\dots,\varphi_J\) линейно независимы</strong>!</li>
      </ul>
    </div>

    <h3>Разобранные примеры из конспекта (фото 33–34 и 37–38)</h3>
    <details class="proof"><summary>Пример 1 (фото 33–34): \(y(x)-\lambda\int_0^\pi\cos(x+t)y(t)\,dt=f(x)\)</summary>
      <ol class="proof-steps">
        <li><p><strong>1. Разложение ядра.</strong> \(\cos(x+t)=\cos x\cos t-\sin x\sin t \implies \varphi_1=\cos x,\ \varphi_2=\sin x,\ l_1(y)=\int_0^\pi\cos t\,y(t)\,dt,\ l_2(y)=-\int_0^\pi\sin t\,y(t)\,dt\).</p></li>
        <li><p><strong>2. Матрица \(A\) и СЛАУ.</strong> \(A_{11}=\frac{\pi}{2},\ A_{12}=A_{21}=0,\ A_{22}=-\frac{\pi}{2}\). Диагональная СЛАУ:</p>
        \[\left(1-\frac{\lambda\pi}{2}\right)y_1 = b_1,\qquad \left(1+\frac{\lambda\pi}{2}\right)y_2 = b_2\qquad \big(b_1=l_1(f),\ b_2=l_2(f)\big).\]</li>
        <li><p><strong>3. Ответ по всем \(\lambda\):</strong></p>
        <ul>
          <li>\(\lambda\ne\pm\frac{2}{\pi}\): \(y(x)=f(x)+\frac{\lambda b_1}{1-\lambda\pi/2}\cos x+\frac{\lambda b_2}{1+\lambda\pi/2}\sin x\) (единственное);</li>
          <li>\(\lambda=\frac{2}{\pi}\): решение \(\exists \iff b_1=0\); тогда \(y(x)=f(x)+C\cos x+\frac{b_2}{\pi}\sin x\);</li>
          <li>\(\lambda=-\frac{2}{\pi}\): решение \(\exists \iff b_2=0\); тогда \(y(x)=f(x)-\frac{b_1}{\pi}\cos x+C\sin x\).</li>
        </ul></li>
      </ol>
    </details>
    <details class="proof"><summary>Пример 2 (фото 37–38): \(u(x)-\lambda\big(u(0)+x\int_0^1 u(t)\,dt\big)=x^2\)</summary>
      <ol class="proof-steps">
        <li><p><strong>1. Параметры СЛАУ.</strong> \(\varphi_1=1,\ \varphi_2=x\), \(l_1(u)=u(0),\ l_2(u)=\int_0^1 u(t)\,dt\), \(b_1=0,\ b_2=\frac{1}{3}\), \(A=\begin{pmatrix}1 &amp; 0\\ 1 &amp; 1/2\end{pmatrix}\).</p></li>
        <li><p><strong>2. Треугольная СЛАУ.</strong> \((1-\lambda)y_1=0\), \(-\lambda y_1+(1-\lambda/2)y_2=1/3\); \(\det(I-\lambda A)=(1-\lambda)(1-\lambda/2)\).</p></li>
        <li><p><strong>3. Три режима:</strong> \(\lambda\ne 1,2 \implies u=x^2+\frac{2\lambda}{3(2-\lambda)}x\); \(\lambda=1 \implies u=x^2+C+(2C+\frac{2}{3})x\) (\(\forall C\in\mathbb C\)); \(\lambda=2 \implies 0=\frac{1}{3}\) (решений нет).</p></li>
      </ol>
    </details>`,
  cards: [
    [String.raw`Как задаётся СЛАУ для \(u-\lambda\sum_{j=1}^J l_j(u)\varphi_j=f\) и каковы взаимно обратные отображения \(g,h\)?`, String.raw`\(y_j=l_j(u)\), \(A_{kj}=l_k(\varphi_j)\), \(b_k=l_k(f)\), СЛАУ \((I-\lambda A)\bar y=\bar b\). Биекция: \(g(u)=(l_1(u),\dots,l_J(u))\), \(h(\bar y)=f+\lambda\sum_{j=1}^J y_j\varphi_j\).`],
    [String.raw`Каково условие равносильности при приравнивании коэффициентов в методе II?`, String.raw`Линейная независимость функций \(\varphi_1,\dots,\varphi_J\).`]
  ]
},
{
  id: 26,
  title: 'Ядра со слабой особенностью и ограниченность в L₂[a,b]',
  source: 'Конспект, фото 47–48 · bilety26-30.pdf, стр. 3–5 (в фото расписанных билетов отсутствует)',
  body: String.raw`
    <h3>Определение ядра со слабой особенностью</h3>
    <div class="note note-def">
      <p>Пусть \(-\infty\lt a\lt b\lt +\infty\).</p>
      <div class="formal-line">\[K(x,y)\text{ — ядро со слабой особенностью на }[a,b]^2 \iff K(x,y)=\frac{\varphi(x,y)}{|x-y|^\alpha},\quad 0\lt\alpha\lt 1,\quad \exists C\gt 0:\ |\varphi(x,y)|\le C.\]</div>
      <p class="plain-explain"><strong>Словами (фото 48):</strong> ядро уходит в бесконечность при \(x=y\), но медленнее, чем \(|x-y|^{-1}\), поэтому особенность интегрируема (в частности, на фото 47 рассмотрен разностный случай \(\varphi(x-y)/|x-y|^\alpha\)).</p>
    </div>
    <div data-diagram="26"></div>

    <h3>Ограниченность в \(L_2(a,b)\) при \(\alpha\lt 1/2\)</h3>
    <div class="note note-thm">
      <p><strong>Теорема (фото 47):</strong></p>
      <div class="formal-line">\[0\lt\alpha\lt\frac{1}{2} \implies \int_a^b dx\int_a^b |K(x,y)|^2\,dy\lt +\infty \implies K\in B(L_2(a,b)),\quad \|K\|_{L_2}\le C(b-a)^{1-\alpha}\sqrt{\frac{2}{1-2\alpha}}.\]</div>
      <p class="plain-explain"><strong>Словами:</strong> при \(\alpha\lt 1/2\) ядро удовлетворяет условию Гильберта–Шмидта, значит оператор \(K\) ограничен в \(L_2(a,b)\) по <a href="#bilet-15">билету 15</a>.</p>
    </div>
    <div class="note note-warn"><p><strong>Ловушка на фото 47 конспекта:</strong> после замены \(z=y-x\) нельзя расширять пределы до \(\int_{-\infty}^{+\infty}\frac{dz}{|z|^{2\alpha}}\) — этот интеграл расходится на \(\pm\infty\) при \(2\alpha\lt 1\)! Обязательно сохранять \(|z|=|y-x|\le b-a\).</p></div>
    <details class="proof"><summary>Доказательство ограниченности при \(\alpha\lt 1/2\) (фото 47 с исправленными пределами)</summary>
      <ol class="proof-steps">
        <li><p><strong>1. Выносим \(C^2\) из-под интеграла.</strong></p>
        \[\int_a^b dx\int_a^b |K(x,y)|^2\,dy = \int_a^b dx\int_a^b \frac{|\varphi(x,y)|^2}{|x-y|^{2\alpha}}\,dy \le C^2\int_a^b dx\int_a^b \frac{dy}{|x-y|^{2\alpha}}.\]</li>
        <li><p><strong>2. Замена \(z=y-x\) при \(|z|\le b-a\) (исправление фото 47).</strong> Так как \(x,y\in[a,b]\implies a-x\ge -(b-a)\) и \(b-x\le b-a\), при \(2\alpha\lt 1\) имеем</p>
        \[\int_a^b\frac{dy}{|x-y|^{2\alpha}} = \int_{a-x}^{b-x}\frac{dz}{|z|^{2\alpha}} \le \int_{-(b-a)}^{b-a}\frac{dz}{|z|^{2\alpha}} = 2\int_0^{b-a}z^{-2\alpha}\,dz = \frac{2(b-a)^{1-2\alpha}}{1-2\alpha} \lt +\infty.\]
        <p>Интегрируя по \(x\in[a,b]\), получаем \(\iint |K|^2\le \frac{2C^2(b-a)^{2-2\alpha}}{1-2\alpha}\lt +\infty\) (точный интеграл по квадрату равен \(\frac{2(b-a)^{2-2\alpha}}{(1-2\alpha)(2-2\alpha)}\)).</p></li>
        <li><p><strong>3. Применяем билет 15.</strong> По теореме об операторе Гильберта–Шмидта \(K\in B(L_2(a,b))\) и \(\|K\|_{L_2}\le \left(\iint |K|^2\right)^{1/2}\lt +\infty\).</p></li>
      </ol>
    </details>

    <h3>Случай \(1/2\le\alpha\lt 1\) и компактность</h3>
    <div class="note note-nb"><p><strong>Замечание (фото 48, б/д):</strong> при <strong>всех</strong> \(0\lt\alpha\lt 1\) оператор со слабой особенностью в \(L_2(a,b)\) <strong>ограничен и вполне непрерывен (компактен)</strong>. Случай \(\alpha\lt 1/2\) даёт оператор Г–Ш (<a href="#bilet-23">билет 23</a>), а \(\alpha=1/2\) — ядро Абеля (<a href="#bilet-20">билет 20</a>).</p></div>
    <details class="proof"><summary>Дополнительно: ограниченность при \(1/2\le\alpha\lt 1\) (тест Шура)</summary>
      <ol class="proof-steps">
        <li><p><strong>1.</strong> Расщепляем \(|K||u|=|K|^{1/2}\cdot(|K|^{1/2}|u|)\) и применяем Коши–Буняковского: \(|(Ku)(x)|^2 \le \left(\int_a^b |K|\,dy\right)\left(\int_a^b |K||u(y)|^2\,dy\right)\).</p></li>
        <li><p><strong>2.</strong> При \(0\lt\alpha\lt 1\): \(\int_a^b |K(x,y)|\,dy \le \frac{2C(b-a)^{1-\alpha}}{1-\alpha}=:M\), и то же по \(x\).</p></li>
        <li><p><strong>3.</strong> Интегрируя по \(x\) и меняя порядок интегрирования: \(\|Ku\|^2\le M^2\|u\|^2 \implies \|K\|\le M\).</p></li>
      </ol>
    </details>
    <div class="note note-example"><p><strong>Пример:</strong> для \(K(x,y)=|x-y|^{-1/4}\) на \([0,1]\) (\(\alpha=1/4\lt 1/2\)) имеем \(\iint|K|^2=\frac{8}{3}\), значит \(\|K\|_{L_2}\le\sqrt{8/3}\).</p></div>`,
  cards: [
    [String.raw`Дайте формальное определение ядра со слабой особенностью.`, String.raw`\(K(x,y)=\frac{\varphi(x,y)}{|x-y|^\alpha}\) на \([a,b]^2\), где \(0\lt\alpha\lt 1\) и \(\exists C\gt 0:\ |\varphi(x,y)|\le C\).`],
    [String.raw`Как доказать ограниченность при \(\alpha\lt 1/2\) и какая ошибка есть на фото 47?`, String.raw`Оценить \(\int_a^b|x-y|^{-2\alpha}\,dy\le\int_{-(b-a)}^{b-a}|z|^{-2\alpha}\,dz=\frac{2(b-a)^{1-2\alpha}}{1-2\alpha}\lt\infty\) (Г–Ш \(\implies\) ограничен). На фото 47 ошибочно расширены пределы до \(\pm\infty\).`]
  ]
},
{
  id: 27,
  title: 'Однородные распределения и однородность их преобразования Фурье',
  source: 'Конспект, фото 48–51 · bilety26-30.pdf, стр. 5–8 (в фото расписанных билетов отсутствует)',
  body: String.raw`
    <h3>Определение однородного распределения</h3>
    <p>Для обычной однородной функции \(f(tx)=t^a f(x)\) (\(t\gt 0\)) замена \(x'=tx\) (\(dx'=t^n dx\)) даёт \(\int f(x)\varphi(x)\,dx = t^{-a-n}\int f(x')\varphi(x'/t)\,dx'\). Это и берётся за определение для распределений:</p>
    <div class="note note-def">
      <p><strong>Однородное распределение степени \(a\) на \(\mathbb R^n\) (фото 48):</strong> обозначим \(\varphi_t(x):=\varphi(x/t)\) (\(t\gt 0\)).</p>
      <div class="formal-line">\[f\text{ однородно степени }a \iff \forall t\gt 0\ \forall\varphi:\quad \langle f,\varphi\rangle = t^{-a-n}\langle f,\varphi_t\rangle \iff \langle f,\varphi_t\rangle = t^{a+n}\langle f,\varphi\rangle.\]</div>
      <p class="plain-explain"><strong>Словами:</strong> растяжение аргумента пробной функции в \(t\) раз умножает значение распределения на \(t^{a+n}\).</p>
    </div>

    <h3>Примеры и базовые свойства (фото 48–49)</h3>
    <div class="note note-example"><p><strong>Пример \(\delta(x)\):</strong> \(\langle\delta,\varphi_t\rangle=\varphi(0/t)=\varphi(0)=t^0\langle\delta,\varphi\rangle \implies a+n=0 \implies a=-n\) (в \(\mathbb R^1\): степень \(-1\)).</p></div>
    <div class="note note-thm">
      <p><strong>Свойства (фото 49):</strong> для любого мультииндекса \(\alpha=(\alpha_1,\dots,\alpha_n)\):</p>
      <div class="formal-line">\[f\text{ однородно ст. }a \implies \Big(1)\ \partial^\alpha f\text{ однородно ст. }a-|\alpha|;\qquad 2)\ x^\alpha f\text{ однородно ст. }a+|\alpha|\Big).\]</div>
    </div>
    <details class="proof"><summary>Доказательство свойств для \(\partial^\alpha f\) и \(x^\alpha f\) (фото 49)</summary>
      <ol class="proof-steps">
        <li><p><strong>1. Производная растянутой функции.</strong> Из \(\frac{\partial}{\partial x_k}\varphi(x/t)=\frac{1}{t}(\partial_{x_k}\varphi)(x/t)\) имеем \((\partial^\alpha\varphi)_t = t^{|\alpha|}\partial^\alpha(\varphi_t)\).</p></li>
        <li><p><strong>2. Степень \(\partial^\alpha f\).</strong></p>
        \[\langle\partial^\alpha f,\varphi\rangle = (-1)^{|\alpha|}\langle f,\partial^\alpha\varphi\rangle = (-1)^{|\alpha|}t^{-a-n}\langle f,(\partial^\alpha\varphi)_t\rangle = t^{-a+|\alpha|-n}\langle f,(-1)^{|\alpha|}\partial^\alpha\varphi_t\rangle = t^{-(a-|\alpha|)-n}\langle\partial^\alpha f,\varphi_t\rangle.\]</li>
        <li><p><strong>3. Степень \(x^\alpha f\) (упражнение с фото 49).</strong> Так как \((x^\alpha\varphi)_t = t^{-|\alpha|}x^\alpha\varphi_t\):</p>
        \[\langle x^\alpha f,\varphi\rangle = \langle f,x^\alpha\varphi\rangle = t^{-a-n}\langle f,(x^\alpha\varphi)_t\rangle = t^{-(a+|\alpha|)-n}\langle f,x^\alpha\varphi_t\rangle = t^{-(a+|\alpha|)-n}\langle x^\alpha f,\varphi_t\rangle.\]</li>
      </ol>
    </details>

    <h3>Однородность преобразования Фурье</h3>
    <div class="note note-def">
      <p><strong>Унитарная нормировка преобразования Фурье (фото 50):</strong></p>
      <div class="formal-line">\[(F\varphi)(\xi)=\frac{1}{(2\pi)^{n/2}}\int_{\mathbb R^n}e^{-i\xi\cdot x}\varphi(x)\,dx,\quad (F^{-1}\psi)(x)=\frac{1}{(2\pi)^{n/2}}\int_{\mathbb R^n}e^{i\xi\cdot x}\psi(\xi)\,d\xi,\quad \langle F[f],\varphi\rangle=\langle f,F[\varphi]\rangle.\]</div>
    </div>
    <div class="note note-thm">
      <p><strong>Главная теорема (фото 50):</strong></p>
      <div class="formal-line">\[\big(f\in\mathcal S'(\mathbb R^n)\text{ однородно степени }a\big) \implies \big(F[f]\text{ однородно степени }-n-a\big).\]</div>
    </div>
    <div class="note note-warn"><p><strong>Две ошибки на фото 50–51:</strong> (1) На фото 50 в заголовке написано «степени \(n-a\)» вместо «\(-n-a\)» (внизу листа доказано верно: \(b=-a-n\)). (2) В NB на фото 51 («гладкая вне \(0 \implies F[f]\) гладкое вне \(0\)») пропущено слово <strong>«однородная»</strong>: без однородности это неверно (для \(e^{ix}\) имеем \(\widehat{e^{ix}}=\sqrt{2\pi}\delta(\xi-1)\)).</p></div>
    <details class="proof"><summary>Доказательство однородности \(F[f]\) степени \(-n-a\) (фото 50)</summary>
      <ol class="proof-steps">
        <li><p><strong>1. Перебрасываем \(F\) и растяжение на \(\varphi\).</strong></p>
        \[\langle\hat f,\varphi\rangle = \langle f,\hat\varphi\rangle = t^{-a-n}\langle f,(\hat\varphi)_t\rangle.\]</li>
        <li><p><strong>2. Считаем \((\hat\varphi)_t(\xi)=\hat\varphi(\xi/t)\) заменой \(x'=x/t\) (\(dx=t^n dx'\)).</strong></p>
        \[(\hat\varphi)_t(\xi)=\frac{1}{(2\pi)^{n/2}}\int_{\mathbb R^n}e^{-i(\xi/t)\cdot x}\varphi(x)\,dx = \frac{t^n}{(2\pi)^{n/2}}\int_{\mathbb R^n}e^{-i\xi\cdot x'}\varphi(tx')\,dx' = t^n\widehat{(\varphi_{1/t})}(\xi).\]</li>
        <li><p><strong>3. Сокращаем \(t^{-n}\cdot t^n=1\).</strong></p>
        \[\langle\hat f,\varphi\rangle = t^{-a-n}\cdot t^n\langle f,\widehat{(\varphi_{1/t})}\rangle = t^{-a}\langle\hat f,\varphi_{1/t}\rangle.\]</li>
        <li><p><strong>4. Полагаем \(s=1/t\gt 0\) и находим степень \(b\).</strong> Тогда \(\langle\hat f,\varphi\rangle=s^a\langle\hat f,\varphi_s\rangle\). Сравнивая с \(s^{-b-n}\): \(-b-n=a \implies b=-n-a\).</p></li>
      </ol>
    </details>
    <div class="note note-example"><p><strong>Проверка:</strong> \(\delta(x)\) однородна степени \(-n \implies \hat\delta=(2\pi)^{-n/2}\cdot 1\) однородна степени \(-n-(-n)=0\).</p></div>`,
  cards: [
    [String.raw`Запишите определение однородного распределения через \(\iff\) и кванторы.`, String.raw`\(f\) однородно степени \(a \iff \forall t\gt 0\ \forall\varphi:\ \langle f,\varphi\rangle = t^{-a-n}\langle f,\varphi_t\rangle \iff \langle f,\varphi_t\rangle=t^{a+n}\langle f,\varphi\rangle\).`],
    [String.raw`Как меняется степень однородности \(a\) при действии \(\partial^\alpha\), \(x^\alpha\) и \(F\)?`, String.raw`\(\partial^\alpha f\): \(a-|\alpha|\); \(x^\alpha f\): \(a+|\alpha|\); \(F[f]\): \(-n-a\).`]
  ]
},
{
  id: 28,
  title: 'Представление сингулярного оператора через Фурье и его символ',
  source: 'Конспект, фото 47, 51–52 · bilety26-30.pdf, стр. 8–11 (в фото расписанных билетов отсутствует)',
  body: String.raw`
    <h3>Сингулярный интегральный оператор и распределение \(\mathcal P\frac{1}{x}\)</h3>
    <div class="note note-def">
      <p><strong>Сингулярный интегральный оператор (СИО) \(S\) (фото 47, 52):</strong></p>
      <div class="formal-line">\[(Su)(x):=\mathrm{v.p.}\int_{-\infty}^{+\infty}\frac{u(y)}{x-y}\,dy = \lim_{\varepsilon\to 0+}\int_{|x-y|\gt\varepsilon}\frac{u(y)}{x-y}\,dy = \left(\mathcal P\frac{1}{x}*u\right)(x).\]</div>
      <p class="plain-explain"><strong>Словами:</strong> вырезаем симметричную \(\varepsilon\)-окрестность особенности \(y=x\) и переходим к пределу \(\varepsilon\to 0+\).</p>
    </div>
    <div class="note note-warn"><p><strong>Опечатки в конспекте:</strong> на фото 47 написано \(u(x)\) вместо \(u(y)\), а на фото 52 — \(\frac{u(x)}{y-x}\,dx\) вместо \(\frac{u(y)}{x-y}\,dy\). Для свёртки с \(\mathcal P\frac1x\) в знаменателе должно быть именно \(x-y\).</p></div>
    <details class="proof"><summary>Регуляризация распределения \(\mathcal P\frac{1}{x}\) (фото 51)</summary>
      <ol class="proof-steps">
        <li><p><strong>1. Разбиение на \(|x|\gt 1\) и \(|x|\le 1\).</strong> По \(|x|\gt 1\) интеграл сходится абсолютно; на \([-1,1]\setminus(-\varepsilon,\varepsilon)\) интеграл от нечётной \(\frac{1}{x}\) равен \(0\).</p></li>
        <li><p><strong>2. Вычитание \(\varphi(0)\).</strong> Так как \(\frac{\varphi(x)-\varphi(0)}{x}\to\varphi'(0)\) при \(x\to 0\), особенность устраняется:</p>
        \[\left\langle\mathcal P\frac{1}{x},\varphi\right\rangle = \int_{|x|\gt 1}\frac{\varphi(x)}{x}\,dx + \int_{-1}^1\frac{\varphi(x)-\varphi(0)}{x}\,dx.\]</li>
      </ol>
    </details>

    <h3>Однородность \(\mathcal P\frac{1}{x}\)</h3>
    <div class="note note-thm"><p>Распределение \(\mathcal P\frac{1}{x}\in\mathcal S'(\mathbb R)\) нечётно, гладко вне нуля и <strong>однородно степени \(-1\)</strong>.</p></div>
    <details class="proof"><summary>Доказательство однородности степени \(-1\) (фото 51)</summary>
      <ol class="proof-steps">
        <li><p><strong>1. Замена \(x'=x/t\) (\(x=tx',\ dx=t\,dx'\)) для \(t\gt 0\):</strong></p>
        \[\left\langle\mathcal P\frac{1}{x},\varphi_t\right\rangle = \lim_{\varepsilon\to 0+}\int_{|x|\gt\varepsilon}\frac{\varphi(x/t)}{x}\,dx = \lim_{\varepsilon\to 0+}\int_{|x'|\gt\varepsilon/t}\frac{\varphi(x')}{tx'}\,t\,dx' = \left\langle\mathcal P\frac{1}{x},\varphi\right\rangle.\]</li>
        <li><p><strong>2. Определение степени.</strong> \(\langle\mathcal P\frac1x,\varphi_t\rangle=t^0\langle\mathcal P\frac1x,\varphi\rangle \implies a+1=0 \implies a=-1\).</p></li>
      </ol>
    </details>

    <h3>Вычисление \(\widehat{\mathcal P\frac{1}{x}}\) по схеме конспекта (через билет 27)</h3>
    <div class="note note-thm">
      <div class="formal-line">\[\widehat{\mathcal P\frac{1}{x}}(\xi) = -i\sqrt{\frac{\pi}{2}}\operatorname{sign}\xi.\]</div>
    </div>
    <details class="proof"><summary>Доказательство по маршруту конспекта (фото 52, через билет 27)</summary>
      <ol class="proof-steps">
        <li><p><strong>1. Вид \(\widehat{\mathcal P\frac1x}\) из однородности (<a href="#bilet-27">билет 27</a>).</strong> \(\mathcal P\frac1x\) однородно степени \(-1\) в \(\mathbb R^1\), нечётно и гладко вне \(0\). Значит \(\widehat{\mathcal P\frac1x}\) однородно степени \(-1-(-1)=0\), нечётно и гладко вне \(0\) (NB фото 51) \(\implies\) постоянно на \(\xi\gt 0\) и \(\xi\lt 0\) с противоположными знаками (а \(\delta^{(k)}(\xi)\) не могут добавиться, т.к. их степени \(\le -1\ne 0\)):</p>
        \[\widehat{\mathcal P\frac{1}{x}}(\xi) = c\operatorname{sign}\xi.\]</li>
        <li><p><strong>2. Применяем \(F\) к тождеству \(x\cdot\mathcal P\frac{1}{x}=1\).</strong> Справа: \(\widehat 1(\xi)=\sqrt{2\pi}\,\delta(\xi)\).</p></li>
        <li><p><strong>3. Вычисляем левую часть.</strong> Из \(i\frac{d}{d\xi}e^{-ix\xi}=xe^{-ix\xi}\) следует \(\widehat{xf}=i\frac{d}{d\xi}\hat f\). Интегрируя по частям на \((-\infty,0)\) и \((0,+\infty)\), получаем \((\operatorname{sign}\xi)'=2\delta(\xi)\).</p></li>
        <li><p><strong>4. Находим \(c\).</strong> \(i\frac{d}{d\xi}(c\operatorname{sign}\xi)=\sqrt{2\pi}\,\delta(\xi) \implies 2ic\,\delta(\xi)=\sqrt{2\pi}\,\delta(\xi) \implies c=\frac{\sqrt{2\pi}}{2i}=-i\sqrt{\frac{\pi}{2}}\).</p></li>
      </ol>
    </details>

    <h3>Представление СИО через Фурье и символ оператора</h3>
    <div class="note note-thm">
      <p><strong>Теорема о представлении СИО и символе:</strong></p>
      <div class="formal-line">\[Su = F^{-1}\big[\Phi(\xi)\,Fu\big] \iff \widehat{Su}(\xi)=\Phi(\xi)\widehat u(\xi), \qquad \Phi(\xi) = -i\pi\operatorname{sign}\xi.\]</div>
      <p class="plain-explain"><strong>Словами:</strong> в частотном пространстве Фурье сложный сингулярный интеграл превращается в простое умножение на функцию \(\Phi(\xi)\) — <strong>символ</strong> оператора.</p>
    </div>
    <div class="note note-warn"><p><strong>Ошибка на фото 52 конспекта:</strong> в унитарной нормировке теорема о свёртке имеет множитель \(\sqrt{2\pi}\): \(F[f*u]=\sqrt{2\pi}\hat f\hat u\). На фото 52 его потеряли и написали \(\Phi(\xi)=-i\sqrt{\frac{\pi}{2}}\operatorname{sign}\xi\) вместо правильного \(\Phi(\xi)=-i\pi\operatorname{sign}\xi\).</p></div>
    <details class="proof"><summary>Вывод формулы \(\Phi(\xi)=-i\pi\operatorname{sign}\xi\) и проверка на \(e^{i\omega x}\)</summary>
      <ol class="proof-steps">
        <li><p><strong>1. Теорема о свёртке со \(\sqrt{2\pi}\).</strong> Заменой \(t=x-y\) в \(\frac{1}{\sqrt{2\pi}}\int e^{-ix\xi}\int f(x-y)u(y)\,dy\,dx\) получаем \(\widehat{f*u}(\xi)=\sqrt{2\pi}\,\widehat f(\xi)\widehat u(\xi)\).</p></li>
        <li><p><strong>2. Подстановка \(\widehat{\mathcal P\frac1x}\).</strong></p>
        \[\Phi(\xi)=\sqrt{2\pi}\cdot\left(-i\sqrt{\frac{\pi}{2}}\operatorname{sign}\xi\right) = -i\pi\operatorname{sign}\xi.\]</li>
        <li><p><strong>3. Независимая проверка на \(e^{i\omega x}\) (\(\omega\ne 0\)).</strong> Заменой \(s=x-y\) через интеграл Дирихле \(\int_{\mathbb R}\frac{\sin\omega s}{s}\,ds=\pi\operatorname{sign}\omega\):</p>
        \[S(e^{i\omega x}) = e^{i\omega x}\left(\mathrm{v.p.}\int_{\mathbb R}\frac{\cos\omega s}{s}\,ds - i\int_{\mathbb R}\frac{\sin\omega s}{s}\,ds\right) = -i\pi\operatorname{sign}\omega\cdot e^{i\omega x}.\]</li>
      </ol>
    </details>`,
  cards: [
    [String.raw`Как из билета 27 выводят \(\widehat{\mathcal P\frac1x}=-i\sqrt{\frac{\pi}{2}}\operatorname{sign}\xi\)?`, String.raw`\(\mathcal P\frac1x\) одн. ст. \(-1\), нечётна \(\implies \widehat{\mathcal P\frac1x}\) одн. ст. \(0\), нечётна \(\implies c\operatorname{sign}\xi\); из \(x\mathcal P\frac1x=1\) после Фурье \(2ic\delta=\sqrt{2\pi}\delta \implies c=-i\sqrt{\pi/2}\).`],
    [String.raw`Чему равен символ \(\Phi(\xi)\) оператора \(S\) и какая ошибка есть на фото 52?`, String.raw`\(\Phi(\xi)=\sqrt{2\pi}\widehat{\mathcal P\frac1x}=-i\pi\operatorname{sign}\xi\). На фото 52 забыт множитель \(\sqrt{2\pi}\) из теоремы о свёртке.`]
  ]
},
{
  id: 29,
  title: 'Ограниченность в L₂ сингулярного оператора с ограниченным символом',
  source: 'Конспект, фото 52–53 · bilety26-30.pdf, стр. 11–12 (в фото расписанных билетов отсутствует)',
  body: String.raw`
    <h3>Оператор с ограниченным символом</h3>
    <div class="note note-def">
      <div class="formal-line">\[Au := F^{-1}\big[\Phi(\xi)\,Fu(\xi)\big]; \qquad \Phi\text{ ограничен} \iff \exists M\gt 0:\ |\Phi(\xi)|\le M\ \text{п.в.}\quad \big(\|\Phi\|_\infty\lt\infty\big).\]</div>
    </div>

    <h3>Теорема об ограниченности в \(L_2(\mathbb R)\)</h3>
    <div class="note note-thm">
      <p><strong>Теорема (фото 53):</strong></p>
      <div class="formal-line">\[\big(|\Phi(\xi)|\le M\text{ п.в.}\big) \implies A\in B(L_2(\mathbb R)),\quad \forall u\in L_2(\mathbb R):\ \|Au\|\le M\|u\|;\qquad \|A\|=\|\Phi\|_\infty.\]</div>
      <p class="plain-explain"><strong>Словами:</strong> если символ \(\Phi(\xi)\) ограничен константой \(M\), то оператор \(A\) ограничен в \(L_2(\mathbb R)\) той же константой \(M\), а его точная норма равна \(\operatorname{ess\,sup}|\Phi(\xi)|\).</p>
    </div>
    <details class="proof"><summary>Доказательство по теореме Планшереля (фото 53 + точная норма)</summary>
      <ol class="proof-steps">
        <li><p><strong>1. Унитарность \(F^{-1}\) (Планшерель: \(\|Fv\|=\|F^{-1}v\|=\|v\|\)).</strong></p>
        \[\|Au\| = \big\|F^{-1}[\Phi Fu]\big\| = \|\Phi Fu\|.\]</li>
        <li><p><strong>2. Выносим \(M\) из-под интеграла.</strong></p>
        \[\|\Phi Fu\| = \left(\int_{-\infty}^{+\infty}|\Phi(\xi)|^2|Fu(\xi)|^2\,d\xi\right)^{1/2} \le M\left(\int_{-\infty}^{+\infty}|Fu(\xi)|^2\,d\xi\right)^{1/2} = M\|Fu\|.\]</li>
        <li><p><strong>3. Возвращаемся к \(\|u\|\) (снова Планшерель).</strong> \(\|Fu\|=\|u\| \implies \|Au\|\le M\|u\|\), значит \(\|A\|\le\|\Phi\|_\infty\).</p></li>
        <li><p><strong>4. Точная норма \(\|A\|=\|\Phi\|_\infty\) (оценка снизу).</strong> Для любого \(c\lt\|\Phi\|_\infty\) выберем \(E_0\subset\{|\Phi(\xi)|\gt c\}\) с \(0\lt |E_0|\lt\infty\) и положим \(\widehat u=\mathbf 1_{E_0}/\sqrt{|E_0|}\), \(u=F^{-1}\widehat u\). Тогда \(\|u\|=1\) и \(\|Au\|^2=\frac{1}{|E_0|}\int_{E_0}|\Phi|^2\,d\xi\ge c^2 \implies \|A\|\ge c \implies \|A\|=\|\Phi\|_\infty\).</p></li>
      </ol>
    </details>

    <h3>Применение к оператору \(S\) и формула \(S^2\)</h3>
    <div class="note note-summary">
      <div class="formal-line">\[\Phi_S(\xi)=-i\pi\operatorname{sign}\xi \implies |\Phi_S(\xi)|=\pi\text{ п.в.} \implies \|Su\|=\pi\|u\|,\quad \|S\|=\pi,\quad S^2=F^{-1}\Phi_S^2 F=-\pi^2 I.\]</div>
    </div>
    <div class="note note-warn"><p><strong>Три ошибки на фото 53 конспекта:</strong> там написано \(\|S\|=\frac{\pi}{2}\) и \(S^2=-\frac{\pi}{2}I\) из-за (1) неверного символа с фото 52 и (2) <strong>потерянного корня</strong> при выносе \(|\Phi|^2=\frac{\pi}{2}\) из-под корня. Верные ответы: \(\|S\|=\pi\) и \(S^2=-\pi^2 I\).</p></div>
    <div class="note note-example"><p><strong>Контрпример при неограниченном символе:</strong> у \(Du=u'\) символ \(i\xi\) не ограничен на \(\mathbb R\), и \(D\) не ограничен в \(L_2(\mathbb R)\).</p></div>`,
  cards: [
    [String.raw`Как по теореме Планшереля доказать \(\|Au\|\le M\|u\|\) при \(|\Phi(\xi)|\le M\)?`, String.raw`\(\|Au\|=\|F^{-1}[\Phi Fu]\|=\|\Phi Fu\|=\big(\int |\Phi|^2|Fu|^2\,d\xi\big)^{1/2}\le M\|Fu\|=M\|u\|\).`],
    [String.raw`Чему равны \(\|S\|\) и \(S^2\) в \(L_2(\mathbb R)\)?`, String.raw`\(\|S\|=\pi\) (так как \(|-i\pi\operatorname{sign}\xi|=\pi\) п.в.) и \(S^2=-\pi^2 I\) (на фото 53 ошибочно \(\pi/2\) и \(-\frac{\pi}{2}I\)).`]
  ]
},
{
  id: 30,
  title: 'Преобразование Гильберта, его символ и одномерные сингулярные уравнения',
  source: 'Конспект, фото 53–54 · bilety26-30.pdf, стр. 12–15 (в фото расписанных билетов отсутствует)',
  body: String.raw`
    <h3>Преобразование Гильберта и его символ</h3>
    <div class="note note-def">
      <p><strong>Преобразование Гильберта \(H\) и его символ:</strong></p>
      <div class="formal-line">\[(Hu)(x):=\frac{i}{\pi}(Su)(x)=\frac{i}{\pi}\,\mathrm{v.p.}\int_{-\infty}^{+\infty}\frac{u(y)}{x-y}\,dy; \qquad \Phi_H(\xi)=\frac{i}{\pi}(-i\pi\operatorname{sign}\xi)=\operatorname{sign}\xi.\]
      \[Hu = F^{-1}\big[\operatorname{sign}\xi\cdot Fu\big].\]</div>
      <p class="plain-explain"><strong>Словами:</strong> в частотах оператор \(H\) просто оставляет положительные частоты как есть (\(+1\)) и меняет знак у отрицательных (\(-1\)).</p>
    </div>
    <div data-diagram="30"></div>
    <div class="note note-warn"><p><strong>Уточнение к фото 53 конспекта:</strong> там написано \(H=i\sqrt{\frac{2}{\pi}}\,S\) — это скомпенсировало ошибку фото 52, поэтому символ \(\Phi_H(\xi)=\operatorname{sign}\xi\) и \(H^2=I\) в конспекте вышли верными! В вещественной нормировке \(H_0=\frac{1}{\pi}S\) символ равен \(-i\operatorname{sign}\xi\) и \(H_0^2=-I\).</p></div>

    <h3>Основные свойства \(H\)</h3>
    <div class="note note-thm">
      <div class="formal-line">\[H^2=I \iff H^{-1}=H;\qquad \forall u\in L_2(\mathbb R):\ \|Hu\|=\|u\|\ (\|H\|=1);\qquad H^*=H.\]</div>
    </div>
    <details class="proof"><summary>Вывод свойств \(H\) из символа \(\Phi_H(\xi)=\operatorname{sign}\xi\)</summary>
      <ol class="proof-steps">
        <li><p><strong>1. Инволюция \(H^2=I\).</strong> Так как \((\operatorname{sign}\xi)^2=1\) при \(\xi\ne 0\): \(H^2 u=F^{-1}[(\operatorname{sign}\xi)^2 Fu]=F^{-1}Fu=u\).</p></li>
        <li><p><strong>2. Изометрия \(\|Hu\|=\|u\|\).</strong> По <a href="#bilet-29">билету 29</a> и \(|\operatorname{sign}\xi|=1\) п.в.: \(\|Hu\|=\|\operatorname{sign}\xi\cdot Fu\|=\|Fu\|=\|u\|\).</p></li>
        <li><p><strong>3. Самосопряжённость \(H^*=H\).</strong> Так как \(\operatorname{sign}\xi\in\mathbb R\), по равенству Парсеваля \((Hu,v)=(\operatorname{sign}\xi\,\widehat u,\widehat v)=(\widehat u,\operatorname{sign}\xi\,\widehat v)=(u,Hv)\).</p></li>
      </ol>
    </details>

    <h3>Одномерные сингулярные уравнения с постоянными коэффициентами (фото 53–54)</h3>
    <details class="proof"><summary>Примеры 1 и 2 (фото 53): \(au+bHu=f\) и \(u-\lambda Hu=f\)</summary>
      <ol class="proof-steps">
        <li><p><strong>1. Пример 1: \(au+bHu=f\) (\(a,b=\text{const}\)).</strong> Подействуем оператором \(H\) и используем \(H^2=I\):</p>
        \[\begin{cases} au+bHu=f,\\ aHu+bu=Hf \end{cases} \implies (a^2-b^2)u = af-bHf \implies u=\frac{af-bHf}{a^2-b^2}\quad (a^2\ne b^2).\]
        <p>(При \(a=\pm b\) уравнение в Фурье \((a+b\operatorname{sign}\xi)\widehat u=\widehat f\) разрешимо \(\iff \widehat f(\xi)=0\) на той полуоси, где \(a\pm b=0\).)</p></li>
        <li><p><strong>2. Пример 2: \(u-\lambda Hu=f\).</strong> При \(a=1,\ b=-\lambda\): для \(\lambda\ne\pm 1\) решение единственно и равно \(u=\frac{f+\lambda Hf}{1-\lambda^2}\).</p></li>
      </ol>
    </details>
    <details class="proof"><summary>Пример 3 (фото 53–54): \(u-\lambda Su=e^{ix}\) и вычисление \(S(e^{ix})\) через вычет</summary>
      <ol class="proof-steps">
        <li><p><strong>1. Исключаем \(Su\) (используя верное \(S^2=-\pi^2 I\)).</strong> Действуем на \(u-\lambda Su=e^{ix}\) оператором \(S\):</p>
        \[Su+\pi^2\lambda u = S(e^{ix}) \implies (1+\pi^2\lambda^2)u = e^{ix}+\lambda S(e^{ix})\qquad \left(\lambda\ne\pm\frac{i}{\pi}\right).\]</li>
        <li><p><strong>2. Вычисляем \(S(e^{ix})=\mathrm{v.p.}\int_{\mathbb R}\frac{e^{iy}}{x-y}\,dy\) контуром в верхней полуплоскости.</strong> Замыкаем вещественную ось сверху большой дугой \(C_R\) (стремится к \(0\) по лемме Жордана) и обходим полюс \(y=x\) сверху малой полуокружностью \(\gamma_\varepsilon\) <strong>по часовой стрелке</strong> (даёт \(-\pi i\operatorname{res}_{y=x}\)). Полюсов внутри нет:</p>
        \[S(e^{ix}) - \pi i\,\operatorname{res}_{y=x}\frac{e^{iy}}{x-y} = 0,\qquad \operatorname{res}_{y=x}\frac{e^{iy}}{x-y}=-e^{ix} \implies S(e^{ix}) = +\pi i(-e^{ix}) = -i\pi e^{ix}.\]</li>
        <li><p><strong>3. Подставляем \(S(e^{ix})=-i\pi e^{ix}\) и сокращаем.</strong></p>
        \[u(x)=\frac{1-i\pi\lambda}{1+\pi^2\lambda^2}e^{ix} = \frac{1-i\pi\lambda}{(1-i\pi\lambda)(1+i\pi\lambda)}e^{ix} = \frac{e^{ix}}{1+i\pi\lambda}\qquad \left(\lambda\ne\pm\frac{i}{\pi}\right).\]</li>
      </ol>
    </details>
    <div class="note note-warn"><p><strong>Две ошибки на фото 54 конспекта:</strong> при переносе полувычета \(-\pi i\operatorname{res}\) потерян знак (вышло \(+\pi i e^{ix}\) вместо \(-i\pi e^{ix}\)), и подставлено неверное \(S^2=-\frac{\pi}{2}I\), что дало ошибочный ответ \(\frac{1+\lambda\pi i}{1+\pi\lambda^2/2}e^{ix}\).</p></div>`,
  cards: [
    [String.raw`Запишите определение \(H\), его символ и три главных свойства.`, String.raw`\(H=\frac{i}{\pi}S\), \(\Phi_H(\xi)=\operatorname{sign}\xi\); \(H^2=I\) (\(H^{-1}=H\)), \(\|Hu\|=\|u\|\), \(H^*=H\).`],
    [String.raw`Как решить \(au+bHu=f\) и \(u-\lambda Su=e^{ix}\)?`, String.raw`Для \(au+bHu=f\) применить \(H\) (\(H^2=I\)): \(u=\frac{af-bHf}{a^2-b^2}\) (\(a^2\ne b^2\)). Для \(u-\lambda Su=e^{ix}\): \(S(e^{ix})=-i\pi e^{ix}\), \(S^2=-\pi^2 I\), откуда \(u=\frac{e^{ix}}{1+i\pi\lambda}\) (\(\lambda\ne\pm i/\pi\)).`]
  ]
}
);
