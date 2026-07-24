document.addEventListener("DOMContentLoaded", function () {
    // Sistema de Slideshow da Seção Hero
    const slides = document.querySelectorAll('.hero-slideshow .slide');
    let currentSlide = 0;

    function nextSlide() {
        // Remove a classe 'active' do slide atual
        slides[currentSlide].classList.remove('active');

        // Vai para o próximo slide, se chegar no último, volta pro primeiro
        currentSlide = (currentSlide + 1) % slides.length;

        // Adiciona a classe 'active' no novo slide
        slides[currentSlide].classList.add('active');
    }

    // Troca a imagem a cada 4 segundos (4000 milissegundos)
    if (slides.length > 0) {
        setInterval(nextSlide, 4000);
    }
});

document.addEventListener("DOMContentLoaded", function () {
    // Seleciona todos os cartões
    const cards = document.querySelectorAll('.diferencial-card');

    // Cria o observador de rolagem
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            // Se o cartão apareceu na tela
            if (entry.isIntersecting) {
                // O setTimeout cria um "efeito cascata", onde um card entra logo depois do outro
                setTimeout(() => {
                    entry.target.classList.add('show');
                }, index * 150); // 150ms de atraso entre cada cartão

                // Para de observar o cartão após ele aparecer (para não repetir a animação se subir a tela)
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15 // A animação dispara quando 15% do cartão estiver visível
    });

    // Faz o observador vigiar cada um dos cartões
    cards.forEach(card => observer.observe(card));
});

document.addEventListener("DOMContentLoaded", function () {
    const cards = document.querySelectorAll(".solucao-card");

    const observerOptions = {
        threshold: 0.15 // Dispara a animação quando 15% do card entra na tela
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("show");
                observer.unobserve(entry.target); // Anima apenas uma vez ao rolar
            }
        });
    }, observerOptions);

    cards.forEach(card => observer.observe(card));
});

// Animação de Contagem dos Números Incrementais
document.addEventListener("DOMContentLoaded", () => {
    const statNumbers = document.querySelectorAll(".stat-number");
    let animated = false;

    const animateNumbers = () => {
        statNumbers.forEach((stat) => {
            const target = parseInt(stat.getAttribute("data-target"));
            const duration = 2000; // Duração da animação (2 segundos)
            const stepTime = 20;
            const steps = duration / stepTime;
            const increment = target / steps;
            let current = 0;

            const timer = setInterval(() => {
                current += increment;
                if (current >= target) {
                    current = target;
                    clearInterval(timer);
                }

                // Formata número com ponto de milhar (ex: +30.000)
                let formattedNum = Math.floor(current).toLocaleString('pt-BR');
                stat.textContent = `+${formattedNum}`;
            }, stepTime);
        });
    };

    // Dispara a animação apenas quando a seção "Nossos Números" ficar visível
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting && !animated) {
                animateNumbers();
                animated = true;
            }
        });
    }, { threshold: 0.3 });

    const statsSection = document.querySelector(".nossos-numeros-wrapper");
    if (statsSection) {
        observer.observe(statsSection);
    }
});

// =========================================================
// Envio e Validação Simples do Formulário de Contato
// =========================================================
document.addEventListener("DOMContentLoaded", () => {
    const contatoForm = document.querySelector('.contato-form');

    if (contatoForm) {
        contatoForm.addEventListener('submit', function (e) {
            e.preventDefault();

            const btnSubmit = this.querySelector('.btn-submit');
            const textoOriginal = btnSubmit.innerText;

            // Feedback visual no botão
            btnSubmit.innerText = 'Enviando...';
            btnSubmit.style.opacity = '0.7';
            btnSubmit.disabled = true;

            setTimeout(() => {
                alert('Mensagem enviada com sucesso! Entraremos em contato em breve.');
                contatoForm.reset();
                btnSubmit.innerText = textoOriginal;
                btnSubmit.style.opacity = '1';
                btnSubmit.disabled = false;
            }, 1200);
        });
    }
});