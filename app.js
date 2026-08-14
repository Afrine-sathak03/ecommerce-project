// ========================================
// ShopEase E-Commerce Application
// ========================================

// Product Data
const products = [
    {
        id: 1,
        name: "Wireless Headphones",
        category: "electronics",
        price: 2499,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80",
        description: "Comfortable wireless headphones with excellent sound quality."
    },
    {
        id: 2,
        name: "Smart Watch",
        category: "electronics",
        price: 3999,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80",
        description: "Modern smartwatch for fitness, notifications and daily activities."
    },
    {
        id: 3,
        name: "Running Shoes",
        category: "clothing",
        price: 2999,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80",
        description: "Lightweight running shoes designed for everyday comfort."
    },
    {
        id: 4,
        name: "Classic T-Shirt",
        category: "clothing",
        price: 999,
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=800&q=80",
        description: "Simple and comfortable cotton t-shirt for everyday wear."
    },
    {
        id: 5,
        name: "Leather Backpack",
        category: "accessories",
        price: 1899,
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=80",
        description: "Stylish backpack suitable for college, work and travel."
    },
    {
        id: 6,
        name: "Sunglasses",
        category: "accessories",
        price: 799,
        image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=800&q=80",
        description: "Trendy sunglasses with a comfortable lightweight frame."
    },
    {
        id: 7,
        name: "Bluetooth Speaker",
        category: "electronics",
        price: 1599,
        image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=800&q=80",
        description: "Portable Bluetooth speaker with powerful sound."
    },
    {
        id: 8,
        name: "Denim Jacket",
        category: "clothing",
        price: 2299,
        image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=800&q=80",
        description: "Classic denim jacket with a stylish modern fit."
    }
];


// ========================================
// Application State
// ========================================

let cart = JSON.parse(localStorage.getItem("shopEaseCart")) || [];


// ========================================
// DOM Elements
// ========================================

const productGrid = document.getElementById("productGrid");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");

const cartCount = document.getElementById("cartCount");
const cartItems = document.getElementById("cartItems");
const cartSummary = document.getElementById("cartSummary");

const productDetails = document.getElementById("productDetails");

const navLinks = document.getElementById("navLinks");
const menuToggle = document.getElementById("menuToggle");


// ========================================
// Format Currency
// ========================================

function formatPrice(price) {
    return `₹${price.toLocaleString("en-IN")}`;
}


// ========================================
// Display Products
// ========================================

function displayProducts(productList = products) {

    if (!productGrid) return;

    if (productList.length === 0) {

        productGrid.innerHTML = `
            <div class="empty-cart">
                <h2>No Products Found</h2>
                <p>Try another search or category.</p>
            </div>
        `;

        return;
    }

    productGrid.innerHTML = productList.map(product => {

        return `
            <article class="product-card">

                <img
                    src="${product.image}"
                    alt="${product.name}"
                    class="product-image"
                    loading="lazy"
                >

                <div class="product-info">

                    <span class="product-category">
                        ${product.category}
                    </span>

                    <h2>${product.name}</h2>

                    <p class="product-description">
                        ${product.description}
                    </p>

                    <p class="product-price">
                        ${formatPrice(product.price)}
                    </p>

                    <div class="product-actions">

                        <button
                            class="btn"
                            onclick="addToCart(${product.id})"
                        >
                            Add to Cart
                        </button>

                        <button
                            class="btn-secondary"
                            onclick="showProductDetails(${product.id})"
                        >
                            View Details
                        </button>

                    </div>

                </div>

            </article>
        `;

    }).join("");
}


// ========================================
// Search and Filter
// ========================================

function filterProducts() {

    const searchTerm = searchInput.value.toLowerCase().trim();
    const category = categoryFilter.value;

    const filteredProducts = products.filter(product => {

        const matchesSearch =
            product.name.toLowerCase().includes(searchTerm) ||
            product.description.toLowerCase().includes(searchTerm);

        const matchesCategory =
            category === "all" ||
            product.category === category;

        return matchesSearch && matchesCategory;
    });

    displayProducts(filteredProducts);
}


// ========================================
// Add Product to Cart
// ========================================

function addToCart(productId) {

    const existingProduct = cart.find(
        item => item.id === productId
    );

    if (existingProduct) {

        existingProduct.quantity += 1;

    } else {

        const product = products.find(
            item => item.id === productId
        );

        if (!product) return;

        cart.push({
            ...product,
            quantity: 1
        });
    }

    saveCart();

    updateCartCount();

    alert("Product added to cart!");
}


// ========================================
// Remove Product
// ========================================

function removeFromCart(productId) {

    cart = cart.filter(
        item => item.id !== productId
    );

    saveCart();

    updateCartCount();

    displayCart();
}


// ========================================
// Change Quantity
// ========================================

function changeQuantity(productId, change) {

    const item = cart.find(
        product => product.id === productId
    );

    if (!item) return;

    item.quantity += change;

    if (item.quantity <= 0) {

        removeFromCart(productId);

        return;
    }

    saveCart();

    updateCartCount();

    displayCart();
}


// ========================================
// Save Cart to LocalStorage
// ========================================

function saveCart() {

    localStorage.setItem(
        "shopEaseCart",
        JSON.stringify(cart)
    );
}


// ========================================
// Update Cart Count
// ========================================

function updateCartCount() {

    const totalItems = cart.reduce(
        (total, item) => total + item.quantity,
        0
    );

    cartCount.textContent = totalItems;
}


// ========================================
// Display Cart
// ========================================

function displayCart() {

    if (!cartItems || !cartSummary) return;

    if (cart.length === 0) {

        cartItems.innerHTML = `
            <div class="empty-cart">

                <h2>Your Cart is Empty</h2>

                <p>
                    Add some products to your cart to get started.
                </p>

            </div>
        `;

        cartSummary.innerHTML = "";

        return;
    }


    cartItems.innerHTML = cart.map(item => {

        return `
            <article class="cart-item">

                <div class="cart-item-info">

                    <h2>${item.name}</h2>

                    <p>
                        ${formatPrice(item.price)}
                    </p>

                </div>

                <div>

                    <button
                        class="btn-secondary"
                        onclick="changeQuantity(${item.id}, -1)"
                    >
                        −
                    </button>

                    <strong>
                        ${item.quantity}
                    </strong>

                    <button
                        class="btn-secondary"
                        onclick="changeQuantity(${item.id}, 1)"
                    >
                        +
                    </button>

                    <button
                        class="btn-danger"
                        onclick="removeFromCart(${item.id})"
                    >
                        Remove
                    </button>

                </div>

            </article>
        `;

    }).join("");


    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );


    cartSummary.innerHTML = `
        <h2>
            Total: ${formatPrice(total)}
        </h2>

        <button
            class="btn"
            onclick="checkout()"
        >
            Checkout
        </button>
    `;
}


// ========================================
// Product Details
// ========================================

function showProductDetails(productId) {

    const product = products.find(
        item => item.id === productId
    );

    if (!product) return;


    productDetails.innerHTML = `

        <div class="details-card">

            <img
                src="${product.image}"
                alt="${product.name}"
            >

            <div class="details-content">

                <span class="product-category">
                    ${product.category}
                </span>

                <h1>${product.name}</h1>

                <p>
                    ${product.description}
                </p>

                <div class="details-price">
                    ${formatPrice(product.price)}
                </div>

                <div class="product-actions">

                    <button
                        class="btn"
                        onclick="addToCart(${product.id})"
                    >
                        Add to Cart
                    </button>

                    <a
                        href="#products"
                        data-route="products"
                        class="btn-secondary"
                    >
                        Back to Products
                    </a>

                </div>

            </div>

        </div>
    `;


    navigateTo("product-details");
}


// ========================================
// Checkout
// ========================================

function checkout() {

    if (cart.length === 0) {

        alert("Your cart is empty.");

        return;
    }

    alert(
        "Thank you for your order! This demo checkout is complete."
    );

    cart = [];

    saveCart();

    updateCartCount();

    displayCart();
}


// ========================================
// Client-Side Routing
// ========================================

function navigateTo(route) {

    const sections = document.querySelectorAll(".page-section");

    sections.forEach(section => {
        section.classList.add("hidden");
    });


    const target = document.getElementById(route);

    if (target) {
        target.classList.remove("hidden");
    }


    if (route === "products") {
        displayProducts();
    }


    if (route === "cart") {
        displayCart();
    }


    navLinks.classList.remove("active");

    menuToggle.setAttribute(
        "aria-expanded",
        "false"
    );


    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


// ========================================
// Handle Routing
// ========================================

function handleRoute() {

    let route =
        window.location.hash.substring(1) || "home";


    const validRoutes = [
        "home",
        "products",
        "product-details",
        "cart"
    ];


    if (!validRoutes.includes(route)) {
        route = "home";
    }


    navigateTo(route);
}


// ========================================
// Navigation Clicks
// ========================================

document.addEventListener("click", event => {

    const routeLink =
        event.target.closest("[data-route]");

    if (!routeLink) return;

    event.preventDefault();

    const route =
        routeLink.getAttribute("data-route");

    window.location.hash = route;
});


// ========================================
// Search Events
// ========================================

if (searchInput) {

    searchInput.addEventListener(
        "input",
        filterProducts
    );
}


if (categoryFilter) {

    categoryFilter.addEventListener(
        "change",
        filterProducts
    );
}


// ========================================
// Mobile Menu
// ========================================

menuToggle.addEventListener(
    "click",
    () => {

        const isOpen =
            navLinks.classList.toggle("active");

        menuToggle.setAttribute(
            "aria-expanded",
            isOpen
        );
    }
);


// ========================================
// Hash Change
// ========================================

window.addEventListener(
    "hashchange",
    handleRoute
);


// ========================================
// Initialize Application
// ========================================

displayProducts();

updateCartCount();

handleRoute();