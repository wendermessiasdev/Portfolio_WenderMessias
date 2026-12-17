const checkExtensionsSlides = [
  {
    src: "assets/prints/print-1.jpg",
    titulo: "Home",
    descricao: "Tela inicial do Check Extensions Pro.",
  },
  {
    src: "assets/prints/print-2.jpg",
    titulo: "Conversor de Imagens",
    descricao: "Converta imagens de vários formatos para JPG.",
  },
  {
    src: "assets/prints/print-3.jpg",
    titulo: "Conversor de Vídeos",
    descricao: "Tela de conversão de arquivos de vídeo.",
  },
];

const randomPasswordSlides = [
  {
    src: "assets/prints/print-random1.jpg",
    titulo: "Senha aleatória — configurações",
    descricao: "Configure o tamanho e as categorias de caracteres da senha.",
  },
  {
    src: "assets/prints/print-random1.1.jpg",
    titulo: "Senha aleatória — resultado",
    descricao: "Veja a estimativa de força e copie a senha gerada.",
  },
  {
    src: "assets/prints/print-random2.jpg",
    titulo: "Frase-senha — opções",
    descricao: "Combine palavras locais e personalize separador e formato.",
  },
  {
    src: "assets/prints/print-random2.1.jpg",
    titulo: "Frase-senha — resultado",
    descricao: "Confira e copie a frase-senha gerada.",
  },
  {
    src: "assets/prints/print-random3.jpg",
    titulo: "PIN — opções",
    descricao: "Escolha um PIN numérico de 4 a 12 dígitos.",
  },
  {
    src: "assets/prints/print-random3.1.jpg",
    titulo: "PIN — resultado",
    descricao: "Confira o PIN, sua estimativa de força e copie o código.",
  },
];

const navbar = document.querySelector(".navbar");
const mobileNavbar = document.querySelector(".navbar__mobile");
const button = document.querySelector(".burguer");

button.addEventListener("click", function () {
  mobileNavbar.classList.toggle("active");
});

window.addEventListener("scroll", function () {
  if (this.window.pageYOffset > 0) return navbar.classList.add("active");
  navbar.classList.remove("active");
});

function initializeProjectCarousel(carousel, slides) {
  if (!carousel || !slides?.length) return;

  const image = carousel.querySelector(".project-carousel__image");
  const placeholder = carousel.querySelector(".project-carousel__placeholder");
  const title = carousel.querySelector("[data-slide-title]");
  const description = carousel.querySelector("[data-slide-description]");
  const counter = carousel.querySelector("[data-slide-counter]");
  const dotsContainer = carousel.querySelector("[data-slide-dots]");
  const previousButton = carousel.querySelector("[data-slide-previous]");
  const nextButton = carousel.querySelector("[data-slide-next]");
  let activeSlide = 0;
  let autoplayTimer;
  let isPaused = false;
  let touchStartX = null;

  function renderSlide(index) {
    activeSlide = (index + slides.length) % slides.length;
    const slide = slides[activeSlide];

    title.textContent = slide.titulo;
    description.textContent = slide.descricao;
    counter.textContent = `${activeSlide + 1} / ${slides.length}`;
    placeholder.hidden = false;
    placeholder.setAttribute("aria-label", `Captura de ${slide.titulo} não disponível`);
    image.hidden = true;
    image.alt = `${slide.titulo}: ${slide.descricao}`;
    image.classList.remove("is-entering");
    image.onload = () => {
      image.hidden = false;
      placeholder.hidden = true;
      image.classList.add("is-entering");
    };
    image.onerror = () => {
      image.hidden = true;
      placeholder.hidden = false;
    };
    image.src = slide.src;

    dotsContainer.querySelectorAll("button").forEach((dot, dotIndex) => {
      const isActive = dotIndex === activeSlide;
      dot.classList.toggle("is-active", isActive);
      dot.setAttribute("aria-pressed", String(isActive));
    });
  }

  function stopAutoplay() {
    window.clearInterval(autoplayTimer);
    autoplayTimer = undefined;
  }

  function startAutoplay() {
    stopAutoplay();
    if (!isPaused && slides.length > 1) {
      autoplayTimer = window.setInterval(() => {
        renderSlide(activeSlide + 1);
      }, 5000);
    }
  }

  slides.forEach((slide, index) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = "project-carousel__dot";
    dot.setAttribute("aria-label", `Mostrar ${index + 1}: ${slide.titulo}`);
    dot.setAttribute("aria-pressed", "false");
    dot.addEventListener("click", () => {
      renderSlide(index);
      startAutoplay();
    });
    dotsContainer.append(dot);
  });

  previousButton.addEventListener("click", () => {
    renderSlide(activeSlide - 1);
    startAutoplay();
  });
  nextButton.addEventListener("click", () => {
    renderSlide(activeSlide + 1);
    startAutoplay();
  });

  carousel.addEventListener("mouseenter", () => {
    isPaused = true;
    stopAutoplay();
  });
  carousel.addEventListener("mouseleave", () => {
    isPaused = false;
    startAutoplay();
  });
  carousel.addEventListener("focusin", () => {
    isPaused = true;
    stopAutoplay();
  });
  carousel.addEventListener("focusout", (event) => {
    if (!carousel.contains(event.relatedTarget)) {
      isPaused = false;
      startAutoplay();
    }
  });

  carousel.addEventListener("pointerdown", (event) => {
    if (event.pointerType === "touch") touchStartX = event.clientX;
  });
  carousel.addEventListener("pointerup", (event) => {
    if (event.pointerType !== "touch" || touchStartX === null) return;
    const distance = event.clientX - touchStartX;
    touchStartX = null;
    if (Math.abs(distance) < 45) return;
    renderSlide(activeSlide + (distance < 0 ? 1 : -1));
    startAutoplay();
  });
  carousel.addEventListener("pointercancel", () => {
    touchStartX = null;
  });

  carousel.addEventListener("keydown", (event) => {
    const isTyping =
      event.target instanceof Element &&
      event.target.closest("input, textarea, select, [contenteditable='true']");
    if (isTyping) return;
    if (event.key === "ArrowLeft") {
      renderSlide(activeSlide - 1);
      startAutoplay();
    } else if (event.key === "ArrowRight") {
      renderSlide(activeSlide + 1);
      startAutoplay();
    }
  });

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      stopAutoplay();
    } else {
      startAutoplay();
    }
  });

  renderSlide(0);
  startAutoplay();
}

const projectSlides = {
  "check-extensions": checkExtensionsSlides,
  "random-password": randomPasswordSlides,
};

document.querySelectorAll("[data-project-carousel]").forEach((carousel) => {
  initializeProjectCarousel(
    carousel,
    projectSlides[carousel.dataset.projectCarousel]
  );
});

const revealTargets = document.querySelectorAll(
  "#about, .skills__content > .tertiary-title, .skills__content > .description, .skills__item, .projects__content, .projects ul > li, #footer .footer__content"
);

if ("IntersectionObserver" in window && revealTargets.length > 0) {
  document.documentElement.classList.add("has-scroll-reveal");
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );

  revealTargets.forEach((element, index) => {
    element.classList.add("scroll-reveal");
    element.style.setProperty("--reveal-delay", `${(index % 3) * 80}ms`);
    revealObserver.observe(element);
  });
}
