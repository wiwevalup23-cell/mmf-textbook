window.AUDIT_HTML = String.raw`
<p class="audit-lead">Здесь собраны результаты полной сверки всех <strong>54 фото конспекта</strong> (<code>конспект/1.jpg–54.jpg</code>), <strong>22 фото расписанных билетов</strong> (<code>фото расписанных билетов/</code>) и методички <code>bilety26-30.pdf</code>. Главная цель — чтобы на пересдаче не потерялось ни одно доказательство, которое было опущено в рукописных билетах или искажено в записях лекций.</p>

<h2>1. Критические пробелы в расписанных билетах</h2>
<div class="audit-grid">
  <article class="audit-card is-critical">
    <div class="audit-card-head"><h3><a href="#bilet-17">Билет 17 · Ряд Неймана</a></h3><span class="status-pill status-critical">нет док-ва</span></div>
    <p>В рукописном билете (<code>140930.jpg</code>) прямо написано: <em>«доказательство теоремы сложное и громоздкое, не привожу его»</em>. В конспекте (<code>16–17.jpg</code>) есть полный вывод через частичные суммы \(S_N\), фундаментальность в \(B(E)\) и телескопическое произведение \((I-A)S_N=I-A^{N+1}\).</p>
  </article>
  <article class="audit-card is-critical">
    <div class="audit-card-head"><h3><a href="#bilet-18">Билет 18 · Оператор Вольтерра</a></h3><span class="status-pill status-critical">нет док-ва и \(C[a,b]\)</span></div>
    <p>В билете (<code>140939.jpg</code>) опущены все оценки (<em>«далее много длинных этапов»</em>) и <strong>полностью пропущен случай \(C[a,b]\)</strong>. На сайте восстановлены разминка \(j=1,2,3\), индукция для \(|V_j|\), расчёт в \(L_2(a,b)\) и полное доказательство для \(C[a,b]\).</p>
  </article>
  <article class="audit-card is-critical">
    <div class="audit-card-head"><h3><a href="#bilet-22">Билет 22 · Сопряжённый оператор</a></h3><span class="status-pill status-critical">нет Фубини</span></div>
    <p>В пункте <code>22.2</code> (<code>141025.jpg</code>) вместо вывода формулы \(K^*(x,y)=\overline{K(y,x)}\) стоит лишь <em>«после преобр-й получаем»</em>. На сайте восстановлено полное пошаговое доказательство с перестановкой интегралов по Фубини (<code>43.jpg</code>) и замечание про \(C[a,b]\) (<code>45.jpg</code>).</p>
  </article>
  <article class="audit-card is-critical">
    <div class="audit-card-head"><h3><a href="#bilet-20">Билет 20 · Метод Лапласа и Абель</a></h3><span class="status-pill status-partial">сжаты шаги</span></div>
    <p>Опущены ключевой вынос \(\frac{d}{dx}\) в интеграле Бромвича (<code>26.jpg</code>), явное дифференцирование по Лейбницу (<code>27.jpg</code>), определение \(\Gamma(p)\) и два примера метода Лапласа с <code>25.jpg</code> и <code>27–28.jpg</code> (включая вычеты).</p>
  </article>
  <article class="audit-card is-critical">
    <div class="audit-card-head"><h3><a href="#bilet-11">Билет 11 · Ограниченные операторы</a></h3><span class="status-pill status-partial">нет примеров</span></div>
    <p>В билете 11 (<code>140812.jpg</code>) отсутствуют все три неинтегральных примера из конспекта (<code>13–14.jpg</code>): \(Ax=\alpha x\), матрица в \(\mathbb R^n\) (с КБШ и замечанием про \(\infty\)-мерные пространства) и оператор ранга 1 \(Au=(u,\psi)\varphi\) с точным вычислением \(\|A\|=\|\psi\|\|\varphi\|\).</p>
  </article>
  <article class="audit-card is-warn">
    <div class="audit-card-head"><h3><a href="#bilet-21">Билет 21 · Характер. и собств. числа</a></h3><span class="status-pill status-partial">нет оценок</span></div>
    <p>В билете 21 (<code>141012.jpg</code>) нарисованы круги \(|\lambda| \lt 1/\|A\|\) и \(|\mu| \le \|A\|\), но сами оценки не доказаны. На сайте добавлено их пошаговое доказательство и уточнено определение кратности.</p>
  </article>
  <article class="audit-card is-warn">
    <div class="audit-card-head"><h3><a href="#bilet-15">Билет 15</a> и <a href="#bilet-19">Билет 19</a></h3><span class="status-pill status-partial">пропуски</span></div>
    <p>В билете 15 пропущено упражнение из <code>14.jpg</code> (доказать \(Au\in C[a,b]\)). В билете 19 пропущены прямой предельный переход из <code>17.jpg</code> (через непрерывность \(A\)) и пример \(u=f+\lambda\int_0^x e^{x-t}u\,dt\) (<code>17–18.jpg</code>).</p>
  </article>
  <article class="audit-card is-warn">
    <div class="audit-card-head"><h3><a href="#bilet-1">Билет 1</a>, <a href="#bilet-9">Билет 9</a>, <a href="#bilet-24">Билет 24</a></h3><span class="status-pill status-partial">мелкие пробелы</span></div>
    <p>В билете 1 нет доказательств линейности ядра \(Au=0\) и \(U_{\text{о.н.}}=U_{\text{ч.н.}}+U_{\text{о.о.}}\) (<code>2.jpg</code>). В билете 9 не доказано, почему никакой \(g\in C[-1,1]\) не может быть пределом по \(\|\cdot\|_1\). В билете 24 опущен пример \(\cos\alpha(x-y)\) (<code>28.jpg</code>) и обращение в \(L_2\).</p>
  </article>
  <article class="audit-card is-critical">
    <div class="audit-card-head"><h3><a href="#bilet-25">Билеты 25–30</a></h3><span class="status-pill status-missing">нет в фото</span></div>
    <p>Рукописные фото билетов обрываются на билете 24 (<code>141045.jpg</code>). Билеты 25–30 расписаны заново с нуля строго по конспекту (<code>29–54.jpg</code>) и <code>bilety26-30.pdf</code>.</p>
  </article>
</div>

<h2>2. Ошибки в самих рукописных билетах</h2>
<div class="audit-table-wrap">
  <table class="audit-table">
    <thead>
      <tr><th>Билет</th><th>Что написано в рукописном билете</th><th>Как правильно (и что на сайте)</th></tr>
    </thead>
    <tbody>
      <tr>
        <td><a href="#bilet-2">Билет 2.3</a><br><code>140632.jpg</code></td>
        <td>«СП, порождающее эту норму, не \(\exists\)-ет <em>(т.к. банахово пр-во)</em>»</td>
        <td>Логическая ошибка: всякое гильбертово пространство тоже банахово. Отсутствие скалярного произведения доказывается нарушением тождества параллелограмма.</td>
      </tr>
      <tr>
        <td><a href="#bilet-4">Билет 4.1</a><br><code>140658.jpg</code></td>
        <td>В разложении \((cy,cy)\) написано \(c^2\|y\|^2 = \frac{(x,y)^2}{\|y\|^4}\|y\|^2\)</td>
        <td>Пропущен модуль комплексного числа: \((cy,cy)=c\overline c(y,y)=|c|^2\|y\|^2=\frac{|(x,y)|^2}{\|y\|^2}\). В конспекте (<code>10.jpg</code>) сделано верно через \((f,g)\overline{(f,g)}\).</td>
      </tr>
      <tr>
        <td><a href="#bilet-17">Билет 17.3</a><br><code>140930.jpg</code></td>
        <td>Надпись \(\|A\|=\lambda\|K\|\) и \(\lambda \lt 1/C\) без знака модуля</td>
        <td>Правильно писать \(|\lambda|\|K\|\lt 1\) и \(|\lambda|\lt 1/C\), так как \(\lambda\in\mathbb C\).</td>
      </tr>
      <tr>
        <td><a href="#bilet-19">Билет 19</a><br><code>140950.jpg</code></td>
        <td>В трёх местах написан член \((\lambda A)^j\) вместо \((-\lambda A)^j\)</td>
        <td>Для уравнения \(u+\lambda Au=f\) итерации содержат знакочередование \((-\lambda A)^j f\).</td>
      </tr>
      <tr>
        <td><a href="#bilet-20">Билет 20</a><br><code>141003.jpg</code></td>
        <td>Дважды подряд номер <code>20.4</code> и опечатка индексов \(s,y\) в <code>18.2</code></td>
        <td>На сайте разделы упорядочены как <code>20.1–20.4</code>, а формула итерированного ядра выверена.</td>
      </tr>
    </tbody>
  </table>
</div>

<h2>3. Опечатки и математические ошибки в конспекте лекций</h2>
<div class="audit-table-wrap">
  <table class="audit-table">
    <thead>
      <tr><th>Фото</th><th>Билет</th><th>Что написано в конспекте</th><th>Что исправлено и проверено</th></tr>
    </thead>
    <tbody>
      <tr>
        <td><code>14.jpg</code></td>
        <td><a href="#bilet-15">Билет 15</a></td>
        <td>\(\langle K(x,\cdot), u\rangle^2\) без модулей внутри</td>
        <td>Перед применением КБШ надо брать модули: \(\langle |K(x,\cdot)|, |u|\rangle^2 \le \|K(x,\cdot)\|^2\|u\|^2\).</td>
      </tr>
      <tr>
        <td><code>23.jpg</code></td>
        <td><a href="#bilet-18">Билет 18</a></td>
        <td>\(\frac{j^2}{(2j-1)2j}\le\frac{1}{4}\cdot\frac{1}{2}=\frac{1}{8}\), отсюда \(\|V^j\|\le \frac{1}{4}\frac{C^j(b-a)^j}{j!}\) и при \(j=0\) оценка \(\le\frac14\)</td>
        <td>Три арифметические ошибки: \(\frac{1}{1-1/(2j)}\le 2\), поэтому \(\frac{j^2}{(2j-1)2j}\le \frac{1}{2}\) (а лучше просто \((2j-1)2j\ge j^2\)), \(\sqrt{1/8}\ne 1/4\), а при \(j=0\) имеем \(\|I\|=1\). Правильно: \(\|V^j\|\le\frac{C^j(b-a)^j}{j!}\) и сумма \(\le e^{|\lambda|C(b-a)}\).</td>
      </tr>
      <tr>
        <td><code>47.jpg</code></td>
        <td><a href="#bilet-26">Билет 26</a></td>
        <td>\(\int_a^b dx\int_{-\infty}^{+\infty}\frac{dz}{|z|^{2\alpha}}\) (расширение пределов до \(\pm\infty\))</td>
        <td>При \(2\alpha \lt 1\) интеграл на \(\pm\infty\) расходится! Нельзя отбрасывать условие \(|z|=|y-x|\le b-a\): надо интегрировать по \([-(b-a), b-a]\).</td>
      </tr>
      <tr>
        <td><code>50–51.jpg</code></td>
        <td><a href="#bilet-27">Билет 27</a></td>
        <td>В формулировке (<code>50.jpg</code>) «степени \(n-a\)»; на <code>51.jpg</code> в NB пропущено слово «однородная»</td>
        <td>Внизу <code>50.jpg</code> доказательство даёт верный ответ \(-n-a\). Свойство гладкости вне нуля (<code>51.jpg</code>) без однородности неверно (контрпример \(e^{ix}\)).</td>
      </tr>
      <tr>
        <td><code>52.jpg</code></td>
        <td><a href="#bilet-28">Билет 28</a></td>
        <td>\(\widehat{Su}=\widehat{\mathcal P\frac1x}\hat u=-i\sqrt{\frac{\pi}{2}}\operatorname{sign}\xi\,\hat u\) (потерян \(\sqrt{2\pi}\)) и описки \(\delta(x)\), \(u(x)/(y-x)\,dx\)</td>
        <td>В унитарной нормировке Фурье \(F[f*u]=\sqrt{2\pi}\hat f\hat u\), поэтому правильный символ оператора \(S\): \(\Phi(\xi)=-i\pi\operatorname{sign}\xi\) (проверено и через \(S(e^{i\omega x})\)).</td>
      </tr>
      <tr>
        <td><code>53.jpg</code></td>
        <td><a href="#bilet-29">Билет 29</a></td>
        <td>\(\|Su\|=\frac{\pi}{2}\|u\|\), \(\|S\|=\frac{\pi}{2}\), \(S^2=-\frac{\pi}{2}I\)</td>
        <td>Унаследован неверный символ \(\sqrt{\pi/2}\) И потерян корень при вынесении \(|\Phi|^2\) из-под интеграла. Правильно: \(\|S\|=\pi\), \(S^2=-\pi^2 I\).</td>
      </tr>
      <tr>
        <td><code>53–54.jpg</code></td>
        <td><a href="#bilet-30">Билет 30</a></td>
        <td>\(H=i\sqrt{\frac{2}{\pi}}S\); для \(S(e^{ix})\) ошибка знака полувычета (\(+\pi i e^{ix}\)) и неверное \(S^2\)</td>
        <td>Правильно \(H=\frac{i}{\pi}S\) (символ \(\operatorname{sign}\xi\) и \(H^2=I\) в конспекте случайно сошлись из-за компенсации ошибок). Для \(S(e^{ix})=-i\pi e^{ix}\), и решение \(u-\lambda Su=e^{ix}\) равно \(\frac{e^{ix}}{1+i\pi\lambda}\) при \(\lambda\ne\pm\frac{i}{\pi}\).</td>
      </tr>
    </tbody>
  </table>
</div>

<h2>4. Сводная карта всех 30 билетов</h2>
<div class="audit-table-wrap">
  <table class="audit-table">
    <thead>
      <tr><th>№</th><th>Тема билета</th><th>Фото билета</th><th>Аудит и доработки на сайте</th></tr>
    </thead>
    <tbody>
      <tr><td><a href="#bilet-1">01</a></td><td>Интегральные уравнения и оператор Г–Ш</td><td><span class="status-pill status-partial">частично</span></td><td>Добавлены доказательства для \(Au=0\) и \(U_{\text{о.н.}}\) (<code>2.jpg</code>), 3-й род, пример Фурье (<code>3.jpg</code>), задача Коши (<code>4.jpg</code>).</td></tr>
      <tr><td><a href="#bilet-2">02</a></td><td>Пространства \(L_2(a,b)\) и \(C[a,b]\)</td><td><span class="status-pill status-warn">ошибка в 2.3</span></td><td>Добавлены шаги \(\operatorname{Re} z\le|z|\) (<code>6.jpg</code>) и все шаги леммы; исправлена логика в 2.3 через тождество параллелограмма.</td></tr>
      <tr><td><a href="#bilet-3">03</a></td><td>Норма и её свойства</td><td><span class="status-pill status-ok">полный</span></td><td>Восстановлен порядок проверки \(L_2\) (2→3→1) и контрпример с точкой \((a+b)/2\) вместо лишнего \(\{|f|\ge 1/m\}\).</td></tr>
      <tr><td><a href="#bilet-4">04</a></td><td>Неравенство Коши–Буняковского</td><td><span class="status-pill status-warn">ошибка \(|c|^2\)</span></td><td>Пошагово выписаны все слагаемые, исправлено \(c^2\to|c|^2\), добавлена проверка \((g,f)=\overline{(f,g)}\) (<code>10.jpg</code>).</td></tr>
      <tr><td><a href="#bilet-5">05</a></td><td>Неравенство треугольника (от СП)</td><td><span class="status-pill status-ok">полный</span></td><td>Сохранена точная 3-шаговая структура, добавлена таблица примеров и вывод сопряжённой линейности.</td></tr>
      <tr><td><a href="#bilet-6">06</a></td><td>Сходимость по норме</td><td><span class="status-pill status-ok">полный</span></td><td>Строгое \(n\gt N(\varepsilon)\), явный вид сходимости в \(C[a,b]\) и \(L_2(a,b)\), единственность предела.</td></tr>
      <tr><td><a href="#bilet-7">07</a></td><td>Фундаментальная последовательность</td><td><span class="status-pill status-ok">полный</span></td><td>Строгое \(n,m\gt N(\varepsilon)\) как на <code>11.jpg</code>; пояснение, почему недостаточно \(\|x_{n+1}-x_n\|\to 0\).</td></tr>
      <tr><td><a href="#bilet-8">08</a></td><td>Сходящаяся п-ть фундаментальна</td><td><span class="status-pill status-ok">полный</span></td><td>Восполняет пропуск лекции 2 (<code>12.jpg</code>); добавлено явное \(\|x-x_m\|=\|x_m-x\|\) по шагам.</td></tr>
      <tr><td><a href="#bilet-9">09</a></td><td>Фундаментальная п-ть без предела</td><td><span class="status-pill status-partial">нет 2-й части</span></td><td>Восстановлен метод конспекта через площадь \(\triangle ABC\) + новая схема; добавлено строгое доказательство отсутствия предела в \(C[-1,1]\).</td></tr>
      <tr><td><a href="#bilet-10">10</a></td><td>Полное пространство и примеры</td><td><span class="status-pill status-ok">полный</span></td><td>Убраны тяжёлые отступления; оставлено 3-шаговое доказательство для \(C[a,b]\), добавлены \(\mathbb Q\) и \(B(E)\) на схему.</td></tr>
      <tr><td><a href="#bilet-11">11</a></td><td>Ограниченный оператор и норма</td><td><span class="status-pill status-partial">нет примеров</span></td><td>Восстановлены все 3 примера с <code>13–14.jpg</code> (скаляр, матрица в \(\mathbb R^n\), ранг 1 в \(L_2\)) и выделена оценка \(\|Ax\|\le\|A\|\|x\|\).</td></tr>
      <tr><td><a href="#bilet-12">12</a></td><td>Непрерывный оператор</td><td><span class="status-pill status-ok">полный</span></td><td>Убрано чужеродное \(\varepsilon\)-\(\delta\) доказательство; оставлены перестановка с пределом и сведение к нулю.</td></tr>
      <tr><td><a href="#bilet-13">13</a></td><td>Непрерывность \(\iff\) ограниченность</td><td><span class="status-pill status-ok">полный</span></td><td>Пошагово восстановлена лесенка \(C=1,\dots,n\) и нормировка \(y_n=\frac{x_n}{n\|x_n\|}\) с <code>15–16.jpg</code>.</td></tr>
      <tr><td><a href="#bilet-14">14</a></td><td>Пространство \(B(E)\) и полнота</td><td><span class="status-pill status-ok">полный</span></td><td>Сохранена точная структура 14.1–14.3, добавлены все шаги проверки 3 аксиом нормы и поточечных аксиом.</td></tr>
      <tr><td><a href="#bilet-15">15</a></td><td>Интегральные операторы в \(C\) и \(L_2\)</td><td><span class="status-pill status-partial">нет упр.</span></td><td>Восстановлено доказательство упражнения с <code>14.jpg</code> (\(Au\in C[a,b]\) по Кантору) и форма \(\langle|K|,|u|\rangle^2\) в \(L_2\).</td></tr>
      <tr><td><a href="#bilet-16">16</a></td><td>Обратный оператор и резольвента</td><td><span class="status-pill status-ok">полный</span></td><td>Восстановлен шаг 16.3 (\(A=-\lambda K\)) и оговорка <code>35.jpg</code> «вне полюсов резольвенты».</td></tr>
      <tr><td><a href="#bilet-17">17</a></td><td>Теорема о ряде Неймана</td><td><span class="status-pill status-critical">нет док-ва</span></td><td>Восстановлено полное 5-шаговое доказательство из <code>16–17.jpg</code>, добавлена схема кругов с <code>24.jpg</code> и поправлены модули.</td></tr>
      <tr><td><a href="#bilet-18">18</a></td><td>Ряд Неймана для Вольтерра</td><td><span class="status-pill status-critical">нет док-ва и \(C\)</span></td><td>Восстановлены шаги \(j=1,2,3\), индукция, расчёт в \(L_2\), доказательство в \(C[a,b]\); исправлены 3 ошибки <code>23.jpg</code>.</td></tr>
      <tr><td><a href="#bilet-19">19</a></td><td>Метод последовательных приближений</td><td><span class="status-pill status-partial">нет примера</span></td><td>Добавлен прямой предельный переход (<code>17.jpg</code>), пример \(e^{x-t}\) с переменой интегрирования, поправлен знак минус.</td></tr>
      <tr><td><a href="#bilet-20">20</a></td><td>Метод Лапласа и уравнение Абеля</td><td><span class="status-pill status-partial">сжат Абель</span></td><td>Добавлена схема Бромвича, примеры <code>25.jpg</code> и <code>27–28.jpg</code>, полный вынос \(\frac{d}{dx}\) и Лейбниц в Абеле.</td></tr>
      <tr><td><a href="#bilet-21">21</a></td><td>Характеристические и собств. числа</td><td><span class="status-pill status-partial">нет оценок</span></td><td>Восстановлен порядок 21.1–21.2, доказаны оценки \(|\mu|\le\|A\|, |\lambda|\ge 1/\|A\|\), добавлена двойная схема плоскостей.</td></tr>
      <tr><td><a href="#bilet-22">22</a></td><td>Сопряжённый оператор и союзное ур-е</td><td><span class="status-pill status-critical">нет Фубини</span></td><td>Восстановлено полное доказательство \(K^*(x,y)=\overline{K(y,x)}\) по Фубини (<code>43.jpg</code>) и замечание про \(C[a,b]\) (<code>45.jpg</code>).</td></tr>
      <tr><td><a href="#bilet-23">23</a></td><td>Теорема и альтернатива Фредгольма</td><td><span class="status-pill status-ok">формулировка</span></td><td>Восстановлено замечание про \(C[a,b]\) (<code>45.jpg</code>) и идея доказательства из конспекта через двойной ряд Фурье (<code>40–42.jpg</code>).</td></tr>
      <tr><td><a href="#bilet-24">24</a></td><td>Образ, конечномерный и вырожденный оп-ры</td><td><span class="status-pill status-partial">сжат обратный</span></td><td>Восстановлен пример \(\cos\alpha(x-y)\) (<code>28.jpg</code>), обратный критерий в \(L_2\) (Рисс) и строгое опровержение в \(C[0,1]\).</td></tr>
      <tr><td><a href="#bilet-25">25</a></td><td>Сведение к СЛАУ и равносильность</td><td><span class="status-pill status-missing">нет в фото</span></td><td>Полное 5-шаговое доказательство биекции \(g\circ h=\mathrm{id}, h\circ g=\mathrm{id}\) (<code>35–36.jpg</code>), роль линейной независимости \(\varphi_j\), 2 примера.</td></tr>
      <tr><td><a href="#bilet-26">26</a></td><td>Ядра со слабой особенностью</td><td><span class="status-pill status-missing">нет в фото</span></td><td>Оценка в \(L_2\) при \(\alpha\lt 1/2\), предупреждение о ловушке <code>47.jpg</code> (\(\pm\infty\)), NB о компактности (<code>48.jpg</code>), тест Шура.</td></tr>
      <tr><td><a href="#bilet-27">27</a></td><td>Однородные распределения и Фурье</td><td><span class="status-pill status-missing">нет в фото</span></td><td>Пошаговые доказательства для \(\partial^\alpha f\), \(x^\alpha f\) и \(F[f]\) (<code>49–50.jpg</code>), правка опечаток «\(n-a\)» и <code>51.jpg</code>.</td></tr>
      <tr><td><a href="#bilet-28">28</a></td><td>СИО через Фурье и символ</td><td><span class="status-pill status-missing">нет в фото</span></td><td>Восстановлен маршрут конспекта <code>51–52.jpg</code> (через однородность из 27), проверка через \(e^{i\omega x}\), правка \(\sqrt{2\pi}\).</td></tr>
      <tr><td><a href="#bilet-29">29</a></td><td>Ограниченность СИО в \(L_2\)</td><td><span class="status-pill status-missing">нет в фото</span></td><td>Полная цепочка Планшереля, точная норма \(\|\Phi\|_\infty\), формула \(S^2=-\pi^2 I\), разбор 3 ошибок <code>53.jpg</code>.</td></tr>
      <tr><td><a href="#bilet-30">30</a></td><td>Преобразование Гильберта и символ</td><td><span class="status-pill status-missing">нет в фото</span></td><td>Символ \(\operatorname{sign}\xi\), свойства, все 3 примера уравнений с <code>53–54.jpg</code> (включая \(u-\lambda Su=e^{ix}\) и вычеты).</td></tr>
    </tbody>
  </table>
</div>
`;
