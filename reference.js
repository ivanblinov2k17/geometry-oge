(function () {
  "use strict";

  const SECTIONS = [
    {
      id: "triangles",
      icon: "△",
      title: "Треугольники",
      kicker: "Общие свойства и метрика",
      items: [
        { name: "Сумма углов", formula: "α + β + γ = 180°", note: "Углы при вершинах A, B, C.", tasks: [15, 23] },
        { name: "Внешний угол", formula: "∠внеш = α + β", note: "Равен сумме двух внутренних, не смежных с ним.", tasks: [15] },
        { name: "Площадь через сторону и высоту", formula: "S = ½ · a · h", note: "h — высота, проведённая к стороне a.", tasks: [15, 23] },
        { name: "Площадь через две стороны и угол", formula: "S = ½ · a · b · sin γ", note: "γ — угол между сторонами a и b.", tasks: [15, 23] },
        { name: "Площадь через полупериметр", formula: "S = p · r", note: "p — полупериметр, r — радиус вписанной окружности.", tasks: [16, 23] },
        { name: "Формула Герона", formula: "S = √(p(p − a)(p − b)(p − c))", note: "Когда известны только три стороны.", tasks: [23, 25] },
        { name: "Средняя линия", formula: "m = ½ a", note: "Параллельна стороне и равна её половине; отсекает ¼ площади.", tasks: [15, 18] },
        { name: "Медиана", formula: "m_a = ½√(2b² + 2c² − a²)", note: "Делит треугольник на два равных по площади.", tasks: [23, 25] },
        { name: "Биссектриса делит сторону", formula: "BL / LC = AB / AC", note: "Пропорционально прилежащим сторонам.", tasks: [15, 25] },
        { name: "Теорема синусов", formula: "a / sin α = 2R", note: "R — радиус описанной окружности.", tasks: [16, 23] },
        { name: "Теорема косинусов", formula: "a² = b² + c² − 2bc · cos α", note: "Обобщение теоремы Пифагора.", tasks: [25] },
        { name: "Неравенство треугольника", formula: "a < b + c", note: "Иначе треугольника не существует.", tasks: [19] },
      ],
    },
    {
      id: "right",
      icon: "◺",
      title: "Прямоугольный треугольник",
      kicker: "Пифагор, синусы, высота",
      items: [
        { name: "Теорема Пифагора", formula: "c² = a² + b²", note: "c — гипотенуза, a и b — катеты.", tasks: [15, 18] },
        { name: "Определения sin, cos, tg", formula: "sin α = a/c, cos α = b/c, tg α = a/b", note: "a — противолежащий катет, b — прилежащий.", tasks: [15] },
        { name: "Основное тождество", formula: "sin²α + cos²α = 1, tg α = sin α / cos α", note: "Помогает перейти от синуса к косинусу.", tasks: [15] },
        { name: "Высота к гипотенузе", formula: "h = a · b / c", note: "Через площадь: ½ab = ½c·h.", tasks: [15, 23] },
        { name: "Проекции катетов", formula: "a² = c · a_c, h² = a_c · b_c", note: "a_c и b_c — проекции катетов на гипотенузу.", tasks: [23] },
        { name: "Медиана к гипотенузе", formula: "m = c / 2", note: "Центр описанной окружности — середина гипотенузы.", tasks: [15, 23] },
        { name: "Радиусы", formula: "r = (a + b − c) / 2, R = c / 2", note: "Вписанная и описанная окружности.", tasks: [16] },
        { name: "Площадь", formula: "S = ½ · a · b", note: "Половина произведения катетов.", tasks: [15] },
        { name: "Острые углы", formula: "α + β = 90°", note: "Сумма острых углов прямоугольного треугольника.", tasks: [15] },
        { name: "Катет против угла 30°", formula: "a = c / 2", note: "И наоборот: угол напротив катета c/2 равен 30°.", tasks: [15, 23] },
      ],
    },
    {
      id: "isosceles",
      icon: "▲",
      title: "Равнобедренный и равносторонний",
      kicker: "Симметрия и готовые формулы",
      items: [
        { name: "Углы при основании", formula: "α = β = (180° − γ) / 2", note: "γ — угол при вершине.", tasks: [15] },
        { name: "Медиана к основанию", formula: "медиана = высота = биссектриса", note: "Проведённая из вершины к основанию.", tasks: [15, 24] },
        { name: "Высота равностороннего", formula: "h = a√3 / 2", note: "Она же медиана и биссектриса.", tasks: [15] },
        { name: "Вписанная окружность", formula: "r = a√3 / 6", note: "Центры вписанной и описанной совпадают.", tasks: [16] },
        { name: "Описанная окружность", formula: "R = a√3 / 3", note: "R = 2r.", tasks: [15, 16] },
        { name: "Площадь", formula: "S = a²√3 / 4", note: "Через сторону равностороннего треугольника.", tasks: [22] },
      ],
    },
    {
      id: "circle",
      icon: "○",
      title: "Окружность и круг",
      kicker: "Углы, хорды, касательные",
      items: [
        { name: "Длина окружности", formula: "C = 2πR", note: "Радиус — половина диаметра.", tasks: [16] },
        { name: "Площадь круга", formula: "S = πR²", note: "Площадь сектора — доля от неё.", tasks: [16] },
        { name: "Дуга", formula: "l = 2πR · α/360°", note: "α — градусная мера дуги.", tasks: [16] },
        { name: "Сектор", formula: "S = πR² · α/360°", note: "Часть круга между двумя радиусами.", tasks: [16] },
        { name: "Вписанный угол", formula: "β = ½ α", note: "α — центральный угол на ту же дугу.", tasks: [16] },
        { name: "Угол на диаметр", formula: "∠ = 90°", note: "Опирается на полуокружность.", tasks: [16] },
        { name: "Касательная", formula: "OA ⊥ a", note: "Радиус в точку касания перпендикулярен касательной.", tasks: [16, 23] },
        { name: "Отрезки касательных", formula: "AK = BK", note: "Из одной точки вне окружности.", tasks: [16] },
        { name: "Хорда и расстояние до центра", formula: "(L/2)² = R² − d²", note: "Пифагор в половине хорды.", tasks: [16] },
        { name: "Пересекающиеся хорды", formula: "AM · MB = CM · MD", note: "Произведения отрезков равны.", tasks: [16, 24] },
        { name: "Касательная и секущая", formula: "AK² = AB · AC", note: "Квадрат касательной равен произведению секущей.", tasks: [16] },
        { name: "Касательная и хорда", formula: "угол = ½ дуги", note: "Дуга заключена внутри угла.", tasks: [16, 23] },
        { name: "Вписанный четырёхугольник", formula: "α + γ = 180°", note: "Сумма противоположных углов.", tasks: [16, 24] },
        { name: "Описанный четырёхугольник", formula: "a + c = b + d", note: "Суммы противоположных сторон равны.", tasks: [16] },
        { name: "Вписанная окружность", formula: "r = S / p", note: "p — полупериметр многоугольника.", tasks: [16] },
        { name: "Описанная окружность", formula: "R = abc / (4S)", note: "Или R = c/2 для прямоугольного треугольника.", tasks: [16, 23] },
      ],
    },
    {
      id: "quad",
      icon: "▱",
      title: "Четырёхугольники",
      kicker: "Параллелограмм, ромб, трапеция",
      items: [
        { name: "Площадь параллелограмма", formula: "S = a · h = a · b · sin α", note: "h — высота к стороне a.", tasks: [17, 23] },
        { name: "Диагонали параллелограмма", formula: "d₁² + d₂² = 2(a² + b²)", note: "И делятся точкой пересечения пополам.", tasks: [17] },
        { name: "Площадь ромба", formula: "S = ½ d₁d₂ = a² sin α = a · h", note: "Выбираем то, что известно.", tasks: [17, 23] },
        { name: "Диагонали ромба", formula: "⊥ и биссектрисы углов", note: "Сторона: a = ½√(d₁² + d₂²).", tasks: [17, 23] },
        { name: "Прямоугольник", formula: "S = ab, d = √(a² + b²), R = d/2", note: "Диагонали равны.", tasks: [17] },
        { name: "Квадрат", formula: "S = a², d = a√2, r = a/2, R = a/√2", note: "И ромб, и прямоугольник.", tasks: [17, 16] },
        { name: "Площадь трапеции", formula: "S = (a + b)h / 2 = m · h", note: "m — средняя линия.", tasks: [17, 23] },
        { name: "Средняя линия трапеции", formula: "m = (a + b) / 2", note: "Параллельна основаниям.", tasks: [17, 18] },
        { name: "Отрезок между серединами диагоналей", formula: "(a − b) / 2", note: "Лежит на средней линии.", tasks: [23] },
        { name: "Трапеция с вписанной окружностью", formula: "a + b = 2c, h = 2r", note: "Сумма оснований равна сумме боковых сторон.", tasks: [16, 25] },
        { name: "Сумма углов n-угольника", formula: "180° · (n − 2)", note: "Для четырёхугольника — 360°.", tasks: [19] },
      ],
    },
    {
      id: "grid",
      icon: "▦",
      title: "Клетчатая бумага",
      kicker: "Задание 18 без формул из учебника",
      items: [
        { name: "Формула Пика", formula: "S = B + Г/2 − 1", note: "B — целые точки внутри, Г — на границе.", tasks: [18] },
        { name: "Расстояние между точками", formula: "√(Δx² + Δy²)", note: "Достраиваем до прямоугольного треугольника.", tasks: [18] },
        { name: "Площадь вычитанием", formula: "S = S(прям) − S₁ − S₂ − …", note: "Описываем фигуру прямоугольником.", tasks: [18] },
        { name: "Средняя линия по клеткам", formula: "m = ½ стороны или (a + b)/2", note: "Считаем длину стороны по клеткам.", tasks: [18] },
        { name: "Расстояние от точки до прямой", formula: "h = 2S / BC", note: "Через площадь треугольника.", tasks: [18] },
      ],
    },
    {
      id: "similarity",
      icon: "∼",
      title: "Подобие, углы, биссектриса",
      kicker: "Приёмы для 24 и 25",
      items: [
        { name: "Коэффициент подобия", formula: "P₂/P₁ = k, S₂/S₁ = k²", note: "Периметры — как k, площади — как k².", tasks: [15, 24, 25] },
        { name: "Признаки подобия", formula: "2 угла · 2 стороны и угол · 3 стороны", note: "Чаще всего — по двум углам.", tasks: [24] },
        { name: "Вертикальные и смежные", formula: "вертикальные равны, смежные: 180°", note: "Смежные не обязаны быть острым и тупым.", tasks: [19] },
        { name: "Параллельные прямые", formula: "накрест лежащие и соответственные равны", note: "Односторонние в сумме 180°.", tasks: [19, 24] },
        { name: "Биссектриса", formula: "точка равноудалена от сторон угла", note: "Ключ к задачам про равноудалённость.", tasks: [24] },
      ],
    },
  ];

  const root = document.getElementById("refRoot");
  const nav = document.getElementById("refNav");
  const empty = document.getElementById("refEmpty");
  const search = document.getElementById("refSearch");

  let total = 0;
  SECTIONS.forEach(function (s) { total += s.items.length; });

  function strip(html) {
    return html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ");
  }

  function renderNav() {
    nav.innerHTML = SECTIONS.map(function (s) {
      return '<a class="ref-chip" href="#' + s.id + '">' + s.icon + " " + s.title + "</a>";
    }).join("");
  }

  function render() {
    root.innerHTML = SECTIONS.map(function (s) {
      const items = s.items.map(function (it) {
        const hay = (it.name + " " + strip(it.formula) + " " + it.note).toLowerCase();
        const links = (it.tasks || []).map(function (n) {
          return '<a class="f-link" href="index.html?task=' + n + '">№ ' + n + "</a>";
        }).join("");
        return (
          '<article class="f-item" data-search="' + hay.replace(/"/g, "&quot;") + '">' +
            '<h3 class="f-name">' + it.name + "</h3>" +
            '<div class="f-value">' + it.formula + "</div>" +
            '<p class="f-note">' + it.note + "</p>" +
            '<div class="f-links">' + links + "</div>" +
          "</article>"
        );
      }).join("");

      return (
        '<section class="ref-section" id="' + s.id + '">' +
          '<div class="ref-section-head">' +
            '<span class="ref-ico">' + s.icon + "</span>" +
            "<div><h2>" + s.title + "</h2><p>" + s.kicker + "</p></div>" +
            '<span class="ref-count">' + s.items.length + " " + plural(s.items.length, "формула", "формулы", "формул") + "</span>" +
          "</div>" +
          '<div class="ref-card"><div class="f-grid">' + items + "</div></div>" +
        "</section>"
      );
    }).join("");

    applyFilter();
  }

  function plural(n, one, few, many) {
    const m10 = n % 10, m100 = n % 100;
    if (m10 === 1 && m100 !== 11) return one;
    if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return few;
    return many;
  }

  function applyFilter() {
    const q = search.value.trim().toLowerCase();
    let visible = 0;
    SECTIONS.forEach(function (s) {
      const section = document.getElementById(s.id);
      let count = 0;
      section.querySelectorAll(".f-item").forEach(function (item) {
        const match = !q || item.dataset.search.indexOf(q) !== -1;
        item.hidden = !match;
        if (match) count++;
      });
      section.hidden = count === 0;
      const badge = section.querySelector(".ref-count");
      badge.textContent = count + " " + plural(count, "формула", "формулы", "формул");
      visible += count;
    });
    empty.hidden = visible !== 0;
    if (q) {
      Array.prototype.forEach.call(nav.querySelectorAll("a"), function (a) {
        a.classList.remove("active");
      });
    }
  }

  let timer = null;
  search.addEventListener("input", function () {
    clearTimeout(timer);
    timer = setTimeout(applyFilter, 120);
  });

  document.getElementById("refReset").addEventListener("click", function () {
    search.value = "";
    applyFilter();
    search.focus();
  });

  document.getElementById("printBtn").addEventListener("click", function () {
    window.print();
  });

  renderNav();
  render();

  if (window.location.hash) {
    const target = document.querySelector(window.location.hash);
    if (target) setTimeout(function () { target.scrollIntoView(); }, 0);
  }

  // плавная подсветка активного раздела
  const links = Array.prototype.slice.call(nav.querySelectorAll("a"));
  if ("IntersectionObserver" in window) {
    const obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        links.forEach(function (a) {
          a.classList.toggle("active", a.getAttribute("href") === "#" + en.target.id);
        });
      });
    }, { rootMargin: "-120px 0px -60% 0px" });
    SECTIONS.forEach(function (s) { obs.observe(document.getElementById(s.id)); });
  }
})();


