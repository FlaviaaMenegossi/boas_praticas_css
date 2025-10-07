// ===================================
// PETLOVE E-COMMERCE - JAVASCRIPT
// ===================================

document.addEventListener('DOMContentLoaded', function() {
    
    // ===================================
    // VARIÁVEIS GLOBAIS
    // ===================================
    
    let cart = [];
    let cartCount = 0;
    
    // ===================================
    // ELEMENTOS DO DOM
    // ===================================
    
    const cartBtn = document.querySelector('.header__cart-btn');
    const cartCountElement = document.querySelector('.header__cart-count');
    const productButtons = document.querySelectorAll('.product-card__btn');
    const heroCtaBtn = document.querySelector('.hero__cta-btn');
    const navLinks = document.querySelectorAll('.header__nav-link');
    
    // ===================================
    // FUNCIONALIDADES DO CARRINHO
    // ===================================
    
    function updateCartCount() {
        cartCountElement.textContent = cartCount;
        
        // Animação de bounce no contador
        cartCountElement.style.transform = 'scale(1.3)';
        setTimeout(() => {
            cartCountElement.style.transform = 'scale(1)';
        }, 200);
    }
    
    function addToCart(productName, price) {
        cart.push({
            name: productName,
            price: price,
            id: Date.now()
        });
        
        cartCount++;
        updateCartCount();
        
        // Feedback visual
        showNotification(`${productName} adicionado ao carrinho!`, 'success');
    }
    
    function showNotification(message, type = 'info') {
        // Criar elemento de notificação
        const notification = document.createElement('div');
        notification.className = `notification notification--${type}`;
        notification.innerHTML = `
            <div class="notification__content">
                <span class="notification__icon">${type === 'success' ? '✅' : 'ℹ️'}</span>
                <span class="notification__message">${message}</span>
            </div>
        `;
        
        // Adicionar estilos inline para a notificação
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: ${type === 'success' ? '#A8E6CF' : '#4ECDC4'};
            color: #343A40;
            padding: 1rem 1.5rem;
            border-radius: 1rem;
            box-shadow: 0 10px 15px rgba(0, 0, 0, 0.1);
            z-index: 9999;
            transform: translateX(100%);
            transition: transform 0.3s ease-in-out;
            font-family: 'Poppins', sans-serif;
            font-weight: 500;
            display: flex;
            align-items: center;
            gap: 0.5rem;
            max-width: 300px;
        `;
        
        document.body.appendChild(notification);
        
        // Animação de entrada
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 100);
        
        // Remover após 3 segundos
        setTimeout(() => {
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 300);
        }, 3000);
    }
    
    // ===================================
    // EVENT LISTENERS
    // ===================================
    
    // Botões de adicionar ao carrinho
    productButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Encontrar o card do produto
            const productCard = this.closest('.product-card');
            const productName = productCard.querySelector('.product-card__title').textContent;
            const priceElement = productCard.querySelector('.product-card__price-current');
            const price = priceElement.textContent;
            
            // Adicionar ao carrinho
            addToCart(productName, price);
            
            // Animação no botão
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 150);
        });
    });
    
    // Botão CTA do hero
    if (heroCtaBtn) {
        heroCtaBtn.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Scroll suave para a seção de produtos
            const productsSection = document.querySelector('#produtos');
            if (productsSection) {
                productsSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    }
    
    // Links de navegação
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // Se for um link âncora interno
            if (href.startsWith('#')) {
                e.preventDefault();
                const targetSection = document.querySelector(href);
                
                if (targetSection) {
                    targetSection.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });
    
    // Botão do carrinho
    if (cartBtn) {
        cartBtn.addEventListener('click', function(e) {
            e.preventDefault();
            showCartModal();
        });
    }
    
    // ===================================
    // MODAL DO CARRINHO
    // ===================================
    
    function showCartModal() {
        // Criar modal
        const modal = document.createElement('div');
        modal.className = 'cart-modal';
        modal.innerHTML = `
            <div class="cart-modal__overlay">
                <div class="cart-modal__content">
                    <div class="cart-modal__header">
                        <h3 class="cart-modal__title">🛒 Seu Carrinho</h3>
                        <button class="cart-modal__close">&times;</button>
                    </div>
                    <div class="cart-modal__body">
                        ${cart.length === 0 ? 
                            '<p class="cart-modal__empty">Seu carrinho está vazio 😢</p>' :
                            cart.map(item => `
                                <div class="cart-modal__item">
                                    <span class="cart-modal__item-name">${item.name}</span>
                                    <span class="cart-modal__item-price">${item.price}</span>
                                </div>
                            `).join('')
                        }
                    </div>
                    <div class="cart-modal__footer">
                        <button class="cart-modal__checkout" ${cart.length === 0 ? 'disabled' : ''}>
                            Finalizar Compra
                        </button>
                    </div>
                </div>
            </div>
        `;
        
        // Adicionar estilos inline para o modal
        modal.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            z-index: 10000;
            display: flex;
            align-items: center;
            justify-content: center;
            opacity: 0;
            transition: opacity 0.3s ease-in-out;
        `;
        
        const overlay = modal.querySelector('.cart-modal__overlay');
        overlay.style.cssText = `
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.5);
            backdrop-filter: blur(5px);
        `;
        
        const content = modal.querySelector('.cart-modal__content');
        content.style.cssText = `
            background: white;
            border-radius: 1rem;
            padding: 2rem;
            max-width: 500px;
            width: 90%;
            max-height: 80vh;
            overflow-y: auto;
            position: relative;
            transform: scale(0.9);
            transition: transform 0.3s ease-in-out;
        `;
        
        document.body.appendChild(modal);
        
        // Animação de entrada
        setTimeout(() => {
            modal.style.opacity = '1';
            content.style.transform = 'scale(1)';
        }, 100);
        
        // Event listeners do modal
        const closeBtn = modal.querySelector('.cart-modal__close');
        const checkoutBtn = modal.querySelector('.cart-modal__checkout');
        
        function closeModal() {
            modal.style.opacity = '0';
            content.style.transform = 'scale(0.9)';
            setTimeout(() => {
                document.body.removeChild(modal);
            }, 300);
        }
        
        closeBtn.addEventListener('click', closeModal);
        overlay.addEventListener('click', closeModal);
        
        if (checkoutBtn && !checkoutBtn.disabled) {
            checkoutBtn.addEventListener('click', function() {
                showNotification('Redirecionando para o checkout...', 'success');
                closeModal();
            });
        }
    }
    
    // ===================================
    // ANIMAÇÕES DE SCROLL
    // ===================================
    
    function handleScrollAnimations() {
        const elements = document.querySelectorAll('.product-card');
        
        elements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            const elementVisible = 150;
            
            if (elementTop < window.innerHeight - elementVisible) {
                element.classList.add('animate');
            }
        });
    }
    
    // Executar na inicialização e no scroll
    handleScrollAnimations();
    window.addEventListener('scroll', handleScrollAnimations);
    
    // ===================================
    // EFEITOS VISUAIS ADICIONAIS
    // ===================================
    
    // Efeito parallax no hero
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const hero = document.querySelector('.hero');
        
        if (hero) {
            const rate = scrolled * -0.5;
            hero.style.transform = `translateY(${rate}px)`;
        }
    });
    
    // Efeito de hover nos cards de produto
    const productCards = document.querySelectorAll('.product-card');
    
    productCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
    
    // ===================================
    // INICIALIZAÇÃO
    // ===================================
    
    console.log('🐾 PetLove E-commerce carregado com sucesso!');
    showNotification('Bem-vindo ao PetLove! 🐾', 'success');
    
});

// ===================================
// FUNÇÕES UTILITÁRIAS
// ===================================

// Função para formatar preço
function formatPrice(price) {
    return price.toLocaleString('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    });
}

// Função para validar email
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// Função para debounce
function debounce(func, wait, immediate) {
    let timeout;
    return function executedFunction() {
        const context = this;
        const args = arguments;
        const later = function() {
            timeout = null;
            if (!immediate) func.apply(context, args);
        };
        const callNow = immediate && !timeout;
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
        if (callNow) func.apply(context, args);
    };
}


// ===================================
// FUNCIONALIDADES DE ADOÇÃO
// ===================================

// Função para abrir formulário de adoção
function openAdoptionForm(petName) {
    // Redirecionar para a página de contato com o parâmetro do pet
    window.location.href = `adocao-contato.html?pet=${encodeURIComponent(petName)}`;
}

// Tornar a função global para uso nos botões
window.openAdoptionForm = openAdoptionForm;

// ===================================
// CARROSSEL DE DEPOIMENTOS
// ===================================

// Inicializar carrossel de depoimentos
function initTestimonialsCarousel() {
    const track = document.getElementById('testimonialsTrack');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const indicators = document.querySelectorAll('.testimonials__indicator');
    
    if (!track) return;
    
    let currentSlide = 0;
    const totalSlides = document.querySelectorAll('.testimonial-slide').length;
    let autoSlideInterval;
    
    // Função para ir para um slide específico
    function goToSlide(slideIndex) {
        currentSlide = slideIndex;
        const translateX = -currentSlide * 100;
        track.style.transform = `translateX(${translateX}%)`;
        
        // Atualizar indicadores
        indicators.forEach((indicator, index) => {
            indicator.classList.toggle('testimonials__indicator--active', index === currentSlide);
        });
    }
    
    // Função para próximo slide
    function nextSlide() {
        currentSlide = (currentSlide + 1) % totalSlides;
        goToSlide(currentSlide);
    }
    
    // Função para slide anterior
    function prevSlide() {
        currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
        goToSlide(currentSlide);
    }
    
    // Função para iniciar auto-slide
    function startAutoSlide() {
        autoSlideInterval = setInterval(nextSlide, 4000); // Muda a cada 4 segundos
    }
    
    // Função para parar auto-slide
    function stopAutoSlide() {
        clearInterval(autoSlideInterval);
    }
    
    // Event listeners para botões de navegação
    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            nextSlide();
            stopAutoSlide();
            startAutoSlide(); // Reinicia o timer
        });
    }
    
    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            prevSlide();
            stopAutoSlide();
            startAutoSlide(); // Reinicia o timer
        });
    }
    
    // Event listeners para indicadores
    indicators.forEach((indicator, index) => {
        indicator.addEventListener('click', () => {
            goToSlide(index);
            stopAutoSlide();
            startAutoSlide(); // Reinicia o timer
        });
    });
    
    // Pausar auto-slide quando mouse estiver sobre o carrossel
    const carousel = document.querySelector('.testimonials__carousel');
    if (carousel) {
        carousel.addEventListener('mouseenter', stopAutoSlide);
        carousel.addEventListener('mouseleave', startAutoSlide);
    }
    
    // Iniciar auto-slide
    startAutoSlide();
    
    // Suporte para touch/swipe em dispositivos móveis
    let startX = 0;
    let endX = 0;
    
    track.addEventListener('touchstart', (e) => {
        startX = e.touches[0].clientX;
        stopAutoSlide();
    });
    
    track.addEventListener('touchend', (e) => {
        endX = e.changedTouches[0].clientX;
        const diff = startX - endX;
        
        if (Math.abs(diff) > 50) { // Mínimo de 50px para considerar swipe
            if (diff > 0) {
                nextSlide();
            } else {
                prevSlide();
            }
        }
        
        startAutoSlide(); // Reinicia o timer
    });
}

// Inicializar carrossel quando DOM estiver carregado
document.addEventListener('DOMContentLoaded', function() {
    initTestimonialsCarousel();
});
