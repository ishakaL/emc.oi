class Cart {
    constructor() {
        this.items = this.getCartFromStorage();
    }

    getCartFromStorage() {
        const cart = localStorage.getItem('cart');
        return cart ? JSON.parse(cart) : [];
    }

    saveCartToStorage() {
        localStorage.setItem('cart', JSON.stringify(this.items));
    }

    addItem(product, quantity = 1) {
        const existingItem = this.items.find(item => item.id === product.id);
        
        if (existingItem) {
            existingItem.quantity += quantity;
        } else {
            this.items.push({
                ...product,
                quantity: quantity
            });
        }
        
        this.saveCartToStorage();
        this.updateCartUI();
        showNotification('Product added to cart!');
    }

    removeItem(productId) {
        this.items = this.items.filter(item => item.id !== productId);
        this.saveCartToStorage();
        this.updateCartUI();
    }

    updateQuantity(productId, quantity) {
        const item = this.items.find(item => item.id === productId);
        if (item) {
            if (quantity <= 0) {
                this.removeItem(productId);
            } else {
                item.quantity = quantity;
                this.saveCartToStorage();
                this.updateCartUI();
            }
        }
    }

    getTotalItems() {
        return this.items.reduce((total, item) => total + item.quantity, 0);
    }

    getTotalPrice() {
        return this.items.reduce((total, item) => total + (item.price * item.quantity), 0);
    }

    clearCart() {
        this.items = [];
        this.saveCartToStorage();
        this.updateCartUI();
    }

    updateCartUI() {
        // Update cart count in navbar
        const cartCount = document.getElementById('cart-count');
        if (cartCount) {
            const totalItems = this.getTotalItems();
            if (totalItems > 0) {
                cartCount.textContent = totalItems;
                cartCount.classList.remove('hidden');
            } else {
                cartCount.classList.add('hidden');
            }
        }

        // Update cart page if we're on it
        if (window.location.pathname.includes('cart.html')) {
            this.renderCartPage();
        }
    }

    renderCartPage() {
        const cartItemsContainer = document.getElementById('cart-items');
        const cartTotalElement = document.getElementById('cart-total');
        const emptyCartMessage = document.getElementById('empty-cart');
        const cartContent = document.getElementById('cart-content');

        if (!cartItemsContainer) return;

        if (this.items.length === 0) {
            emptyCartMessage.classList.remove('hidden');
            cartContent.classList.add('hidden');
            return;
        }

        emptyCartMessage.classList.add('hidden');
        cartContent.classList.remove('hidden');

        cartItemsContainer.innerHTML = this.items.map(item => `
            <div class="flex flex-col sm:flex-row items-center border-b border-gray-200 py-6">
                <img src="${item.image}" alt="${item.name}" class="w-20 h-20 object-cover rounded-lg">
                <div class="flex-1 px-4">
                    <h3 class="font-semibold text-lg">${item.name}</h3>
                    <p class="text-gray-600">${formatCurrency(item.price)}</p>
                </div>
                <div class="flex items-center space-x-2 mt-4 sm:mt-0">
                    <button onclick="cart.updateQuantity(${item.id}, ${item.quantity - 1})" class="bg-gray-200 rounded-full w-8 h-8 flex items-center justify-center">-</button>
                    <span class="mx-2">${item.quantity}</span>
                    <button onclick="cart.updateQuantity(${item.id}, ${item.quantity + 1})" class="bg-gray-200 rounded-full w-8 h-8 flex items-center justify-center">+</button>
                </div>
                <div class="text-right ml-4">
                    <p class="font-semibold">${formatCurrency(item.price * item.quantity)}</p>
                    <button onclick="cart.removeItem(${item.id})" class="text-red-500 hover:text-red-700 mt-2">Remove</button>
                </div>
            </div>
        `).join('');

        if (cartTotalElement) {
            cartTotalElement.textContent = formatCurrency(this.getTotalPrice());
        }
    }
}

// Initialize cart
const cart = new Cart();

// Update cart count on page load
function updateCartCount() {
    cart.updateCartUI();
}