// ===================================
// CHECKOUT JAVASCRIPT
// ===================================

// Get cart from localStorage
let cart = JSON.parse(localStorage.getItem('petlove_cart')) || [];
let currentStep = 1;
let userData = {};

// Initialize checkout
document.addEventListener('DOMContentLoaded', function() {
    loadCart();
    updateCartCount();
    setupPaymentMethodToggle();
    setupRegistrationForm();
    setupCEPLookup();
    setupCardFormatting();
});

// ===================================
// CART FUNCTIONS
// ===================================

function loadCart() {
    const cartItemsContainer = document.getElementById('cartItems');
    const cartEmpty = document.getElementById('cartEmpty');
    const continueBtn = document.getElementById('continueToRegister');
    
    if (cart.length === 0) {
        cartItemsContainer.style.display = 'none';
        cartEmpty.style.display = 'flex';
        continueBtn.disabled = true;
        continueBtn.style.opacity = '0.5';
        continueBtn.style.cursor = 'not-allowed';
        return;
    }
    
    cartItemsContainer.innerHTML = '';
    
    cart.forEach((item, index) => {
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = `
            <div class="cart-item__image">
                <img src="${item.image || '../images/racao.jpg'}" alt="${item.name}">
            </div>
            <div class="cart-item__details">
                <h3 class="cart-item__name">${item.name}</h3>
                <p class="cart-item__price">${item.price}</p>
            </div>
            <div class="cart-item__quantity">
                <button class="cart-item__qty-btn" onclick="updateQuantity(${index}, -1)">-</button>
                <span class="cart-item__qty">${item.quantity || 1}</span>
                <button class="cart-item__qty-btn" onclick="updateQuantity(${index}, 1)">+</button>
            </div>
            <div class="cart-item__total">
                <strong>${formatPrice(parsePrice(item.price) * (item.quantity || 1))}</strong>
            </div>
            <button class="cart-item__remove" onclick="removeFromCart(${index})">🗑️</button>
        `;
        cartItemsContainer.appendChild(cartItem);
    });
    
    updateOrderSummary();
}

function updateQuantity(index, change) {
    if (!cart[index].quantity) {
        cart[index].quantity = 1;
    }
    
    cart[index].quantity += change;
    
    if (cart[index].quantity < 1) {
        cart[index].quantity = 1;
    }
    
    saveCart();
    loadCart();
    updateCartCount();
}

function removeFromCart(index) {
    if (confirm('Deseja remover este item do carrinho?')) {
        cart.splice(index, 1);
        saveCart();
        loadCart();
        updateCartCount();
    }
}

function saveCart() {
    localStorage.setItem('petlove_cart', JSON.stringify(cart));
}

function updateCartCount() {
    const count = cart.reduce((total, item) => total + (item.quantity || 1), 0);
    const countElements = document.querySelectorAll('.header__cart-count, #headerCartCount');
    countElements.forEach(el => {
        if (el) el.textContent = count;
    });
}

function updateOrderSummary() {
    const subtotal = cart.reduce((total, item) => {
        return total + (parsePrice(item.price) * (item.quantity || 1));
    }, 0);
    
    const shipping = subtotal >= 100 ? 0 : 15;
    const total = subtotal + shipping;
    
    document.getElementById('subtotal').textContent = formatPrice(subtotal);
    document.getElementById('shipping').textContent = shipping === 0 ? 'Grátis' : formatPrice(shipping);
    document.getElementById('total').textContent = formatPrice(total);
    
    // Update summary in payment step
    if (document.getElementById('summarySubtotal')) {
        document.getElementById('summarySubtotal').textContent = formatPrice(subtotal);
        document.getElementById('summaryShipping').textContent = shipping === 0 ? 'Grátis' : formatPrice(shipping);
        document.getElementById('summaryTotal').textContent = formatPrice(total);
        
        // Update items list
        const summaryItems = document.getElementById('summaryItems');
        if (summaryItems) {
            summaryItems.innerHTML = cart.map(item => `
                <div class="order-summary__product">
                    <span>${item.name} (${item.quantity || 1}x)</span>
                    <span>${formatPrice(parsePrice(item.price) * (item.quantity || 1))}</span>
                </div>
            `).join('');
        }
    }
}

function parsePrice(priceString) {
    return parseFloat(priceString.replace('R$', '').replace(/\./g, '').replace(',', '.').trim());
}

function formatPrice(value) {
    return `R$ ${value.toFixed(2).replace('.', ',')}`;
}

// ===================================
// STEP NAVIGATION
// ===================================

function goToStep(step) {
    // Hide all steps
    for (let i = 1; i <= 4; i++) {
        const stepElement = document.getElementById(`step${i}`);
        if (stepElement) {
            stepElement.style.display = 'none';
        }
    }
    
    // Show current step
    const currentStepElement = document.getElementById(`step${step}`);
    if (currentStepElement) {
        currentStepElement.style.display = 'block';
    }
    
    // Update progress
    const steps = document.querySelectorAll('.checkout__step');
    steps.forEach((stepEl, index) => {
        if (index < step) {
            stepEl.classList.add('checkout__step--active');
        } else {
            stepEl.classList.remove('checkout__step--active');
        }
    });
    
    currentStep = step;
    
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
    
    // Update order summary if going to payment
    if (step === 3) {
        updateOrderSummary();
    }
}

// ===================================
// REGISTRATION FORM
// ===================================

function setupRegistrationForm() {
    const form = document.getElementById('registrationForm');
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Collect user data
            userData = {
                fullName: document.getElementById('fullName').value,
                cpf: document.getElementById('cpf').value,
                email: document.getElementById('email').value,
                phone: document.getElementById('phone').value,
                address: {
                    cep: document.getElementById('cep').value,
                    street: document.getElementById('street').value,
                    number: document.getElementById('number').value,
                    complement: document.getElementById('complement').value,
                    neighborhood: document.getElementById('neighborhood').value,
                    city: document.getElementById('city').value,
                    state: document.getElementById('state').value
                }
            };
            
            // Go to payment step
            goToStep(3);
        });
    }
}

// ===================================
// CEP LOOKUP
// ===================================

function setupCEPLookup() {
    const cepInput = document.getElementById('cep');
    if (cepInput) {
        cepInput.addEventListener('blur', function() {
            const cep = this.value.replace(/\D/g, '');
            
            if (cep.length === 8) {
                fetch(`https://viacep.com.br/ws/${cep}/json/`)
                    .then(response => response.json())
                    .then(data => {
                        if (!data.erro) {
                            document.getElementById('street').value = data.logradouro;
                            document.getElementById('neighborhood').value = data.bairro;
                            document.getElementById('city').value = data.localidade;
                            document.getElementById('state').value = data.uf;
                            document.getElementById('number').focus();
                        }
                    })
                    .catch(error => console.error('Erro ao buscar CEP:', error));
            }
        });
    }
}

// ===================================
// PAYMENT METHODS
// ===================================

function setupPaymentMethodToggle() {
    const paymentInputs = document.querySelectorAll('input[name="payment"]');
    
    paymentInputs.forEach(input => {
        input.addEventListener('change', function() {
            // Hide all payment contents
            document.querySelectorAll('.payment-method__content').forEach(content => {
                content.classList.remove('payment-method__content--active');
            });
            
            // Show selected payment content
            const selectedContent = document.getElementById(`${this.value}Content`);
            if (selectedContent) {
                selectedContent.classList.add('payment-method__content--active');
            }
        });
    });
}

// ===================================
// CARD FORMATTING
// ===================================

function setupCardFormatting() {
    const cardNumber = document.getElementById('cardNumber');
    const cardExpiry = document.getElementById('cardExpiry');
    const cardCVV = document.getElementById('cardCVV');
    
    if (cardNumber) {
        cardNumber.addEventListener('input', function(e) {
            let value = e.target.value.replace(/\s/g, '');
            let formattedValue = value.match(/.{1,4}/g)?.join(' ') || value;
            e.target.value = formattedValue;
        });
    }
    
    if (cardExpiry) {
        cardExpiry.addEventListener('input', function(e) {
            let value = e.target.value.replace(/\D/g, '');
            if (value.length >= 2) {
                value = value.slice(0, 2) + '/' + value.slice(2, 4);
            }
            e.target.value = value;
        });
    }
    
    if (cardCVV) {
        cardCVV.addEventListener('input', function(e) {
            e.target.value = e.target.value.replace(/\D/g, '');
        });
    }
}

// ===================================
// PAYMENT PROCESSING
// ===================================

function processPayment() {
    const selectedPayment = document.querySelector('input[name="payment"]:checked');
    
    if (!selectedPayment) {
        alert('Por favor, selecione uma forma de pagamento.');
        return;
    }
    
    const paymentMethod = selectedPayment.value;
    
    // Validate credit card if selected
    if (paymentMethod === 'credit-card') {
        const cardNumber = document.getElementById('cardNumber').value;
        const cardName = document.getElementById('cardName').value;
        const cardExpiry = document.getElementById('cardExpiry').value;
        const cardCVV = document.getElementById('cardCVV').value;
        
        if (!cardNumber || !cardName || !cardExpiry || !cardCVV) {
            alert('Por favor, preencha todos os dados do cartão.');
            return;
        }
    }
    
    // Simulate payment processing
    const loadingOverlay = document.createElement('div');
    loadingOverlay.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.7);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10000;
    `;
    loadingOverlay.innerHTML = `
        <div style="background: white; padding: 2rem; border-radius: 1rem; text-align: center;">
            <div style="font-size: 3rem; margin-bottom: 1rem;">⏳</div>
            <p style="font-family: 'Poppins', sans-serif; font-size: 1.2rem; color: #343A40;">
                Processando pagamento...
            </p>
        </div>
    `;
    document.body.appendChild(loadingOverlay);
    
    setTimeout(() => {
        document.body.removeChild(loadingOverlay);
        completeOrder(paymentMethod);
    }, 2000);
}

function completeOrder(paymentMethod) {
    // Generate order number
    const orderNumber = 'PL' + Date.now().toString().slice(-8);
    const orderDate = new Date().toLocaleDateString('pt-BR');
    const total = document.getElementById('total').textContent;
    
    // Update confirmation page
    document.getElementById('orderNumber').textContent = orderNumber;
    document.getElementById('orderDate').textContent = orderDate;
    document.getElementById('orderTotal').textContent = total;
    
    let paymentText = '';
    if (paymentMethod === 'pix') {
        paymentText = 'PIX';
        document.getElementById('pixQRCode').style.display = 'block';
    } else if (paymentMethod === 'boleto') {
        paymentText = 'Boleto Bancário';
        document.getElementById('boletoDownload').style.display = 'block';
        const expiryDate = new Date();
        expiryDate.setDate(expiryDate.getDate() + 3);
        document.getElementById('boletoExpiry').textContent = expiryDate.toLocaleDateString('pt-BR');
    } else {
        paymentText = 'Cartão de Crédito';
        const installments = document.getElementById('installments').value;
        paymentText += ` (${installments}x)`;
    }
    
    document.getElementById('orderPayment').textContent = paymentText;
    
    // Clear cart
    cart = [];
    saveCart();
    updateCartCount();
    
    // Go to confirmation step
    goToStep(4);
}

// ===================================
// UTILITY FUNCTIONS
// ===================================

function copyPixCode() {
    const pixCode = document.getElementById('pixCode');
    pixCode.select();
    document.execCommand('copy');
    alert('Código PIX copiado!');
}

function downloadBoleto() {
    alert('Em um sistema real, o boleto seria baixado aqui. Por enquanto, esta é uma simulação.');
}

// Make functions global
window.goToStep = goToStep;
window.updateQuantity = updateQuantity;
window.removeFromCart = removeFromCart;
window.processPayment = processPayment;
window.copyPixCode = copyPixCode;
window.downloadBoleto = downloadBoleto;
