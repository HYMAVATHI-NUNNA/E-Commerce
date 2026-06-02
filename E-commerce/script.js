// ============ DATA ============
const products = [
  {
    id: 1,
    name: "Wireless Bluetooth Headphones - Noise Cancelling",
    category: "electronics",
    price: 79.99,
    originalPrice: 129.99,
    rating: 4.5,
    reviews: 12453,
    prime: true,
    stock: 25,
    description:
      "Premium wireless headphones with active noise cancelling technology, 30-hour battery life, and comfortable over-ear design.",
    images: ["wireless.png", "blutooth.jpg"],
  },
  {
    id: 2,
    name: "Smart Watch with Heart Rate Monitor - Black",
    category: "electronics",
    price: 199.99,
    originalPrice: 299.99,
    rating: 4.7,
    reviews: 8932,
    prime: true,
    stock: 15,
    description:
      "Advanced smartwatch with heart rate monitoring, GPS, sleep tracking, and 7-day battery life.",
    images: ["smartwatch.jpg", "heartrate.png"],
  },
  {
    id: 3,
    name: "Premium Cotton T-Shirt - Multiple Colors",
    category: "clothing",
    price: 29.99,
    originalPrice: 49.99,
    rating: 4.3,
    reviews: 5621,
    prime: true,
    stock: 100,
    description:
      "100% premium cotton t-shirt available in multiple colors. Comfortable, breathable, and durable.",
    images: ["tshirts.jpg", "shirts.jpg"],
  },
  {
    id: 4,
    name: "Professional Running Shoes - Lightweight",
    category: "sports",
    price: 89.99,
    originalPrice: 139.99,
    rating: 4.6,
    reviews: 15234,
    prime: true,
    stock: 40,
    description:
      "Professional running shoes with lightweight design, cushioned sole, and excellent grip.",
    images: ["shoe.jpg", "shoe1.jpg", "shoe2.jpg"],
  },
  {
    id: 5,
    name: "Genuine Leather Wallet - RFID Blocking",
    category: "accessories",
    price: 49.99,
    originalPrice: 79.99,
    rating: 4.4,
    reviews: 7823,
    prime: true,
    stock: 60,
    description:
      "Genuine leather wallet with RFID blocking technology, multiple card slots, and slim design.",
    images: ["wallet.jpg", "wallet1.jpg"],
  },
  {
    id: 6,
    name: "Laptop Stand Adjustable - Ergonomic",
    category: "electronics",
    price: 39.99,
    originalPrice: 59.99,
    rating: 4.2,
    reviews: 4532,
    prime: false,
    stock: 30,
    description:
      "Adjustable laptop stand with ergonomic design, aluminum construction, and heat dissipation.",
    images: ["stand1.jpg", "stand.jpg"],
  },
  {
    id: 7,
    name: "Classic Denim Jacket - Vintage Wash",
    category: "clothing",
    price: 129.99,
    originalPrice: 179.99,
    rating: 4.5,
    reviews: 6234,
    prime: true,
    stock: 20,
    description:
      "Classic denim jacket with vintage wash, premium quality denim, and timeless style.",
    images: ["jacket.jpg", "jacket1.jpg"],
  },
  {
    id: 8,
    name: "Polarized Sunglasses - UV Protection",
    category: "accessories",
    price: 69.99,
    originalPrice: 99.99,
    rating: 4.8,
    reviews: 11234,
    prime: true,
    stock: 45,
    description:
      "Polarized sunglasses with 100% UV protection, lightweight frame, and scratch-resistant lenses.",
    images: ["glass.jpg", "glass1.jpg"],
  },
  {
    id: 9,
    name: "Premium Yoga Mat - Non-Slip",
    category: "sports",
    price: 34.99,
    originalPrice: 54.99,
    rating: 4.4,
    reviews: 9876,
    prime: true,
    stock: 55,
    description:
      "Premium yoga mat with non-slip surface, extra thickness for comfort, and carrying strap.",
    images: ["yoga.jpg", "yoga1.jpg"],
  },
  {
    id: 10,
    name: "Portable Bluetooth Speaker - Waterproof",
    category: "electronics",
    price: 59.99,
    originalPrice: 89.99,
    rating: 4.6,
    reviews: 18765,
    prime: true,
    stock: 35,
    description:
      "Portable Bluetooth speaker with waterproof design, 360° sound, and 12-hour battery life.",
    images: ["speaker.jpg", "speaker1.jpg"],
  },
  {
    id: 11,
    name: "Winter Puffer Coat - Warm & Stylish",
    category: "clothing",
    price: 179.99,
    originalPrice: 249.99,
    rating: 4.7,
    reviews: 5432,
    prime: true,
    stock: 18,
    description:
      "Winter puffer coat with premium insulation, water-resistant fabric, and stylish design.",
    images: ["winter.jpg", "winter1.jpg"],
  },
  {
    id: 12,
    name: "Travel Backpack - Laptop Compartment",
    category: "accessories",
    price: 54.99,
    originalPrice: 84.99,
    rating: 4.5,
    reviews: 13456,
    prime: true,
    stock: 50,
    description:
      "Travel backpack with dedicated laptop compartment, multiple pockets, and water-resistant fabric.",
    images: ["travel.jpg", "travel1.jpg"],
  },
];

// ============ STATE ============
let cart = JSON.parse(localStorage.getItem("cart")) || [];
let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
let orders = JSON.parse(localStorage.getItem("orders")) || [];
let currentUser = JSON.parse(localStorage.getItem("currentUser")) || null;
let currentFilter = "all";
let currentSearch = "";

// ============ INITIALIZATION ============
document.addEventListener("DOMContentLoaded", () => {
  initializeApp();
});

function initializeApp() {
  displayProducts(getFilteredProducts());
  updateCart();
  updateWishlist();
  updateUserUI();
  setupEventListeners();
}

// ============ EVENT LISTENERS ============
function setupEventListeners() {
  // Search
  document.getElementById("searchBtn").addEventListener("click", performSearch);
  document.getElementById("searchInput").addEventListener("keypress", (e) => {
    if (e.key === "Enter") performSearch();
  });

  // Filter tabs
  document.querySelectorAll(".filter-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      document
        .querySelectorAll(".filter-tab")
        .forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");
      currentFilter = tab.dataset.filter;
      displayProducts(getFilteredProducts());
      showSection("home");
    });
  });

  // Cart
  document.getElementById("cartBtn").addEventListener("click", toggleCart);
  document.getElementById("closeCart").addEventListener("click", toggleCart);
  document.getElementById("cartOverlay").addEventListener("click", toggleCart);
  document
    .getElementById("checkoutBtn")
    .addEventListener("click", goToCheckout);

  // Wishlist
  document
    .getElementById("wishlistBtn")
    .addEventListener("click", toggleWishlist);
  document
    .getElementById("closeWishlist")
    .addEventListener("click", toggleWishlist);
  document
    .getElementById("wishlistOverlay")
    .addEventListener("click", toggleWishlist);

  // Login Modal
  document
    .getElementById("signInMenu")
    .addEventListener("click", openLoginModal);
  document
    .getElementById("closeLogin")
    .addEventListener("click", closeLoginModal);
  document.getElementById("loginForm").addEventListener("submit", handleLogin);
  document.getElementById("signupBtn").addEventListener("click", handleSignup);

  // Place Order
  document
    .getElementById("placeOrderBtn")
    .addEventListener("click", placeOrder);
}

// ============ SECTION NAVIGATION ============
function showSection(section) {
  document.getElementById("homeSection").style.display =
    section === "home" ? "block" : "none";
  document.getElementById("productDetailsSection").style.display =
    section === "productDetails" ? "block" : "none";
  document.getElementById("wishlistSection").style.display =
    section === "wishlist" ? "block" : "none";
  document.getElementById("cartSection").style.display =
    section === "cart" ? "block" : "none";
  document.getElementById("ordersSection").style.display =
    section === "orders" ? "block" : "none";
  document.getElementById("checkoutSection").style.display =
    section === "checkout" ? "block" : "none";

  if (section === "orders") loadOrders();
  if (section === "wishlist") displayWishlistProducts();
  if (section === "cart") displayCartMain();
}

function goHome() {
  showSection("home");
  currentFilter = "all";
  currentSearch = "";
  document.getElementById("searchInput").value = "";
  document
    .querySelectorAll(".filter-tab")
    .forEach((t) => t.classList.remove("active"));
  document
    .querySelector('.filter-tab[data-filter="all"]')
    .classList.add("active");
  displayProducts(getFilteredProducts());
}

function filterByCategory(category) {
  currentFilter = category;
  document
    .querySelectorAll(".filter-tab")
    .forEach((t) => t.classList.remove("active"));
  const tab = document.querySelector(`.filter-tab[data-filter="${category}"]`);
  if (tab) tab.classList.add("active");
  displayProducts(getFilteredProducts());
  showSection("home");
}

// ============ PRODUCT DISPLAY ============
function getFilteredProducts() {
  return products.filter((product) => {
    const matchesFilter =
      currentFilter === "all" || product.category === currentFilter;
    const matchesSearch =
      product.name.toLowerCase().includes(currentSearch.toLowerCase()) ||
      product.category.toLowerCase().includes(currentSearch.toLowerCase());
    return matchesFilter && matchesSearch;
  });
}

function performSearch() {
  currentSearch = document.getElementById("searchInput").value.toLowerCase();
  displayProducts(getFilteredProducts());
  showSection("home");
}

function displayProducts(productsToShow) {
  const grid = document.getElementById("productsGrid");
  grid.innerHTML = productsToShow
    .map((product) => createProductCard(product))
    .join("");
}

function createProductCard(product) {
  const discount = Math.round(
    ((product.originalPrice - product.price) / product.originalPrice) * 100,
  );
  const inWishlist = wishlist.some((item) => item.id === product.id);

  return `
        <div class="product-card">
            ${discount > 0 ? `<span class="discount-badge">-${discount}%</span>` : ""}
            <button class="wishlist-toggle" onclick="toggleWishlistItem(${product.id})">
                <i class="fas fa-heart ${inWishlist ? "active" : ""}"></i>
            </button>
            <img src="${product.images[0]}" alt="${product.name}" class="product-image" onclick="viewProductDetails(${product.id})">
            <div class="product-category">${product.category}</div>
            <h3 class="product-name" onclick="viewProductDetails(${product.id})">${product.name}</h3>
            <div class="product-rating">
                <span class="stars">${getStars(product.rating)}</span>
                <span class="rating-count">${formatReviews(product.reviews)}</span>
            </div>
            <div class="product-price">
                <span class="price-symbol">$</span>
                <span class="price-whole">${Math.floor(product.price)}</span>
                <span class="price-fraction">${(product.price % 1).toFixed(2).substring(2)}</span>
                ${product.originalPrice > product.price ? `<span class="original-price">$${product.originalPrice}</span>` : ""}
            </div>
            ${product.prime ? '<div class="prime-badge"><i class="fas fa-check"></i> prime</div>' : ""}
            ${product.stock < 10 ? `<div class="low-stock">Only ${product.stock} left in stock</div>` : ""}
            <button class="add-to-cart-btn" onclick="addToCart(${product.id})">Add to Cart</button>
            <button class="buy-now-btn" onclick="buyNow(${product.id})">Buy Now</button>
        </div>
    `;
}

function getStars(rating) {
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 !== 0;
  let stars = "";

  for (let i = 0; i < fullStars; i++) stars += '<i class="fas fa-star"></i>';
  if (hasHalfStar) stars += '<i class="fas fa-star-half-alt"></i>';
  for (let i = 0; i < 5 - Math.ceil(rating); i++)
    stars += '<i class="far fa-star"></i>';

  return stars;
}

function formatReviews(num) {
  return num >= 1000 ? (num / 1000).toFixed(1) + "K" : num.toString();
}

// ============ PRODUCT DETAILS ============
function viewProductDetails(productId) {
  const product = products.find((p) => p.id === productId);
  if (!product) return;

  const inWishlist = wishlist.some((item) => item.id === productId);
  const inCart = cart.some((item) => item.id === productId);

  document.getElementById("breadcrumbProduct").textContent = product.name;
  document.getElementById("productDetails").innerHTML = `
        <div class="product-details-content">
            <div class="product-images">
                <div class="main-image">
                    <img src="${product.images[0]}" alt="${product.name}">
                </div>
                <div class="thumbnail-images">
                    ${product.images.map((img) => `<img src="${img}" onclick="changeMainImage(this.src)">`).join("")}
                </div>
            </div>
            <div class="product-info-main">
                <h1>${product.name}</h1>
                <div class="product-rating-large">
                    <span class="stars">${getStars(product.rating)}</span>
                    <span class="rating-count">${product.rating} out of 5 stars (${formatReviews(product.reviews)} reviews)</span>
                </div>
                <div class="product-price-large">
                    <span class="price-symbol">$</span>
                    <span class="price-whole">${Math.floor(product.price)}</span>
                    <span class="price-fraction">${(product.price % 1).toFixed(2).substring(2)}</span>
                    ${product.originalPrice > product.price ? `<span class="original-price">$${product.originalPrice}</span>` : ""}
                </div>
                <div class="product-description">${product.description}</div>
                <div class="product-meta">
                    <div class="meta-row"><strong>Category:</strong> ${product.category}</div>
                    <div class="meta-row"><strong>Stock:</strong> ${product.stock > 0 ? `${product.stock} available` : "Out of stock"}</div>
                    <div class="meta-row"><strong>Prime:</strong> ${product.prime ? "Yes" : "No"}</div>
                </div>
                <div class="product-actions">
                    <button class="add-to-cart-btn large" onclick="addToCart(${product.id})">
                        ${inCart ? "Update Cart" : "Add to Cart"}
                    </button>
                    <button class="buy-now-btn large" onclick="buyNow(${product.id})">Buy Now</button>
                    <button class="wishlist-btn large" onclick="toggleWishlistItem(${product.id})">
                        <i class="fas fa-heart ${inWishlist ? "active" : ""}"></i>
                        ${inWishlist ? "Remove from Wishlist" : "Add to Wishlist"}
                    </button>
                </div>
            </div>
        </div>
    `;

  showSection("productDetails");
}

function changeMainImage(src) {
  document.querySelector(".main-image img").src = src;
}

// ============ CART FUNCTIONALITY ============
function addToCart(productId) {
  if (!currentUser) {
    openLoginModal();
    return;
  }

  const product = products.find((p) => p.id === productId);
  const existingItem = cart.find((item) => item.id === productId);

  if (existingItem) {
    existingItem.quantity++;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  saveCart();
  updateCart();
  showNotification("✓ Added to Cart");
}

function updateQuantity(productId, change) {
  const item = cart.find((item) => item.id === productId);
  if (item) {
    item.quantity += change;
    if (item.quantity <= 0) removeFromCart(productId);
    else {
      saveCart();
      updateCart();
    }
  }
}

function removeFromCart(productId) {
  cart = cart.filter((item) => item.id !== productId);
  saveCart();
  updateCart();
  showNotification("✓ Removed from Cart");
}

function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
}

function updateCart() {
  const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  cartCount.textContent = totalCount;

  const cartItems = document.getElementById("cartItems");
  if (cart.length === 0) {
    cartItems.innerHTML =
      '<p style="text-align: center; padding: 40px;">Your cart is empty</p>';
  } else {
    cartItems.innerHTML = cart
      .map(
        (item) => `
            <div class="cart-item">
                <img src="${item.images[0]}" alt="${item.name}" class="cart-item-image">
                <div class="cart-item-info">
                    <div class="cart-item-name">${item.name}</div>
                    <div class="cart-item-price">$${item.price.toFixed(2)}</div>
                    <div class="cart-item-controls">
                        <button onclick="updateQuantity(${item.id}, -1)">−</button>
                        <span>${item.quantity}</span>
                        <button onclick="updateQuantity(${item.id}, 1)">+</button>
                        <button class="delete-item" onclick="removeFromCart(${item.id})">Delete</button>
                    </div>
                </div>
            </div>
        `,
      )
      .join("");
  }

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  cartTotal.textContent = `$${total.toFixed(2)}`;
  document.getElementById("cartItemCount").textContent = totalCount;
}

function toggleCart() {
  if (cart.length === 0) {
    showSection("cart");
  } else {
    document.getElementById("cartSidebar").classList.toggle("open");
    document.getElementById("cartOverlay").classList.toggle("show");
  }
}

function displayCartMain() {
  const cartMain = document.getElementById("cartMain");
  if (cart.length === 0) {
    cartMain.innerHTML =
      '<div class="empty-cart"><h3>Your cart is empty</h3><button class="shop-now-btn" onclick="showSection(\'home\')">Start Shopping</button></div>';
  } else {
    cartMain.innerHTML = `
            <div class="cart-items-main">
                ${cart
                  .map(
                    (item) => `
                    <div class="cart-item-main">
                        <img src="${item.images[0]}" alt="${item.name}">
                        <div class="cart-item-details">
                            <h3>${item.name}</h3>
                            <div class="cart-item-price">$${item.price.toFixed(2)}</div>
                            <div class="cart-item-controls">
                                <button onclick="updateQuantity(${item.id}, -1)">−</button>
                                <span>${item.quantity}</span>
                                <button onclick="updateQuantity(${item.id}, 1)">+</button>
                                <button class="delete-item" onclick="removeFromCart(${item.id})">Delete</button>
                            </div>
                        </div>
                    </div>
                `,
                  )
                  .join("")}
            </div>
            <div class="cart-summary-main">
                <h3>Subtotal (${cart.reduce((s, i) => s + i.quantity, 0)} items): $${cart.reduce((sum, item) => sum + item.price * item.quantity, 0).toFixed(2)}</h3>
                <button class="checkout-btn" onclick="goToCheckout()">Proceed to Checkout</button>
            </div>
        `;
  }
}

function buyNow(productId) {
  if (!currentUser) {
    openLoginModal();
    return;
  }
  cart = [{ ...products.find((p) => p.id === productId), quantity: 1 }];
  saveCart();
  updateCart();
  goToCheckout();
}

function goToCheckout() {
  document.getElementById("cartSidebar").classList.remove("open");
  document.getElementById("cartOverlay").classList.remove("show");

  const summaryItems = document.getElementById("summaryItems");
  summaryItems.innerHTML = cart
    .map(
      (item) => `
        <div class="summary-item-row">
            <span>${item.name} x ${item.quantity}</span>
            <span>$${(item.price * item.quantity).toFixed(2)}</span>
        </div>
    `,
    )
    .join("");

  document.getElementById("summaryItemCount").textContent = cart.reduce(
    (s, i) => s + i.quantity,
    0,
  );
  document.getElementById("summaryItemsPrice").textContent =
    `$${cart.reduce((sum, item) => sum + item.price * item.quantity, 0).toFixed(2)}`;
  document.getElementById("summaryTotal").textContent =
    `$${cart.reduce((sum, item) => sum + item.price * item.quantity, 0).toFixed(2)}`;

  showSection("checkout");
}

// ============ ORDER FUNCTIONALITY ============
function placeOrder() {
  if (!currentUser) {
    openLoginModal();
    return;
  }

  const form = document.getElementById("addressForm");
  if (!form.checkValidity()) {
    form.reportValidity();
    return;
  }

  const order = {
    id: "ORD" + Date.now(),
    items: [...cart],
    total: cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
    address: {
      name: document.getElementById("fullName").value,
      address: document.getElementById("address").value,
      city: document.getElementById("city").value,
      state: document.getElementById("state").value,
      pincode: document.getElementById("pincode").value,
      phone: document.getElementById("phone").value,
    },
    paymentMethod: document.querySelector('input[name="payment"]:checked')
      .value,
    status: "Processing",
    date: new Date().toLocaleDateString(),
  };

  orders.unshift(order);
  localStorage.setItem("orders", JSON.stringify(orders));

  cart = [];
  saveCart();
  updateCart();

  showNotification("✓ Order Placed Successfully!");
  showSection("orders");
}

function loadOrders() {
  const ordersList = document.getElementById("ordersList");
  if (orders.length === 0) {
    ordersList.innerHTML =
      '<div class="empty-orders"><h3>No orders yet</h3><button class="shop-now-btn" onclick="showSection(\'home\')">Start Shopping</button></div>';
  } else {
    ordersList.innerHTML = orders
      .map(
        (order) => `
            <div class="order-card">
                <div class="order-header">
                    <div class="order-id">Order #${order.id}</div>
                    <div class="order-status ${order.status.toLowerCase()}">${order.status}</div>
                </div>
                <div class="order-items">
                    ${order.items
                      .map(
                        (item) => `
                        <div class="order-item">
                            <img src="${item.images[0]}" alt="${item.name}">
                            <div>
                                <div class="order-item-name">${item.name}</div>
                                <div class="order-item-quantity">Qty: ${item.quantity}</div>
                            </div>
                            <div class="order-item-price">$${(item.price * item.quantity).toFixed(2)}</div>
                        </div>
                    `,
                      )
                      .join("")}
                </div>
                <div class="order-footer">
                    <div class="order-total">Total: <strong>$${order.total.toFixed(2)}</strong></div>
                    <div class="order-date">Placed on ${order.date}</div>
                    <button class="track-order-btn" onclick="trackOrder('${order.id}')">Track Order</button>
                </div>
            </div>
        `,
      )
      .join("");
  }
}

function trackOrder(orderId) {
  const order = orders.find((o) => o.id === orderId);
  if (order) {
    showNotification(`Tracking Order #${orderId}: Status - ${order.status}`);
  }
}

// ============ WISHLIST FUNCTIONALITY ============
function toggleWishlistItem(productId) {
  const product = products.find((p) => p.id === productId);
  const index = wishlist.findIndex((item) => item.id === productId);

  if (index > -1) {
    wishlist.splice(index, 1);
    showNotification("✓ Removed from Wishlist");
  } else {
    wishlist.push(product);
    showNotification("✓ Added to Wishlist");
  }

  localStorage.setItem("wishlist", JSON.stringify(wishlist));
  updateWishlist();
  viewProductDetails(productId);
}

function updateWishlist() {
  wishlistCount.textContent = wishlist.length;

  const wishlistItems = document.getElementById("wishlistItems");
  wishlistItems.innerHTML = wishlist
    .map(
      (product) => `
        <div class="wishlist-item">
            <img src="${product.images[0]}" alt="${product.name}" onclick="viewProductDetails(${product.id})">
            <div class="wishlist-item-info">
                <div class="wishlist-item-name">${product.name}</div>
                <div class="wishlist-item-price">$${product.price.toFixed(2)}</div>
                <button class="add-to-cart-from-wishlist" onclick="addToCart(${product.id})">Add to Cart</button>
                <button class="remove-from-wishlist" onclick="toggleWishlistItem(${product.id})">Remove</button>
            </div>
        </div>
    `,
    )
    .join("");
}

function displayWishlistProducts() {
  const grid = document.getElementById("wishlistGrid");
  grid.innerHTML = wishlist
    .map((product) => createProductCard(product))
    .join("");
}

function toggleWishlist() {
  if (wishlist.length === 0) {
    showSection("wishlist");
  } else {
    document.getElementById("wishlistSidebar").classList.toggle("open");
    document.getElementById("wishlistOverlay").classList.toggle("show");
  }
}

// ============ USER AUTHENTICATION ============
function openLoginModal() {
  if (currentUser) return;
  document.getElementById("loginModal").classList.add("show");
}

function closeLoginModal() {
  document.getElementById("loginModal").classList.remove("show");
}

function handleLogin(e) {
  e.preventDefault();
  const email = document.getElementById("loginEmail").value;

  currentUser = { email, name: email.split("@")[0] };
  localStorage.setItem("currentUser", JSON.stringify(currentUser));

  updateUserUI();
  closeLoginModal();
  showNotification(`✓ Welcome back, ${currentUser.name}!`);
}

function handleSignup() {
  openLoginModal();
  showNotification("Sign in with any email to continue (demo)");
}

function updateUserUI() {
  if (currentUser) {
    document.getElementById("signInMenu").style.display = "none";
    document.getElementById("signOutMenu").style.display = "flex";
    document.getElementById("userName").textContent = currentUser.name;
  } else {
    document.getElementById("signInMenu").style.display = "flex";
    document.getElementById("signOutMenu").style.display = "none";
  }
}

// ============ NOTIFICATIONS ============
function showNotification(message) {
  const notification = document.createElement("div");
  notification.className = "notification";
  notification.textContent = message;
  document.body.appendChild(notification);

  setTimeout(() => {
    notification.classList.add("show");
    setTimeout(() => {
      notification.classList.remove("show");
      setTimeout(() => notification.remove(), 300);
    }, 2000);
  }, 10);
}

// Add notification styles
const style = document.createElement("style");
style.textContent = `
    .notification {
        position: fixed;
        top: 120px;
        right: 20px;
        background: #ffd814;
        border: 1px solid #fcd200;
        padding: 15px 25px;
        border-radius: 20px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.2);
        z-index: 3000;
        font-weight: 500;
        opacity: 0;
        transform: translateX(400px);
        transition: all 0.3s;
    }
    .notification.show {
        opacity: 1;
        transform: translateX(0);
    }
`;
document.head.appendChild(style);

// Initialize
initializeApp();
