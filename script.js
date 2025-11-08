// Données des produits
const products = [
    {
        id: 1,
        name: "Protection Jour Premium",
        description: "Protection discrète et confortable pour la journée, ultra-absorbante",
        price: 19.99,
        image: "🛡️",
        sizes: ["Taille S", "Taille M", "Taille L", "Taille XL"]
    },
    {
        id: 2,
        name: "Pack Économique Mensuel",
        description: "Pack de 3 paquets - Économisez 15% sur votre approvisionnement mensuel",
        price: 49.99,
        image: "📦",
        sizes: ["Taille S", "Taille M", "Taille L", "Taille XL"]
    },
    {
        id: 3,
        name: "Protection Nuit Plus",
        description: "Absorption renforcée pour une protection toute la nuit, confort maximal",
        price: 24.99,
        image: "🌙",
        sizes: ["Taille M", "Taille L", "Taille XL"]
    },
    {
        id: 4,
        name: "Protection Active Sport",
        description: "Conçue pour rester en place pendant vos activités, ultra-discrète",
        price: 22.99,
        image: "🏃",
        sizes: ["Taille S", "Taille M", "Taille L", "Taille XL"]
    }
];

// État du panier
let cart = [];

// Initialisation
document.addEventListener('DOMContentLoaded', function() {
    loadProducts();
    loadCart();
    initializeEventListeners();
});

// Charger les produits
function loadProducts() {
    const productsGrid = document.getElementById('productsGrid');
    
    products.forEach(product => {
        const productCard = createProductCard(product);
        productsGrid.appendChild(productCard);
    });
}

// Créer une carte produit
function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';
    
    card.innerHTML = `
        <div class="product-image">${product.image}</div>
        <div class="product-info">
            <h3>${product.name}</h3>
            <p>${product.description}</p>
            <div class="product-price">${product.price.toFixed(2)} €</div>
            <div class="product-sizes" id="sizes-${product.id}">
                ${product.sizes.map((size, index) => `
                    <span class="size-option ${index === 0 ? 'active' : ''}" data-size="${size}">
                        ${size.split(' ')[1]}
                    </span>
                `).join('')}
            </div>
            <button class="btn btn-secondary" onclick="addToCart(${product.id})">
                Ajouter au panier
            </button>
        </div>
    `;
    
    // Gestion de la sélection de taille
    const sizeOptions = card.querySelectorAll('.size-option');
    sizeOptions.forEach(option => {
        option.addEventListener('click', function() {
            sizeOptions.forEach(opt => opt.classList.remove('active'));
            this.classList.add('active');
        });
    });
    
    return card;
}

// Ajouter au panier
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const sizeContainer = document.getElementById(`sizes-${productId}`);
    const activeSize = sizeContainer.querySelector('.size-option.active');
    const selectedSize = activeSize ? activeSize.dataset.size : product.sizes[0];
    
    const cartItem = {
        id: Date.now(),
        productId: product.id,
        name: product.name,
        price: product.price,
        size: selectedSize,
        image: product.image
    };
    
    cart.push(cartItem);
    saveCart();
    updateCart();
    showNotification('Produit ajouté au panier !');
}

// Retirer du panier
function removeFromCart(itemId) {
    cart = cart.filter(item => item.id !== itemId);
    saveCart();
    updateCart();
}

// Mettre à jour l'affichage du panier
function updateCart() {
    const cartCount = document.getElementById('cartCount');
    const cartItems = document.getElementById('cartItems');
    const cartTotal = document.getElementById('cartTotal');
    
    cartCount.textContent = cart.length;
    
    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="empty-cart">
                <div style="font-size: 3rem;">🛒</div>
                <p>Votre panier est vide</p>
            </div>
        `;
    } else {
        cartItems.innerHTML = cart.map(item => `
            <div class="cart-item">
                <div class="cart-item-image">${item.image}</div>
                <div class="cart-item-info">
                    <h4>${item.name}</h4>
                    <p>${item.size}</p>
                </div>
                <div class="cart-item-price">${item.price.toFixed(2)} €</div>
                <button class="cart-item-remove" onclick="removeFromCart(${item.id})">
                    ✕
                </button>
            </div>
        `).join('');
    }
    
    const total = cart.reduce((sum, item) => sum + item.price, 0);
    cartTotal.textContent = `${total.toFixed(2)} €`;
}

// Sauvegarder le panier
function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

// Charger le panier
function loadCart() {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
        updateCart();
    }
}

// Initialiser les écouteurs d'événements
function initializeEventListeners() {
    const cartIcon = document.getElementById('cartIcon');
    const cartSidebar = document.getElementById('cartSidebar');
    const cartOverlay = document.getElementById('cartOverlay');
    const closeCart = document.getElementById('closeCart');
    const checkoutBtn = document.getElementById('checkoutBtn');
    const contactForm = document.getElementById('contactForm');
    
    // Ouvrir le panier
    cartIcon.addEventListener('click', function() {
        cartSidebar.classList.add('open');
        cartOverlay.classList.add('active');
    });
    
    // Fermer le panier
    closeCart.addEventListener('click', closeCartSidebar);
    cartOverlay.addEventListener('click', closeCartSidebar);
    
    // Commander
    checkoutBtn.addEventListener('click', function() {
        if (cart.length === 0) {
            showNotification('Votre panier est vide !', 'error');
            return;
        }
        
        const total = cart.reduce((sum, item) => sum + item.price, 0);
        alert(`Merci pour votre commande !\n\nMontant total : ${total.toFixed(2)} €\n\nVous allez être redirigé vers la page de paiement.\n\n(Fonctionnalité de paiement à ajouter avec Stripe)`);
        
        // Vider le panier après commande
        cart = [];
        saveCart();
        updateCart();
        closeCartSidebar();
    });
    
    // Formulaire de contact
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        showNotification('Message envoyé ! Nous vous répondrons dans les plus brefs délais.');
        contactForm.reset();
    });
    
    // Navigation fluide
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Fermer le panier
function closeCartSidebar() {
    const cartSidebar = document.getElementById('cartSidebar');
    const cartOverlay = document.getElementById('cartOverlay');
    cartSidebar.classList.remove('open');
    cartOverlay.classList.remove('active');
}

// Afficher une notification
function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#2ecc71' : '#e74c3c'};
        color: white;
        padding: 15px 25px;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        z-index: 3000;
        animation: slideIn 0.3s ease;
        font-weight: 500;
    `;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Animations CSS
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);
