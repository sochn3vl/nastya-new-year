(function () {
  "use strict";

  const openGiftBtn = document.getElementById("open-gift-btn");
  const letterSection = document.getElementById("letter");

  if (openGiftBtn && letterSection) {
    openGiftBtn.addEventListener("click", function () {
      spawnHearts(["✨", "🩷", "❤️‍🔥", "❄️"], 10);
      letterSection.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }

  const quizQuestions = [
    {
      tag: "Август 2023 • Ночной монтаж",
      question:
        "В час ночи ты прислала мне наше общее сплит-видео «сестра младшая / сестра старшая». Какими двумя легендарными словами ты его подписала?",
      options: [
        "«Две капли»",
        "«Мама принтер»",
        "«Ксерокопия 2.0»",
        "«Найди 5 отличий»"
      ],
      correctIndex: 1,
      comment:
        "Хах, да! Час ночи, вертикальный эдит и гениальный вердикт: мама реально сработала как принтер ❤️"
    },
    {
      tag: "Ноябрь 2023 • Каникулы",
      question:
        "Тебя зовут в школе на скучные полтора часа в актовый зал, а мы уже договорились погулять у меня. Какую официальную формулировку я выдала тебе в голосовом?",
      options: [
        "«Скажи, что автобус уехал в другую сторону»",
        "«Разрешаю не идти на правах старшей сестры»",
        "«Срочный семейный совет с Мирочкой»",
        "«У нас уважительная причина — пятница»"
      ],
      correctIndex: 1,
      comment:
        "И ведь сработало! Мама дала добро, ты написала короткое «победа» и приехала ко мне к часу дня 🥰"
    },
    {
      tag: "19 декабря 2023 • Красота к Новому году",
      question:
        "Ты пошла делать волосы перед Новым годом (сначала подёргав закрытую дверь студии 🫥). Сколько длилась процедура и какая вкусняшка лежала в подарочном пакетике от мастера?",
      options: [
        "2 часа и мандаринка",
        "3,5 часа и конфета «Рафаэлло»",
        "5 часов 40 минут и чокопайка",
        "4 часа и шоколадный Дед Мороз"
      ],
      correctIndex: 2,
      comment:
        "Почти 6 часов в кресле! Зато какой кружок ты потом прислала — вауваувау, нереал! И да: ту тысячу возвращать всё ещё не надо, я обижусь 😄"
    },
    {
      tag: "Июнь 2024 • Битва подарков",
      question:
        "Перед моим днём рождения я скинула ссылку на форму для запекания, ты требовала ещё («я от тебя не отстану!»), и я прислала румяна со словами «Вместо того))». Что ответила ты?",
      options: [
        "«Ладно, тогда выбирай что-то одно»",
        "«Блина, я уже то заказала. Ну ничего, будет и то и то — поздно)»",
        "«Отлично, румяна легче нести с ПВЗ»",
        "«Тогда с меня просто открытка из ТикТока»"
      ],
      correctIndex: 1,
      comment:
        "«Лишним не будет, поздно)» — обожаю эту твою упрямую щедрость, Настюш 🩷"
    },
    {
      tag: "Лето 2024 • Солдатский пляж",
      question:
        "На первой летней работе официанткой у тебя гудели ноги с непривычки. Сколько шагов ты нашагала за два дня подряд и чем вкусным баловала себя в смену?",
      options: [
        "15 000 шагов и картошка фри с колой",
        "43 000 шагов, чебурек с вишней и мохито",
        "25 000 шагов и клубничный милкшейк",
        "30 000 шагов и холодный чай"
      ],
      correctIndex: 1,
      comment:
        "43 тысячи шагов в жару да ещё с мытьём сахарниц и спецовников после смены — ты у меня вообще мощная!"
    },
    {
      tag: "Детский архив • Железная логика",
      question:
        "В старом домашнем видео я просила маленькую тебя передать «привет Насте из будущего». Почему ты категорически отказалась?",
      options: [
        "Сказала, что стесняешься камеры",
        "Потребовала сначала подарить Лего",
        "Заявила: «У меня не две Насти, я одна! Я и так из прошлого!»",
        "Была занята пенной бородой Дедушки Мороза в ванне"
      ],
      correctIndex: 2,
      comment:
        "Железная логика маленькой вредной гадючки 😄 Зато теперь привет взрослой тебе передаю я!"
    },
    {
      tag: "Сентябрь 2024 • Вечерний разговор",
      question:
        "Когда мы вечером долго обсуждали будущее, учёбу и страхи, что единственное я строго запретила тебе делать — и что велела кушать для мозга?",
      options: [
        "Запретила ложиться после полуночи и велела пить какао",
        "Запретила опускать руки и велела есть больше мяса и жирной рыбы",
        "Запретила паниковать и велела грызть грецкие орехи",
        "Запретила лениться и велела есть горький шоколад"
      ],
      correctIndex: 1,
      comment:
        "И этот запрет действует бессрочно! Меньше гадостей, больше отдыха и веры в себя — дорогу осилит идущий 🫂"
    }
  ];

  let currentQuestion = 0;
  let score = 0;

  const counterEl = document.getElementById("quiz-counter");
  const progressBarEl = document.getElementById("quiz-progress-bar");
  const bodyEl = document.getElementById("quiz-body");
  const questionEl = document.getElementById("quiz-question");
  const optionsEl = document.getElementById("quiz-options");
  const feedbackEl = document.getElementById("quiz-feedback");
  const feedbackTagEl = document.getElementById("quiz-feedback-tag");
  const feedbackTextEl = document.getElementById("quiz-feedback-text");
  const nextBtn = document.getElementById("quiz-next-btn");
  const resultEl = document.getElementById("quiz-result");
  const scoreBadgeEl = document.getElementById("quiz-score-badge");
  const resultTitleEl = document.getElementById("quiz-result-title");
  const resultTextEl = document.getElementById("quiz-result-text");
  const restartBtn = document.getElementById("quiz-restart-btn");

  function renderQuestion() {
    const item = quizQuestions[currentQuestion];
    const total = quizQuestions.length;

    counterEl.textContent = "Вопрос " + (currentQuestion + 1) + " из " + total;
    progressBarEl.style.width = (((currentQuestion + 1) / total) * 100).toFixed(1) + "%";
    questionEl.textContent = item.question;
    optionsEl.innerHTML = "";
    feedbackEl.classList.add("hidden");

    item.options.forEach(function (optionText, index) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "quiz-option";
      btn.textContent = optionText;
      btn.addEventListener("click", function () {
        handleAnswer(index);
      });
      optionsEl.appendChild(btn);
    });
  }

  function handleAnswer(selectedIndex) {
    const item = quizQuestions[currentQuestion];
    const buttons = optionsEl.querySelectorAll(".quiz-option");
    const isCorrect = selectedIndex === item.correctIndex;

    if (isCorrect) {
      score += 1;
    }

    buttons.forEach(function (btn, idx) {
      btn.disabled = true;
      if (idx === item.correctIndex) {
        btn.classList.add("quiz-option--correct");
      } else if (idx === selectedIndex && !isCorrect) {
        btn.classList.add("quiz-option--wrong");
      }
    });

    feedbackTagEl.textContent =
      (isCorrect ? "В яблочко! • " : "А вот как было в чате • ") + item.tag;
    feedbackTextEl.textContent = item.comment;
    nextBtn.textContent =
      currentQuestion === quizQuestions.length - 1
        ? "Узнать результат ✨"
        : "Следующий вопрос →";
    feedbackEl.classList.remove("hidden");
  }

  function showQuizResult() {
    bodyEl.classList.add("hidden");
    counterEl.textContent = "Готово!";
    progressBarEl.style.width = "100%";
    resultEl.classList.remove("hidden");

    scoreBadgeEl.textContent = score + " из " + quizQuestions.length;

    if (score >= 6) {
      resultTitleEl.textContent = "Ты помнишь вообще всё! ❤️‍🔥";
      resultTextEl.textContent =
        "Ни секунды не сомневалась: наш чат, наши шутки и наши истории ты знаешь наизусть. Настоящая сестринская синхронизация!";
    } else if (score >= 4) {
      resultTitleEl.textContent = "Сестринская память на высоте! 🩷";
      resultTextEl.textContent =
        "Почти всё в точку! А то, что чуть подзабылось, как раз так приятно вспомнить вместе под Новый год.";
    } else {
      resultTitleEl.textContent = "Зато сколько поводов улыбнуться! 🥰";
      resultTextEl.textContent =
        "У нас накопилось столько историй и голосовых, что всё удержать в голове невозможно — для этого я и собрала наш архив ниже!";
    }

    spawnHearts(["💘", "🩷", "✨"], 8);
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", function () {
      if (currentQuestion < quizQuestions.length - 1) {
        currentQuestion += 1;
        renderQuestion();
      } else {
        showQuizResult();
      }
    });
  }

  if (restartBtn) {
    restartBtn.addEventListener("click", function () {
      currentQuestion = 0;
      score = 0;
      resultEl.classList.add("hidden");
      bodyEl.classList.remove("hidden");
      renderQuestion();
    });
  }

  renderQuestion();

  const treeStories = [
    {
      title: "🔊 Та самая красная колонка",
      text: "«Катюш, привет, я тут вспомнила про вашу колонку красную... не забудь взять колонку, я тебе ещё завтра утром напомню!» — наш главный новогодний талисман декабря."
    },
    {
      title: "🍒 Чебурек с вишней и мохито",
      text: "Награда за твои первые взрослые смены на Солдатском пляже, 43 000 шагов и первые заработанные своим трудом чаевые. Горжусь твоим упорством!"
    },
    {
      title: "🎸 Курт Кобейн, Сиреникс и пенная борода",
      text: "Маленькая кудрявая ты из наших архивных видео: сидишь в пене как Дедушка Мороз, серьёзно пересказываешь, как Техна превратилась в робота из-за книги Сиреникса, и признаёшься в любви Курту Кобейну."
    },
    {
      title: "💜 Круговорот топов в коридоре",
      text: "«Я как-то давала тебе фиолетовый верх от купальника, вынеси в коридор» — «Уже лежит!» И розовый кроп-топ «1 раз надела, нужен? — Ну давай)». Общий гардероб — святое."
    },
    {
      title: "🐟 Жирная рыба, мясо и никаких гадостей",
      text: "Фирменный рецепт заботы после самых серьёзных разговоров о жизни и экзаменах: высыпаться, отдыхать, кушать больше мяса и рыбы для мозга — и верить в свои силы."
    }
  ];

  const litOrnaments = new Set();
  const svgOrnaments = document.querySelectorAll(".tree-ornament");
  const pillButtons = document.querySelectorAll(".tree-pill");
  const treeCounterEl = document.getElementById("tree-counter");
  const treeStarEl = document.getElementById("tree-star");
  const treeNoteTitleEl = document.getElementById("tree-note__title");
  const treeNoteTextEl = document.getElementById("tree-note__text");

  function selectOrnament(index) {
    const story = treeStories[index];
    if (!story) return;

    litOrnaments.add(index);

    svgOrnaments.forEach(function (el) {
      const idx = Number(el.getAttribute("data-ornament"));
      el.classList.toggle("is-active", idx === index);
      el.classList.toggle("is-lit", litOrnaments.has(idx));
    });

    pillButtons.forEach(function (btn) {
      const idx = Number(btn.getAttribute("data-ornament"));
      btn.classList.toggle("is-active", idx === index);
      btn.classList.toggle("is-lit", litOrnaments.has(idx));
    });

    treeNoteTitleEl.textContent = story.title;
    treeNoteTextEl.textContent = story.text;

    if (litOrnaments.size === treeStories.length) {
      treeCounterEl.textContent = "Все 5 игрушек зажжены! Ёлка сияет ✨";
      if (treeStarEl && !treeStarEl.classList.contains("tree-star--lit")) {
        treeStarEl.classList.add("tree-star--lit");
        spawnHearts(["✨", "🌟", "🩷"], 8);
      }
    } else {
      treeCounterEl.textContent =
        "Зажжено игрушек: " + litOrnaments.size + " из " + treeStories.length;
    }
  }

  svgOrnaments.forEach(function (el) {
    el.addEventListener("click", function () {
      selectOrnament(Number(el.getAttribute("data-ornament")));
    });
    el.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        selectOrnament(Number(el.getAttribute("data-ornament")));
      }
    });
  });

  pillButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      selectOrnament(Number(btn.getAttribute("data-ornament")));
    });
  });

  const hugBtn = document.getElementById("hug-btn");
  const hugReply = document.getElementById("hug-reply");

  if (hugBtn && hugReply) {
    hugBtn.addEventListener("click", function () {
      hugReply.classList.remove("hidden");
      spawnHearts(["💘", "❤️‍🔥", "🩷", "🫂", "💋"], 18);
    });
  }

  function spawnHearts(symbols, count) {
    const layer = document.getElementById("hearts-layer");
    if (!layer) return;

    for (let i = 0; i < count; i++) {
      const span = document.createElement("span");
      span.className = "floating-heart";
      span.textContent = symbols[i % symbols.length];
      span.style.left = Math.random() * 90 + 5 + "%";
      span.style.animationDelay = (Math.random() * 0.55).toFixed(2) + "s";
      span.style.fontSize = (1.2 + Math.random() * 0.9).toFixed(2) + "rem";
      layer.appendChild(span);

      setTimeout(function () {
        span.remove();
      }, 3200);
    }
  }

  const revealItems = document.querySelectorAll(".reveal");

  function revealIfNearViewport(el) {
    const rect = el.getBoundingClientRect();
    const vh = window.innerHeight || document.documentElement.clientHeight;
    if (rect.top < vh + 80 && rect.bottom > -80) {
      el.classList.add("is-visible");
      return true;
    }
    return false;
  }

  function revealVisibleItems() {
    revealItems.forEach(function (el) {
      if (!el.classList.contains("is-visible")) {
        revealIfNearViewport(el);
      }
    });
  }

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0, rootMargin: "80px 0px" }
    );

    revealItems.forEach(function (el) {
      observer.observe(el);
    });
  } else {
    revealItems.forEach(function (el) {
      el.classList.add("is-visible");
    });
  }

  revealVisibleItems();
  window.addEventListener("scroll", revealVisibleItems, { passive: true });
  window.addEventListener("resize", revealVisibleItems);
  window.addEventListener("hashchange", function () {
    setTimeout(revealVisibleItems, 50);
  });

  const canvas = document.getElementById("snow-canvas");
  const prefersReducedMotion =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (canvas && !prefersReducedMotion) {
    const ctx = canvas.getContext("2d");
    let width = 0;
    let height = 0;
    const flakes = [];
    const FLAKE_COUNT = 38;

    function resize() {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    }

    function createFlakes() {
      flakes.length = 0;
      for (let i = 0; i < FLAKE_COUNT; i++) {
        flakes.push({
          x: Math.random() * width,
          y: Math.random() * height,
          r: Math.random() * 2.2 + 0.9,
          speedY: Math.random() * 0.55 + 0.25,
          drift: Math.random() * 0.4 - 0.2,
          alpha: Math.random() * 0.45 + 0.2
        });
      }
    }

    function drawSnow() {
      ctx.clearRect(0, 0, width, height);
      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i];
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(255, 250, 240, " + f.alpha + ")";
        ctx.fill();

        f.y += f.speedY;
        f.x += f.drift;

        if (f.y > height + 6) {
          f.y = -6;
          f.x = Math.random() * width;
        }
        if (f.x > width + 6) f.x = -6;
        if (f.x < -6) f.x = width + 6;
      }
      requestAnimationFrame(drawSnow);
    }

    resize();
    createFlakes();
    window.addEventListener("resize", resize);
    requestAnimationFrame(drawSnow);
  }
})();
