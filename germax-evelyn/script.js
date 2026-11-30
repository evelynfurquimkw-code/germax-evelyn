/* =====================================
   GERMAX - CONFIGURAÇÕES
===================================== */

const numeroWhatsApp = "5566984261760";


/* =====================================
   CARROSSEL AUTOMÁTICO
===================================== */

const slides = document.querySelectorAll(".hero-slide");
const dots = document.querySelectorAll(".carousel-dot");

const nextButton = document.querySelector(".carousel-arrow.next");
const prevButton = document.querySelector(".carousel-arrow.prev");

const carousel = document.querySelector(".hero-carousel");

let slideAtual = 0;
let intervaloCarrossel = null;

const tempoCarrossel = 5000;

let mouseSobreCarrossel = false;
let paginaVisivel = !document.hidden;

const movimentoReduzido = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;


function mostrarSlide(indice) {

    if (!slides.length) return;

    slides[slideAtual].classList.remove("active");

    if (dots[slideAtual]) {
        dots[slideAtual].classList.remove("active");
    }

    slideAtual = (indice + slides.length) % slides.length;

    slides[slideAtual].classList.add("active");

    if (dots[slideAtual]) {
        dots[slideAtual].classList.add("active");
    }

}


function proximoSlide() {
    mostrarSlide(slideAtual + 1);
}


function slideAnterior() {
    mostrarSlide(slideAtual - 1);
}


function pararCarrossel() {

    if (intervaloCarrossel) {
        clearInterval(intervaloCarrossel);
        intervaloCarrossel = null;
    }

}


function iniciarCarrossel() {

    pararCarrossel();

    if (
        slides.length <= 1 ||
        movimentoReduzido ||
        mouseSobreCarrossel ||
        !paginaVisivel
    ) {
        return;
    }

    intervaloCarrossel = setInterval(function() {

        proximoSlide();

    }, tempoCarrossel);

}


if (slides.length && dots.length === slides.length) {

    // Próximo banner

    if (nextButton) {

        nextButton.addEventListener("click", function() {

            proximoSlide();
            iniciarCarrossel();

        });

    }

    // Banner anterior

    if (prevButton) {

        prevButton.addEventListener("click", function() {

            slideAnterior();
            iniciarCarrossel();

        });

    }

    // Indicadores

    dots.forEach(function(dot, indice) {

        dot.addEventListener("click", function() {

            mostrarSlide(indice);
            iniciarCarrossel();

        });

    });

    // Pausar quando o mouse estiver sobre o carrossel

    if (carousel) {

        carousel.addEventListener("mouseenter", function() {

            mouseSobreCarrossel = true;
            pararCarrossel();

        });

        carousel.addEventListener("mouseleave", function() {

            mouseSobreCarrossel = false;
            iniciarCarrossel();

        });

        // Suporte para teclado

        carousel.addEventListener("keydown", function(event) {

            if (event.key === "ArrowRight") {
                proximoSlide();
                iniciarCarrossel();
            }

            if (event.key === "ArrowLeft") {
                slideAnterior();
                iniciarCarrossel();
            }

        });

    }

    // Pausar quando o visitante sair da aba

    document.addEventListener("visibilitychange", function() {

        paginaVisivel = !document.hidden;

        if (paginaVisivel) {
            iniciarCarrossel();
        } else {
            pararCarrossel();
        }

    });

    // Começar automaticamente

    iniciarCarrossel();

}


/* =====================================
   FORMULÁRIO DE COTAÇÃO
===================================== */

const formulario = document.getElementById("contactForm");

if (formulario) {

    formulario.addEventListener("submit", function(event) {

        event.preventDefault();

        const nome = document.getElementById("nome").value.trim();

        const telefone = document.getElementById("telefone").value.trim();

        const email = document.getElementById("email").value.trim();

        const seguro = document.getElementById("seguro").value;

        const cidade = document.getElementById("cidade").value.trim();

        const mensagem = document.getElementById("mensagem").value.trim();

        const consentimento = document.getElementById("consentimento").checked;

        const feedback = document.getElementById("formFeedback");

        if (!nome || !telefone || !seguro) {

            feedback.textContent = "Preencha os campos obrigatórios.";

            return;

        }

        if (!consentimento) {

            feedback.textContent = "Autorize o contato para continuar.";

            return;

        }

        const texto = `
Olá! Gostaria de solicitar uma cotação com a GERMAX.

Nome: ${nome}

WhatsApp: ${telefone}

E-mail: ${email || "Não informado"}

Seguro desejado: ${seguro}

Cidade/Estado: ${cidade || "Não informado"}

Mensagem: ${mensagem || "Não informada"}

Aguardo o atendimento. Obrigado!
        `;

        const linkWhatsApp =
            "https://wa.me/" +
            numeroWhatsApp +
            "?text=" +
            encodeURIComponent(texto);

        window.open(linkWhatsApp, "_blank");

        feedback.textContent =
            "Sua solicitação está pronta para ser enviada pelo WhatsApp.";

    });

}


/* =====================================
   CARTÕES DE SEGUROS
===================================== */

const botoesCotacao = document.querySelectorAll("[data-product]");

botoesCotacao.forEach(function(botao) {

    botao.addEventListener("click", function() {

        const produto = botao.dataset.product;

        const campoSeguro = document.getElementById("seguro");

        if (!campoSeguro) return;

        campoSeguro.value = produto;

    });

});


/* =====================================
   MENU PARA CELULARES
===================================== */

const menuToggle = document.getElementById("menuToggle");

const menu = document.getElementById("menu");

if (menuToggle && menu) {

    menuToggle.addEventListener("click", function() {

        const aberto = menu.classList.toggle("active");

        menuToggle.setAttribute(
            "aria-expanded",
            String(aberto)
        );

        menuToggle.textContent = aberto ? "✕" : "☰";

    });

    menu.querySelectorAll("a").forEach(function(link) {

        link.addEventListener("click", function() {

            menu.classList.remove("active");

            menuToggle.setAttribute("aria-expanded", "false");

            menuToggle.textContent = "☰";

        });

    });

}


/* =====================================
   ANO AUTOMÁTICO NO RODAPÉ
===================================== */

const ano = document.getElementById("year");

if (ano) {

    ano.textContent = new Date().getFullYear();

}
