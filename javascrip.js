document.addEventListener("DOMContentLoaded", () => {
    
    // INTERAÇÃO 1: Menu Mobile (Abrir e fechar)
    const menuToggle = document.getElementById("menu-toggle");
    const navContainer = document.getElementById("nav-container");

    menuToggle.addEventListener("click", () => {
        navContainer.classList.toggle("ativo");
        
        // Altera o ícone visual do botão entre as 3 barras e o X
        if (navContainer.classList.contains("ativo")) {
            menuToggle.textContent = "✕";
        } else {
            menuToggle.textContent = "☰";
        }
    });

    // Fecha o menu automaticamente ao clicar em qualquer link (melhor experiência em celular)
    const links = document.querySelectorAll(".nav-links a");
    links.forEach(link => {
        link.addEventListener("click", () => {
            navContainer.classList.remove("ativo");
            menuToggle.textContent = "☰";
        });
    });


    // INTERAÇÃO 2: Mudar cor do menu ao rolar a página (Scroll Effect)
    const header = document.querySelector(".menu-navegacao");
    
    window.addEventListener("scroll", () => {
        if (window.scrollY > 50) {
            header.classList.add("rolagem");
        } else {
            header.classList.remove("rolagem");
        }
    });


    // INTERAÇÃO 3: Revelar os Cards gradualmente conforme rola a página (Fade-in ao scroll)
    const cards = document.querySelectorAll(".card");

    const checarCards = () => {
        const gatilhoAparicao = (window.innerHeight / 5) * 4;

        cards.forEach(card => {
            const cardTopo = card.getBoundingClientRect().top;

            if (cardTopo < gatilhoAparicao) {
                card.classList.add("visivel");
            }
        });
    };

    // Executa uma vez ao iniciar para carregar os que já estão visíveis na tela topo
    checarCards(); 
    
    // Executa toda vez que rodar o scroll
    window.addEventListener("scroll", checarCards);
});
