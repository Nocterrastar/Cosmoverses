
document.addEventListener("DOMContentLoaded", () => {
  // ELEMENTOS
  const menuToggle = document.getElementById("menuToggle");
  const navigation = document.getElementById("navigation");
  const modal = document.getElementById("infoModal");
  const modalTitle = document.getElementById("modalTitle");
  const modalText = document.getElementById("modalText");
  const toast = document.getElementById("toast");

  // ANO AUTOMÁTICO
  const year = new Date().getFullYear();
  document.getElementById("year").textContent = year;
  document.getElementById("footerYear").textContent = year;

  // MENU MOBILE
  menuToggle.addEventListener("click", () => {
    navigation.classList.toggle("open");
    menuToggle.textContent = navigation.classList.contains("open") ? "✕" : "☰";
  });

  navigation.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      navigation.classList.remove("open");
      menuToggle.textContent = "☰";
    });
  });

  // SISTEMA DE NOTIFICAÇÕES
  let toastTimer;

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {
      toast.classList.remove("show");
    }, 2800);
  }

  // INFORMAÇÕES DOS PLANETAS
  const planets = {
    mercury: {
      name: "Mercúrio",
      category: "O MENOR PLANETA",
      description: "Mercúrio é o planeta mais próximo do Sol. Sua superfície é rochosa e cheia de crateras, com temperaturas extremas entre o dia e a noite.",
      distance: "57,9 milhões km"
    },
    venus: {
      name: "Vênus",
      category: "O PLANETA MAIS QUENTE",
      description: "Vênus possui uma atmosfera muito densa, rica em dióxido de carbono. O intenso efeito estufa torna sua superfície extremamente quente.",
      distance: "108,2 milhões km"
    },
    earth: {
      name: "Terra",
      category: "NOSSO LAR",
      description: "O único mundo conhecido que abriga vida. Possui oceanos de água líquida e uma atmosfera rica em nitrogênio e oxigênio.",
      distance: "149,6 milhões km"
    },
    mars: {
      name: "Marte",
      category: "O PLANETA VERMELHO",
      description: "Marte possui uma superfície avermelhada devido aos minerais ricos em ferro. É um dos principais alvos da exploração robótica espacial.",
      distance: "227,9 milhões km"
    },
    jupiter: {
      name: "Júpiter",
      category: "O GIGANTE GASOSO",
      description: "Júpiter é o maior planeta do Sistema Solar. Possui uma enorme tempestade conhecida como Grande Mancha Vermelha.",
      distance: "778,6 milhões km"
    },
    saturn: {
      name: "Saturno",
      category: "O PLANETA DOS ANÉIS",
      description: "Saturno é famoso por seu impressionante sistema de anéis, composto principalmente de partículas de gelo, poeira e fragmentos rochosos.",
      distance: "1,43 bilhão km"
    },
    uranus: {
      name: "Urano",
      category: "O GIGANTE DE GELO",
      description: "Urano tem uma atmosfera rica em hidrogênio, hélio e metano. Seu eixo de rotação é extremamente inclinado.",
      distance: "2,87 bilhões km"
    },
    neptune: {
      name: "Netuno",
      category: "O PLANETA MAIS DISTANTE",
      description: "Netuno é um gigante de gelo azul e apresenta ventos extremamente rápidos em sua atmosfera.",
      distance: "4,50 bilhões km"
    }
  };

  // SELEÇÃO DE PLANETAS
  const planetOptions = document.querySelectorAll(".planet-option");
  const planetDescription = document.getElementById("planetDescription");

  planetOptions.forEach(button => {
    button.addEventListener("click", () => {
      const selected = planets[button.dataset.planet];

      if (!selected) return;

      planetOptions.forEach(option => option.classList.remove("active"));
      button.classList.add("active");

      planetDescription.innerHTML = `
        <span class="card-kicker">${selected.category}</span>
        <h3>${selected.name}</h3>
        <p>${selected.description}</p>
        <div class="planet-fact">
          <strong>${selected.distance}</strong>
          <span>Distância média do Sol</span>
        </div>
      `;
    });
  });

  // JANELAS DE INFORMAÇÃO
  const information = {
    milky: {
      title: "Via Láctea",
      text: "A Via Láctea é a galáxia onde está localizado o Sistema Solar. É uma galáxia espiral barrada, com centenas de bilhões de estrelas. Seu centro abriga um buraco negro supermassivo chamado Sagitário A*."
    },
    andromeda: {
      title: "Galáxia de Andrômeda",
      text: "Andrômeda é uma galáxia espiral vizinha da Via Láctea. Ela está a aproximadamente 2,5 milhões de anos-luz de distância e faz parte do Grupo Local de galáxias."
    },
    sombrero: {
      title: "Galáxia do Sombrero",
      text: "A galáxia do Sombrero, também conhecida como Messier 104, chama atenção por seu núcleo brilhante e por uma faixa escura de poeira que atravessa seu disco."
    },
    blackhole: {
      title: "Buracos negros",
      text: "Buracos negros são regiões do espaço-tempo onde a gravidade é tão intensa que nem mesmo a luz consegue escapar depois de atravessar o horizonte de eventos. Eles podem se formar pelo colapso de estrelas massivas."
    },
    nebula: {
      title: "Nebulosas",
      text: "Nebulosas são grandes nuvens de gás e poeira interestelar. Algumas são regiões de formação estelar, enquanto outras são formadas por material expelido por estrelas em fases finais de evolução."
    },
    darkmatter: {
      title: "Matéria escura",
      text: "A matéria escura não emite nem reflete luz de maneira detectável. Sua existência é inferida por efeitos gravitacionais observados em galáxias e grandes estruturas cósmicas. Sua natureza ainda é desconhecida."
    }
  };

  document.querySelectorAll("[data-info]").forEach(button => {
    button.addEventListener("click", () => {
      const data = information[button.dataset.info];

      if (!data) return;

      modalTitle.textContent = data.title;
      modalText.textContent = data.text;
      modal.classList.add("open");
      modal.setAttribute("aria-hidden", "false");
    });
  });

  function closeModal() {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
  }

  document.getElementById("modalClose").addEventListener("click", closeModal);

  modal.addEventListener("click", event => {
    if (event.target === modal) closeModal();
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") closeModal();
  });

  // PESQUISA COSMOLÓGICA
  const searchInput = document.getElementById("cosmicSearch");
  const searchButton = document.getElementById("searchButton");
  const searchResults = document.getElementById("searchResults");

  const searchData = [
    { title: "Via Láctea", keywords: "via lactea galaxia nossa casa", section: "galaxies" },
    { title: "Andrômeda", keywords: "andromeda galaxia espiral", section: "galaxies" },
    { title: "Galáxia do Sombrero", keywords: "sombrero galaxia", section: "galaxies" },
    { title: "Sistema Solar", keywords: "sistema solar sol planetas", section: "solar" },
    { title: "Mercúrio", keywords: "mercurio planeta", section: "solar" },
    { title: "Vênus", keywords: "venus planeta", section: "solar" },
    { title: "Terra", keywords: "terra planeta vida", section: "solar" },
    { title: "Marte", keywords: "marte planeta vermelho", section: "solar" },
    { title: "Júpiter", keywords: "jupiter planeta gigante", section: "solar" },
    { title: "Saturno", keywords: "saturno aneis planeta", section: "solar" },
    { title: "Urano", keywords: "urano planeta", section: "solar" },
    { title: "Netuno", keywords: "netuno planeta", section: "solar" },
    { title: "Estrelas", keywords: "estrela estrelas nascimento", section: "stars" },
    { title: "Buracos negros", keywords: "buraco negro buracos negros", section: "mysteries" },
    { title: "Nebulosas", keywords: "nebulosa nebulosas gas poeira", section: "mysteries" },
    { title: "Matéria escura", keywords: "materia escura", section: "mysteries" },
    { title: "Descobertas espaciais", keywords: "descobertas historia espaco telescopio", section: "discoveries" }
  ];

  function normalize(text) {
    return text
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .trim();
  }

  function searchCosmos() {
    const query = normalize(searchInput.value);

    if (!query) {
      searchResults.textContent = "Digite algo para começar sua exploração.";
      return;
    }

    const results = searchData.filter(item => {
      return normalize(item.title + " " + item.keywords).includes(query);
    });

    if (results.length === 0) {
      searchResults.textContent = "Nenhum resultado encontrado. Tente pesquisar outro fenômeno cósmico.";
      return;
    }

    searchResults.innerHTML = results.map(item => `
      <a class="search-result" href="#${item.section}">
        <strong>${item.title} ↗</strong>
        Ver seção correspondente no COSMOVERSE
      </a>
    `).join("");
  }

  searchButton.addEventListener("click", searchCosmos);

  searchInput.addEventListener("keydown", event => {
    if (event.key === "Enter") searchCosmos();
  });

  // ARQUIVO SECRETO
  const secretTrigger = document.getElementById("secretTrigger");
  const secretSection = document.getElementById("secretSection");
  const closeSecret = document.getElementById("closeSecret");

  let secretClicks = 0;
  let secretTimer;

  secretTrigger.addEventListener("click", () => {
    secretClicks++;

    clearTimeout(secretTimer);

    secretTimer = setTimeout(() => {
      secretClicks = 0;
    }, 2200);

    if (secretClicks >= 5) {
      secretClicks = 0;
      secretSection.classList.add("visible");
      secretSection.scrollIntoView({ behavior: "smooth" });
      showToast("Arquivo secreto desbloqueado.");
    } else {
      showToast(`Sinal detectado: ${secretClicks}/5`);
    }
  });

  closeSecret.addEventListener("click", () => {
    secretSection.classList.remove("visible");
    document.getElementById("home").scrollIntoView({ behavior: "smooth" });
  });

  // CÉU ESTRELADO ANIMADO
  const canvas = document.getElementById("stars");
  const ctx = canvas.getContext("2d");

  let stars = [];
  let animationFrame;
  let width = 0;
  let height = 0;

  function resizeCanvas() {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);

    width = window.innerWidth;
    height = window.innerHeight;

    canvas.width = width * ratio;
    canvas.height = height * ratio;
    canvas.style.width = width + "px";
    canvas.style.height = height + "px";

    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

    stars = Array.from({ length: Math.min(180, Math.floor(width / 5)) }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: Math.random() * 1.4 + .2,
      alpha: Math.random() * .7 + .2,
      speed: Math.random() * .008 + .002,
      phase: Math.random() * Math.PI * 2
    }));
  }

  function drawStars(time = 0) {
    ctx.clearRect(0, 0, width, height);

    stars.forEach(star => {
      const opacity = star.alpha + Math.sin(time * star.speed + star.phase) * .2;

      ctx.beginPath();
      ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(222, 211, 255, ${Math.max(.1, opacity)})`;
      ctx.fill();
    });

    animationFrame = requestAnimationFrame(drawStars);
  }

  resizeCanvas();
  drawStars();

  window.addEventListener("resize", resizeCanvas);

  // ACESSIBILIDADE: PAUSAR ANIMAÇÃO QUANDO A ABA ESTIVER OCULTA
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      cancelAnimationFrame(animationFrame);
    } else {
      cancelAnimationFrame(animationFrame);
      animationFrame = requestAnimationFrame(drawStars);
    }
  });

  // NAVEGAÇÃO SUAVE
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", event => {
      const target = document.querySelector(link.getAttribute("href"));

      if (target) {
        event.preventDefault();
        target.scrollIntoView({ behavior: "smooth" });
      }
    });
  });

  console.log("COSMOVERSE iniciado. Explore além do conhecido.");
});
  
