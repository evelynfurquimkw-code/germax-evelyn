/* CARROSSEL AUTOMÁTICO GERMAX */

const slides = document.querySelectorAll(".slide");
const dotsContainer = document.getElementById("dots");
const nextButton = document.getElementById("nextSlide");
const prevButton = document.getElementById("prevSlide");
const carousel = document.querySelector(".carousel");

let currentSlide = 0;
let carouselTimer = null;

function createDots() {
  if (!dotsContainer) return;

  dotsContainer.innerHTML = "";

  slides.forEach((slide, index) => {
    const dot = document.createElement("button");

    dot.type = "button";
    dot.className = "dot";
    dot.setAttribute("aria-label", `Ir para o slide ${index + 1}`);

    dot.addEventListener("click", () => {
      showSlide(index);
      restartCarousel();
    });

    dotsContainer.appendChild(dot);
  });
}

function showSlide(index) {
  if (!slides.length) return;

  currentSlide = (index + slides.length) % slides.length;

  slides.forEach((slide, i) => {
    const active = i === currentSlide;
    slide.classList.toggle("active", active);
    slide.setAttribute("aria-hidden", String(!active));
  });

  const dots = dotsContainer
    ? dotsContainer.querySelectorAll(".dot")
    : [];

  dots.forEach((dot, i) => {
    const active = i === currentSlide;
    dot.classList.toggle("active", active);
    dot.setAttribute("aria-current", active ? "true" : "false");
  });
}

function startCarousel() {
  clearInterval(carouselTimer);

  if (
    slides.length <= 1 ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    return;
  }

  carouselTimer = setInterval(() => {
    showSlide(currentSlide + 1);
  }, 5000);
}

function restartCarousel() {
  startCarousel();
}

nextButton?.addEventListener("click", () => {
  showSlide(currentSlide + 1);
  restartCarousel();
});

prevButton?.addEventListener("click", () => {
  showSlide(currentSlide - 1);
  restartCarousel();
});

carousel?.addEventListener("mouseenter", () => {
  clearInterval(carouselTimer);
});

carousel?.addEventListener("mouseleave", () => {
  startCarousel();
});

document.addEventListener("visibilitychange", () => {
  if (document.hidden) {
    clearInterval(carouselTimer);
  } else {
    startCarousel();
  }
});

if (slides.length) {
  createDots();
  showSlide(0);
  startCarousel();
}

/* MENU PARA CELULAR */

const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");

menuToggle?.addEventListener("click", () => {
  if (!nav) return;

  const opened = nav.classList.toggle("open");

  menuToggle.setAttribute("aria-expanded", String(opened));
  menuToggle.textContent = opened ? "✕" : "☰";
});

document.querySelectorAll(".nav a").forEach(link => {
  link.addEventListener("click", () => {
    nav?.classList.remove("open");
    menuToggle?.setAttribute("aria-expanded", "false");

    if (menuToggle) {
      menuToggle.textContent = "☰";
    }
  });
});

/* FORMULÁRIO DE COTAÇÃO PELO WHATSAPP */

const whatsapp = "5566984261760";
const form = document.getElementById("quoteForm");

form?.addEventListener("submit", event => {
  event.preventDefault();

  const nome = document.getElementById("nome")?.value.trim() || "";
  const telefone = document.getElementById("telefone")?.value.trim() || "";
  const seguro = document.getElementById("seguro")?.value || "";
  const mensagem = document.getElementById("mensagem")?.value.trim() || "";

  if (!nome || !telefone || !seguro) {
    alert("Por favor, preencha os campos obrigatórios.");
    return;
  }

  const texto =
    "Olá! Gostaria de solicitar uma cotação na GERMAX.\n\n" +
    "Nome: " + nome + "\n" +
    "Telefone: " + telefone + "\n" +
    "Seguro desejado: " + seguro + "\n" +
    "Mensagem: " + (mensagem || "Não informada") + "\n\n" +
    "Aguardo o retorno. Obrigado(a)!";

  const url =
    "https://wa.me/" + whatsapp +
    "?text=" + encodeURIComponent(texto);

  window.open(url, "_blank", "noopener,noreferrer");
});

/* ANO AUTOMÁTICO NO RODAPÉ */

const year = document.getElementById("year");

if (year) {
  year.textContent = new Date().getFullYear();
}
