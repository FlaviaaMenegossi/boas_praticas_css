function formatPrice(e){return e.toLocaleString("pt-BR",{style:"currency",currency:"BRL"})}function validateEmail(e){return/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e)}function debounce(o,a,r){let c;return function(){let e=this,t=arguments;var n=r&&!c;clearTimeout(c),c=setTimeout(function(){c=null,r||o.apply(e,t)},a),n&&o.apply(e,t)}}function openAdoptionForm(e){window.location.href="adocao-contato.html?pet="+encodeURIComponent(e)}function initTestimonialsCarousel(){let r=document.getElementById("testimonialsTrack");var c=document.getElementById("prevBtn"),i=document.getElementById("nextBtn");let s=document.querySelectorAll(".testimonials__indicator");if(r){let n=0,e=document.querySelectorAll(".testimonial-slide").length,t;i&&i.addEventListener("click",()=>{d(),f(),m()}),c&&c.addEventListener("click",()=>{u(),f(),m()}),s.forEach((e,t)=>{e.addEventListener("click",()=>{l(t),f(),m()})});i=document.querySelector(".testimonials__carousel");i&&(i.addEventListener("mouseenter",f),i.addEventListener("mouseleave",m)),m();let o=0,a;function l(e){e=100*-(n=e);r.style.transform=`translateX(${e}%)`,s.forEach((e,t)=>{e.classList.toggle("testimonials__indicator--active",t===n)})}function d(){l(n=(n+1)%e)}function u(){l(n=(n-1+e)%e)}function m(){t=setInterval(d,4e3)}function f(){clearInterval(t)}r.addEventListener("touchstart",e=>{o=e.touches[0].clientX,f()}),r.addEventListener("touchend",e=>{a=e.changedTouches[0].clientX;e=o-a;50<Math.abs(e)&&(0<e?d:u)(),m()})}}document.addEventListener("DOMContentLoaded",function(){let c=[],n=0;var e=document.querySelector(".header__cart-btn");let o=document.querySelector(".header__cart-count");var t=document.querySelectorAll(".product-card__btn"),a=document.querySelector(".hero__cta-btn"),r=document.querySelectorAll(".header__nav-link");function i(e,t){c.push({name:e,price:t,id:Date.now()}),n++,o.textContent=n,o.style.transform="scale(1.3)",setTimeout(()=>{o.style.transform="scale(1)"},200),s(e+" adicionado ao carrinho!","success")}function s(e,t="info"){let n=document.createElement("div");n.className="notification notification--"+t,n.innerHTML=`
            <div class="notification__content">
                <span class="notification__icon">${"success"===t?"✅":"ℹ️"}</span>
                <span class="notification__message">${e}</span>
            </div>
        `,n.style.cssText=`
            position: fixed;
            top: 20px;
            right: 20px;
            background: ${"success"===t?"#A8E6CF":"#4ECDC4"};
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
        `,document.body.appendChild(n),setTimeout(()=>{n.style.transform="translateX(0)"},100),setTimeout(()=>{n.style.transform="translateX(100%)",setTimeout(()=>{document.body.removeChild(n)},300)},3e3)}function l(){document.querySelectorAll(".product-card").forEach(e=>{e.getBoundingClientRect().top<window.innerHeight-150&&e.classList.add("animate")})}t.forEach(e=>{e.addEventListener("click",function(e){e.preventDefault();e=this.closest(".product-card");i(e.querySelector(".product-card__title").textContent,e.querySelector(".product-card__price-current").textContent),this.style.transform="scale(0.95)",setTimeout(()=>{this.style.transform="scale(1)"},150)})}),a&&a.addEventListener("click",function(e){e.preventDefault();e=document.querySelector("#produtos");e&&e.scrollIntoView({behavior:"smooth",block:"start"})}),r.forEach(e=>{e.addEventListener("click",function(e){var t=this.getAttribute("href");t.startsWith("#")&&(e.preventDefault(),e=document.querySelector(t))&&e.scrollIntoView({behavior:"smooth",block:"start"})})}),e&&e.addEventListener("click",function(e){e.preventDefault();{let e=document.createElement("div"),t=(e.className="cart-modal",e.innerHTML=`
            <div class="cart-modal__overlay">
                <div class="cart-modal__content">
                    <div class="cart-modal__header">
                        <h3 class="cart-modal__title">🛒 Seu Carrinho</h3>
                        <button class="cart-modal__close">&times;</button>
                    </div>
                    <div class="cart-modal__body">
                        ${0===c.length?'<p class="cart-modal__empty">Seu carrinho está vazio 😢</p>':c.map(e=>`
                                <div class="cart-modal__item">
                                    <span class="cart-modal__item-name">${e.name}</span>
                                    <span class="cart-modal__item-price">${e.price}</span>
                                </div>
                            `).join("")}
                    </div>
                    <div class="cart-modal__footer">
                        <button class="cart-modal__checkout" ${0===c.length?"disabled":""}>
                            Finalizar Compra
                        </button>
                    </div>
                </div>
            </div>
        `,e.style.cssText=`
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
        `,e.querySelector(".cart-modal__overlay")),n=(t.style.cssText=`
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.5);
            backdrop-filter: blur(5px);
        `,e.querySelector(".cart-modal__content")),o=(n.style.cssText=`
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
        `,document.body.appendChild(e),setTimeout(()=>{e.style.opacity="1",n.style.transform="scale(1)"},100),e.querySelector(".cart-modal__close")),a=e.querySelector(".cart-modal__checkout");function r(){e.style.opacity="0",n.style.transform="scale(0.9)",setTimeout(()=>{document.body.removeChild(e)},300)}o.addEventListener("click",r),t.addEventListener("click",r),a&&!a.disabled&&a.addEventListener("click",function(){s("Redirecionando para o checkout...","success"),r()})}}),l(),window.addEventListener("scroll",l),window.addEventListener("scroll",function(){var e=window.pageYOffset,t=document.querySelector(".hero");t&&(t.style.transform=`translateY(${-.5*e}px)`)}),document.querySelectorAll(".product-card").forEach(e=>{e.addEventListener("mouseenter",function(){this.style.transform="translateY(-10px) scale(1.02)"}),e.addEventListener("mouseleave",function(){this.style.transform="translateY(0) scale(1)"})}),console.log("🐾 PetLove E-commerce carregado com sucesso!"),s("Bem-vindo ao PetLove! 🐾","success")}),window.openAdoptionForm=openAdoptionForm,document.addEventListener("DOMContentLoaded",function(){initTestimonialsCarousel()});