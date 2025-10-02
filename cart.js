let cart = JSON.parse(localStorage.getItem('cart')) || [];

// Add product to cart
function addToCart(product, quantity) {
    const existing = cart.find(item => item.id === product.id);
    if (existing) {
        existing.quantity += quantity;
    } else {
        cart.push({ ...product, quantity });
    }
    saveCart();
    updateCartBadge();
}

// Save cart to localStorage
function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

// Update badge counter everywhere
function updateCartBadge() {
    const badge = document.querySelector('.cart-badge');
    if (!badge) return;
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    badge.textContent = count;
    badge.style.display = count > 0 ? 'inline-block' : 'none';
}

// -------- CART PAGE ONLY --------
function renderCartPage() {
    const container = document.querySelector('.cart-items');
    const emptyMsg = document.querySelector('.cart-content');
    if (!container) return; // Only run on cart.html

    if (cart.length === 0) {
        emptyMsg.style.display = 'block';
        container.innerHTML = '';
        return;
    }

    emptyMsg.style.display = 'none';
    container.innerHTML = cart.map((item, index) => `
        <div class="cartHeader">
            <h1>Shopping Cart</h1>
            <div>
                <button class="cartBackBtn"><a href="gallery.html"><i class="fa-solid fa-arrow-left"></i>Continue Shopping</a></button>
            </div>
        </div>
        <div class="cart-item">
            <div class="cart-item-detail">
                <div>
                    <img src="${item.image}" alt="${item.name}">
                </div>
                <div class="details">
                    <h4>${item.name}</h4>
                    <div class="qty-controls">
                        <button class="qty-btn minus" data-index="${index}">-</button>
                        <span class="qty">${item.quantity}</span>
                        <button class="qty-btn plus" data-index="${index}">+</button>
                    </div>
                    <p>₦${item.price.toLocaleString()}</p>
                </div>
            </div>
            <div class="totalCon">
                <p class="item-total">₦${(item.price * item.quantity).toLocaleString()}</p>
                <button class="delete-item" data-index="${index}"><i class="fa-solid fa-trash"></i></button>
            </div>
        </div>
    `).join('');

    const total = cart.reduce((sum, i) => sum + i.price * i.quantity, 0);
    container.innerHTML += `
        <div class="cart-footer">
            <button class="clear-cart">Clear Cart</button>
            <h3>Total: ₦${total.toLocaleString()}</h3>
        </div>
    `;

    container.innerHTML += `
        <div class="checkOutBtnCon">
            <button class="checkOutBtn">Proceed to Checkout</button>
        </div>
        <div class="benefitCon">
            <h3>Order Benefits</h3>
            <div class="BenefitCon">
                <div class="beneftItems">
                    <h4>Free Shipping</h4>
                    <p>
                        On orders above ₦50,000
                    </p>
                </div>
                <div class="beneftItems">
                    <h4>Secure Payments</h4>
                    <p>
                        100% secure transactions
                    </p>
                </div>
                <div class="beneftItems">
                    <h4>Easy Returns</h4>
                    <p>
                        30-day return policy
                    </p>
                </div>
            </div>
        </div>
    `;
}

// Quantity & delete actions
document.addEventListener('click', e => {
    if (e.target.classList.contains('qty-btn')) {
        const idx = +e.target.dataset.index;
        if (e.target.classList.contains('plus')) cart[idx].quantity++;
        if (e.target.classList.contains('minus') && cart[idx].quantity > 1) cart[idx].quantity--;
        saveCart();
        renderCartPage();
        updateCartBadge();
    }

    const deleteButton = e.target.closest('.delete-item'); 
    
    if (deleteButton) {
        const idx = +deleteButton.dataset.index; 
        
        cart.splice(idx, 1);
        saveCart();
        renderCartPage();
        updateCartBadge();
        

        e.preventDefault(); 
    }

    if (e.target.classList.contains('clear-cart')) {
        cart = [];
        saveCart();
        renderCartPage();
        updateCartBadge();
    }
});

// Initialize badge and cart page
document.addEventListener('DOMContentLoaded', () => {
    updateCartBadge();
    renderCartPage();
});
