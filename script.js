document.addEventListener('DOMContentLoaded', () => {

    // ==========================================
    // 1. LÓGICA DO MENU MOBILE
    // ==========================================
    const menuBtn = document.querySelector('.menu-btn');
    const navLinks = document.querySelector('.nav-links');
    
    if (menuBtn) {
        menuBtn.addEventListener('click', () => {
            navLinks.classList.toggle('mobile-active');
            // Troca o ícone do menu hambúrguer por um X quando abre
            menuBtn.innerHTML = navLinks.classList.contains('mobile-active') ? '✕' : '☰';
        });
    }

    // ==========================================
    // 2. ANIMAÇÕES DE SCROLL (REVEAL)
    // ==========================================
    // Faz os elementos aparecerem suavemente de baixo pra cima quando entram na tela
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Adiciona um pequeno atraso para ficar mais suave
                setTimeout(() => entry.target.classList.add('active'), 50);
                // Para de observar o elemento após a animação rodar uma vez
                observer.unobserve(entry.target);
            }
        });
    }, { 
        root: null, 
        rootMargin: '0px 0px -5% 0px', 
        threshold: 0.1 
    });

    // Pega todos os elementos que tem essas classes e aplica o observador
    document.querySelectorAll('.reveal-up, .reveal-scale').forEach(el => {
        revealObserver.observe(el);
    });

    // ==========================================
    // 3. LÓGICA DO MODAL (POP-UP DE MINISTÉRIOS)
    // ==========================================
    const modal = document.getElementById('ministry-modal');
    
    if (modal) {
        const modalTitle = document.getElementById('modal-title');
        const modalText = document.getElementById('modal-text');
        const closeBtn = document.querySelector('.modal-close');

        // Abre o modal ao clicar nos cartões
        document.querySelectorAll('.ministry-card').forEach(card => {
            card.addEventListener('click', () => {
                // Puxa o conteúdo dinâmico salvo nos atributos "data-title" e "data-text" do HTML
                modalTitle.innerText = card.getAttribute('data-title');
                modalText.innerHTML = card.getAttribute('data-text');
                
                // Exibe a tela preta com blur e a caixa
                modal.classList.add('active');
                
                // Trava o scroll da página de fundo
                document.body.style.overflow = 'hidden'; 
            });
        });

        // Função para fechar o modal
        const fecharModal = () => {
            modal.classList.remove('active');
            
            // Libera o scroll da página de fundo novamente
            document.body.style.overflow = 'auto'; 
        };

        // Fecha se clicar no botão de X
        closeBtn.addEventListener('click', fecharModal);
        
        // Fecha se clicar na área escura (fora da caixa branca)
        modal.addEventListener('click', (e) => {
            if(e.target === modal) {
                fecharModal();
            }
        });
    }
});