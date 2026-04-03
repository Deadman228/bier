// =========================
// 🚀 DOM ЗАГРУЖЕН
// =========================
document.addEventListener("DOMContentLoaded", () => {

  // =========================
  // 🔥 АНИМАЦИЯ ПРИ СКРОЛЛЕ
  // =========================
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
      }
    });
  }, { threshold: 0.15 });

  document.querySelectorAll(".section, .card").forEach(el => {
    observer.observe(el);
  });


  // =========================
  // 💥 ЖИВАЯ ЦЕНА
  // =========================
  const priceEl = document.querySelector(".price-value");
  const changeEl = document.querySelector(".price-change");

  if (priceEl && changeEl) {

    let price = 32500;

    setInterval(() => {
      const delta = Math.floor(Math.random() * 500 - 250);
      price += delta;

      priceEl.textContent = "₽ " + price.toLocaleString();

      const percent = (delta / price * 100).toFixed(2);
      changeEl.textContent = (delta >= 0 ? "+" : "") + percent + "%";
      changeEl.className = "price-change " + (delta >= 0 ? "up" : "down");

    }, 3000);
  }


  // =========================
  // 🍔 БУРГЕР МЕНЮ
  // =========================
  const burger = document.getElementById("burger");
  const nav = document.getElementById("nav");
  const overlay = document.getElementById("overlay");

  if (burger && nav && overlay) {
    burger.addEventListener("click", () => {
      nav.classList.toggle("active");
      overlay.classList.toggle("active");
    });

    overlay.addEventListener("click", () => {
      nav.classList.remove("active");
      overlay.classList.remove("active");
    });
  }


  // =========================
  // 📰 НОВОСТИ (МОДАЛКА)
  // =========================
  const newsData = {
    1: {
      title: "Рост цен на нефть",
      text: "Цены на нефть растут из-за ограничения добычи и роста мирового спроса. Это напрямую влияет на стоимость битума в РФ."
    },
    2: {
      title: "Старт дорожных работ",
      text: "Сезон дорожного строительства увеличивает потребление битума. Компании активно закупают сырье."
    },
    3: {
      title: "Проблемы поставок",
      text: "Рост стоимости логистики и задержки поставок создают давление на рынок битума."
    }
  };

  const modal = document.getElementById("modal");
  const modalTitle = document.getElementById("modalTitle");
  const modalText = document.getElementById("modalText");
  const modalClose = document.getElementById("modalClose");

  document.querySelectorAll(".news-card").forEach(card => {
    card.addEventListener("click", () => {
      const id = card.dataset.id;

      if (!newsData[id]) return;

      modalTitle.textContent = newsData[id].title;
      modalText.textContent = newsData[id].text;

      modal.classList.add("active");
    });
  });

  if (modalClose) {
    modalClose.addEventListener("click", () => {
      modal.classList.remove("active");
    });
  }

  modal.addEventListener("click", (e) => {
    if (e.target === modal) {
      modal.classList.remove("active");
    }
  });


  // =========================
  // 📊 ГРАФИК
  // =========================
  const ctx = document.getElementById("bitumenChart");

  if (ctx && typeof Chart !== "undefined") {

    let prices = [29000, 30000, 31000, 30500, 31500, 32500, 32500];
    let labels = ['1 апр','3 апр','5 апр','7 апр','9 апр','11 апр','13 апр'];

    const chart = new Chart(ctx, {
      type: "line",
      data: {
        labels: labels,
        datasets: [{
          label: "Цена (₽/т)",
          data: prices,
          borderWidth: 2,
          fill: true,
          tension: 0.4,
          pointRadius: 3
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false
      }
    });

    setInterval(() => {
      const last = prices[prices.length - 1];
      const delta = Math.floor(Math.random() * 400 - 200);

      prices.push(last + delta);
      prices.shift();

      labels.push("день");
      labels.shift();

      chart.update();
    }, 4000);
  }


  // =========================
  // 🔘 HERO КНОПКИ
  // =========================
  document.querySelectorAll(".hero-actions .btn").forEach(btn => {
    btn.addEventListener("click", () => {

      if (btn.textContent.includes("Начать")) {
        window.location.href = "register.html";
      }

      if (btn.textContent.includes("Демо")) {
        document.querySelector(".chart-box")?.scrollIntoView({
          behavior: "smooth"
        });
      }

    });
  });


  // =========================
  // 🚀 СКРОЛЛ НАВИГАЦИИ
  // =========================
  document.querySelectorAll(".nav a").forEach(link => {
    link.addEventListener("click", (e) => {
      e.preventDefault();

      const text = link.textContent.trim();

      let target;

      if (text === "Главная") target = document.querySelector(".hero");
      if (text === "Аналитика") target = document.querySelector(".chart-box");
      if (text === "Прогнозы") target = document.querySelector(".bg");
      if (text === "Контакты") target = document.querySelector(".footer");

      target?.scrollIntoView({ behavior: "smooth" });
    });
  });


  // =========================
  // 📊 АНАЛИТИКА (КЛИК)
  // =========================
  const analyticsCard = document.querySelector(".analytics .card");

  if (analyticsCard) {
    analyticsCard.addEventListener("click", () => {

      analyticsCard.classList.toggle("active");

      if (analyticsCard.classList.contains("active")) {
        analyticsCard.textContent =
          "Прогноз: рост 6-9% в течение 2 недель. Основной фактор — спрос.";
      } else {
        analyticsCard.textContent =
          "Рынок демонстрирует устойчивый рост за счет инфраструктурных проектов.";
      }

    });
  }


  // =========================
  // 👤 АВТОРИЗАЦИЯ (РОЛИ)
  // =========================
  const role = localStorage.getItem("role");
  const isAuth = localStorage.getItem("auth");

  if (isAuth && role) {

    document.querySelectorAll(".desktop-only").forEach(el => {
      el.style.display = "none";
    });

    const header = document.querySelector(".header-actions");

    const btn = document.createElement("button");
    btn.className = "btn btn-primary";

    if (role === "admin") btn.textContent = "Админ панель";
    if (role === "manager") btn.textContent = "Менеджер";
    if (role === "premium") btn.textContent = "Премиум";
    if (role === "user") btn.textContent = "Кабинет";

    btn.onclick = () => {
      window.location.href = role + ".html";
    };

    header.appendChild(btn);
  }

});