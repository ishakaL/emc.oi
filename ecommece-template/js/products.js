// Sample product data
const products = [
    {
        id: 1,
        name: "Wireless Bluetooth Headphones",
        price: 99.99,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop",
        category: "Electronics",
        rating: 4.5,
        description: "High-quality wireless headphones with noise cancellation."
    },
    {
        id: 2,
        name: "Smart Watch Series 5",
        price: 299.99,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop",
        category: "Electronics",
        rating: 4.8,
        description: "Advanced smartwatch with health monitoring features."
    },
    {
        id: 3,
        name: "Cotton T-Shirt",
        price: 29.99,
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=400&fit=crop",
        category: "Clothing",
        rating: 4.3,
        description: "Comfortable cotton t-shirt available in multiple colors."
    },
    {
        id: 4,
        name: "Ceramic Coffee Mug",
        price: 19.99,
        image: "https://images.unsplash.com/photo-1514228742587-6b1558fcf93a?w=400&h=400&fit=crop",
        category: "Home",
        rating: 4.6,
        description: "Beautiful ceramic mug perfect for your morning coffee."
    },
    {
        id: 5,
        name: "Laptop Backpack",
        price: 49.99,
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=400&fit=crop",
        category: "Accessories",
        rating: 4.4,
        description: "Durable laptop backpack with multiple compartments."
    },
    {
        id: 6,
        name: "Fitness Tracker",
        price: 79.99,
        image: "https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=400&h=400&fit=crop",
        category: "Electronics",
        rating: 4.2,
        description: "Track your fitness goals with this advanced activity tracker."
    }
];

// Render products on page load
document.addEventListener('DOMContentLoaded', function() {
    renderProducts();
});

function renderProducts(filteredProducts = products) {
    const productsGrid = document.getElementById('products-grid');
    const featuredSection = document.querySelector('#featured .grid');
    
    if (productsGrid) {
        productsGrid.innerHTML = filteredProducts.map(product => createProductCard(product)).join('');
    }
    
    if (featuredSection) {
        // Show only 4 featured products on home page
        const featuredProducts = products.slice(0, 4);
        featuredSection.innerHTML = featuredProducts.map(product => createProductCard(product)).join('');
    }
}

function createProductCard(product) {
    return `
        <div class="bg-white rounded-lg shadow-sm hover:shadow-md transition duration-200">
            <img src="${product.image}" alt="${product.name}" class="w-full h-48 object-cover rounded-t-lg">
            <div class="p-4">
                <h3 class="font-semibold text-lg mb-2">${product.name}</h3>
                <div class="flex items-center mb-2">
                    ${renderStars(product.rating)}
                    <span class="text-sm text-gray-600 ml-2">${product.rating}</span>
                </div>
                <p class="text-2xl font-bold text-primary mb-4">${formatCurrency(product.price)}</p>
                <div class="flex space-x-2">
                    <button onclick="addToCart(${product.id})" class="flex-1 bg-primary text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition duration-200">
                        Add to Cart
                    </button>
                    <a href="product-details.html?id=${product.id}" class="bg-gray-200 text-gray-700 py-2 px-4 rounded-lg hover:bg-gray-300 transition duration-200">
                        View
                    </a>
                </div>
            </div>
        </div>
    `;
}

function renderStars(rating) {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    let stars = '';
    
    for (let i = 0; i < fullStars; i++) {
        stars += '<span class="text-yellow-400">★</span>';
    }
    
    if (hasHalfStar) {
        stars += '<span class="text-yellow-400">★</span>';
    }
    
    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
        stars += '<span class="text-gray-300">★</span>';
    }
    
    return stars;
}

function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (product) {
        cart.addItem(product);
    }
}

// Filter and search functionality
function filterProducts(category, priceRange, sortBy) {
    let filtered = [...products];
    
    if (category && category !== 'all') {
        filtered = filtered.filter(product => product.category === category);
    }
    
    if (priceRange) {
        filtered = filtered.filter(product => product.price <= priceRange);
    }
    
    // Sort products
    switch(sortBy) {
        case 'price-low':
            filtered.sort((a, b) => a.price - b.price);
            break;
        case 'price-high':
            filtered.sort((a, b) => b.price - a.price);
            break;
        case 'rating':
            filtered.sort((a, b) => b.rating - a.rating);
            break;
        default:
            // Newest first (by ID)
            filtered.sort((a, b) => b.id - a.id);
    }
    
    renderProducts(filtered);
}