const products = {
    gorras: [
        { id: 'g1', name: 'Gorra Performance Pro', price: 499.00, img: 'categorias/Gorras/WhatsApp Image 2026-06-27 at 9.47.07 AM.jpeg' },
        { id: 'g2', name: 'Gorra Training Elite', price: 549.00, img: 'categorias/Gorras/WhatsApp Image 2026-06-27 at 9.47.08 AM (1).jpeg' },
        { id: 'g3', name: 'Gorra Run Tech', price: 459.00, img: 'categorias/Gorras/WhatsApp Image 2026-06-27 at 9.47.08 AM (2).jpeg' },
        { id: 'g4', name: 'Gorra Classic Sport', price: 399.00, img: 'categorias/Gorras/WhatsApp Image 2026-06-27 at 9.47.08 AM.jpeg' }
    ],
    playeras: [
        { id: 'p1', name: 'Playera DryFit Alpha', price: 699.00, img: 'categorias/Playeras/WhatsApp Image 2026-06-27 at 9.43.49 AM (1).jpeg' },
        { id: 'p2', name: 'Playera Compresión Zero', price: 899.00, img: 'categorias/Playeras/WhatsApp Image 2026-06-27 at 9.43.49 AM.jpeg' },
        { id: 'p3', name: 'Playera Training Core', price: 599.00, img: 'categorias/Playeras/WhatsApp Image 2026-06-27 at 9.43.50 AM (1).jpeg' },
        { id: 'p4', name: 'Playera Gym Rat', price: 649.00, img: 'categorias/Playeras/WhatsApp Image 2026-06-27 at 9.43.50 AM (2).jpeg' },
        { id: 'p5', name: 'Playera Aero Run', price: 749.00, img: 'categorias/Playeras/WhatsApp Image 2026-06-27 at 9.43.50 AM (3).jpeg' },
        { id: 'p6', name: 'Playera Lift Heavy', price: 599.00, img: 'categorias/Playeras/WhatsApp Image 2026-06-27 at 9.43.50 AM.jpeg' }
    ],
    tenis: [
        { id: 't1', name: 'Tenis Zoom Velocity', price: 2499.00, img: 'categorias/Tenis/WhatsApp Image 2026-06-27 at 9.48.37 AM.jpeg' },
        { id: 't2', name: 'Tenis Boost Trainer', price: 2899.00, img: 'categorias/Tenis/WhatsApp Image 2026-06-27 at 9.48.38 AM (1).jpeg' },
        { id: 't3', name: 'Tenis PowerLift Pro', price: 3199.00, img: 'categorias/Tenis/WhatsApp Image 2026-06-27 at 9.48.38 AM (2).jpeg' },
        { id: 't4', name: 'Tenis Court Master', price: 2199.00, img: 'categorias/Tenis/WhatsApp Image 2026-06-27 at 9.48.38 AM.jpeg' }
    ]
};

const sizes = {
    gorras: ['Unitalla'],
    playeras: ['S', 'M', 'L', 'XL'],
    tenis: ['25', '26', '27', '28', '29']
};

let cart = [];
let currentProductToSelect = null;
let currentCategoryToSelect = null;

const formatMoney = (amount) => {
    return new Intl.NumberFormat('es-MX', { style: 'currency', currency: 'MXN' }).format(amount);
};

// Render Products
const renderProducts = () => {
    ['gorras', 'playeras', 'tenis'].forEach(category => {
        const container = document.getElementById(`${category}-grid`);
        products[category].forEach(product => {
            const card = document.createElement('div');
            card.className = 'product-card';
            card.innerHTML = `
                <div class="product-image-container">
                    <img src="${product.img}" alt="${product.name}" class="product-image" loading="lazy">
                </div>
                <div class="product-info">
                    <h4 class="product-title">${product.name}</h4>
                    <div class="product-price">${formatMoney(product.price)}</div>
                    <button class="btn btn-add" onclick="openSizeModal('${category}', '${product.id}')">
                        AGREGAR AL CARRITO
                    </button>
                </div>
            `;
            container.appendChild(card);
        });
    });
};

// UI Elements
const cartIcon = document.getElementById('cart-icon');
const cartOverlay = document.getElementById('cart-overlay');
const cartSidebar = document.getElementById('cart-sidebar');
const closeCartBtn = document.getElementById('close-cart');
const modalOverlay = document.getElementById('modal-overlay');
const productModal = document.getElementById('product-modal');
const closeModalBtn = document.getElementById('close-modal');
const modalContent = document.getElementById('modal-content');
const cartItemsContainer = document.getElementById('cart-items');
const cartTotalEl = document.getElementById('cart-total-price');
const cartCountEl = document.getElementById('cart-count');

// Toggle Cart
const toggleCart = () => {
    cartSidebar.classList.toggle('active');
    cartOverlay.classList.toggle('active');
    updateCartUI();
};

cartIcon.addEventListener('click', toggleCart);
closeCartBtn.addEventListener('click', toggleCart);
cartOverlay.addEventListener('click', toggleCart);

// Toggle Modal
const toggleModal = () => {
    productModal.classList.toggle('active');
    modalOverlay.classList.toggle('active');
};

closeModalBtn.addEventListener('click', toggleModal);
modalOverlay.addEventListener('click', toggleModal);

// Open Size Modal
window.openSizeModal = (category, productId) => {
    currentCategoryToSelect = category;
    currentProductToSelect = products[category].find(p => p.id === productId);
    
    const availableSizes = sizes[category];
    
    modalContent.innerHTML = `
        <h3 class="modal-title">Selecciona tu Talla</h3>
        <p style="margin-bottom: 1rem; color: var(--text-muted);">${currentProductToSelect.name}</p>
        <div class="size-selector">
            ${availableSizes.map(size => `<button class="size-btn" data-size="${size}">${size}</button>`).join('')}
        </div>
        <button class="btn btn-primary" id="confirm-add-btn" style="width: 100%; opacity: 0.5; pointer-events: none;">CONFIRMAR Y AGREGAR</button>
    `;
    
    toggleModal();
    
    let selectedSize = null;
    const sizeBtns = modalContent.querySelectorAll('.size-btn');
    const confirmBtn = document.getElementById('confirm-add-btn');
    
    sizeBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            sizeBtns.forEach(b => b.classList.remove('selected'));
            btn.classList.add('selected');
            selectedSize = btn.dataset.size;
            confirmBtn.style.opacity = '1';
            confirmBtn.style.pointerEvents = 'all';
        });
    });
    
    // Auto select if only one size (e.g. Gorras)
    if (availableSizes.length === 1) {
        sizeBtns[0].click();
    }
    
    confirmBtn.addEventListener('click', () => {
        if (selectedSize) {
            addToCart(currentProductToSelect, selectedSize);
            toggleModal();
            cartSidebar.classList.add('active');
            cartOverlay.classList.add('active');
        }
    });
};

// Add to Cart
const addToCart = (product, size) => {
    const existingItem = cart.find(item => item.id === product.id && item.size === size);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, size, quantity: 1 });
    }
    
    updateCartUI();
};

// Update Cart Qty
window.updateQuantity = (index, delta) => {
    cart[index].quantity += delta;
    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }
    updateCartUI();
};

// Remove from Cart
window.removeFromCart = (index) => {
    cart.splice(index, 1);
    updateCartUI();
};

// Update Cart UI
const updateCartUI = () => {
    cartItemsContainer.innerHTML = '';
    let total = 0;
    let count = 0;
    
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p style="text-align: center; color: var(--text-muted); margin-top: 2rem;">Tu carrito está vacío.</p>';
    } else {
        cart.forEach((item, index) => {
            total += item.price * item.quantity;
            count += item.quantity;
            
            const cartItem = document.createElement('div');
            cartItem.className = 'cart-item';
            cartItem.innerHTML = `
                <img src="${item.img}" alt="${item.name}" class="cart-item-img">
                <div class="cart-item-details">
                    <div>
                        <div class="cart-item-title">${item.name}</div>
                        <div class="cart-item-meta">Talla: ${item.size}</div>
                    </div>
                    <div class="cart-item-controls">
                        <div class="qty-control">
                            <button class="qty-btn" onclick="updateQuantity(${index}, -1)">-</button>
                            <span>${item.quantity}</span>
                            <button class="qty-btn" onclick="updateQuantity(${index}, 1)">+</button>
                        </div>
                        <div class="cart-item-price">${formatMoney(item.price * item.quantity)}</div>
                    </div>
                    <button class="remove-item" onclick="removeFromCart(${index})">Eliminar</button>
                </div>
            `;
            cartItemsContainer.appendChild(cartItem);
        });
    }
    
    cartTotalEl.textContent = formatMoney(total);
    cartCountEl.textContent = count;
};

// Init
document.addEventListener('DOMContentLoaded', () => {
    renderProducts();
});
