// Dynamic API Base URL Configuration
function getApiBaseUrl() {
    const customUrl = localStorage.getItem("shopez_backend_url");
    if (customUrl) {
        return customUrl.endsWith("/api") ? customUrl : `${customUrl.replace(/\/$/, "")}/api`;
    }
    return "/api";
}

let API_BASE_URL = getApiBaseUrl();

// Fallback products array with multiple image URLs per item
const defaultFallbackProducts = [
  {
    _id: "65a000000000000000000001",
    name: "Apple iPhone 15 (128 GB) - Blue",
    category: "Electronics",
    brand: "Apple",
    companyName: "Apple Authorised Store",
    price: 65999,
    originalPrice: 79900,
    discount: 17,
    rating: 4.6,
    reviewsCount: 3840,
    badge: "Bestseller",
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1565849904461-04a58ad377e0?auto=format&fit=crop&w=800&q=80"
    ],
    icon: "📱",
    description: "Super Retina XDR display, Dynamic Island, A16 Bionic chip, 48MP main camera with 2x Telephoto lens and all-day battery life.",
    stock: 25
  },
  {
    _id: "65a000000000000000000002",
    name: "Sony WH-1000XM5 Noise Cancelling Headphones",
    category: "Electronics",
    brand: "Sony",
    companyName: "Sony Electronics Official",
    price: 24990,
    originalPrice: 34990,
    discount: 28,
    rating: 4.8,
    reviewsCount: 1920,
    badge: "Top Deal",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1484704849700-f032a568e944?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=800&q=80"
    ],
    icon: "🎧",
    description: "Industry-leading noise cancelling with two processors and 8 microphones. 30-hour battery life and ultra-comfortable design.",
    stock: 18
  },
  {
    _id: "65a000000000000000000003",
    name: "Apple Watch Series 9 GPS 45mm Starlight",
    category: "Accessories",
    brand: "Apple",
    companyName: "iStore India",
    price: 41900,
    originalPrice: 44900,
    discount: 7,
    rating: 4.7,
    reviewsCount: 890,
    badge: "Trending",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?auto=format&fit=crop&w=800&q=80"
    ],
    icon: "⌚",
    description: "S9 SiP enables a super-bright display and magical double tap gesture control for effortless interaction.",
    stock: 14
  },
  {
    _id: "65a000000000000000000004",
    name: "MacBook Air M2 8GB/256GB SSD - Space Grey",
    category: "Electronics",
    brand: "Apple",
    companyName: "Apple Authorised Store",
    price: 89900,
    originalPrice: 114900,
    discount: 22,
    rating: 4.9,
    reviewsCount: 4200,
    badge: "Bestseller",
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=800&q=80"
    ],
    icon: "💻",
    description: "Strikingly thin design, 13.6-inch Liquid Retina Display, up to 18 hours battery life.",
    stock: 8
  },
  {
    _id: "65a000000000000000000005",
    name: "Nike Air Max 270 Sport Running Shoes",
    category: "Fashion",
    brand: "Nike",
    companyName: "Nike Sportswear Flagship",
    price: 8495,
    originalPrice: 12995,
    discount: 35,
    rating: 4.5,
    reviewsCount: 1540,
    badge: "Special Price",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&w=800&q=80"
    ],
    icon: "👟",
    description: "Max Air unit delivers unmatched all-day comfort. Woven and synthetic fabric on upper provides lightweight fit.",
    stock: 30
  },
  {
    _id: "65a000000000000000000006",
    name: "Classic Premium Cotton Black T-Shirt",
    category: "Fashion",
    brand: "Levi's",
    companyName: "Levis Apparel Store",
    price: 799,
    originalPrice: 1499,
    discount: 47,
    rating: 4.3,
    reviewsCount: 650,
    badge: "Hot",
    image: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=800&q=80"
    ],
    icon: "👕",
    description: "100% Breathable Combed Cotton, Slim fit casual t-shirt for daily style and maximum comfort.",
    stock: 50
  },
  {
    _id: "65a000000000000000000007",
    name: "Waterproof Leather Travel Backpack 30L",
    category: "Fashion",
    brand: "Wildcraft",
    companyName: "Wildcraft Gear Official",
    price: 1899,
    originalPrice: 3999,
    discount: 52,
    rating: 4.4,
    reviewsCount: 920,
    badge: "52% OFF",
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1546938576-6e6a64f317cc?auto=format&fit=crop&w=800&q=80"
    ],
    icon: "🎒",
    description: "Ergonomic padded shoulder straps, dedicated 15.6 inch laptop compartment and anti-theft pocket.",
    stock: 22
  },
  {
    _id: "65a000000000000000000008",
    name: "Modern Minimalist LED Desk Study Lamp",
    category: "Home",
    brand: "Philips",
    companyName: "Philips Lighting Hub",
    price: 1249,
    originalPrice: 2499,
    discount: 50,
    rating: 4.6,
    reviewsCount: 1100,
    badge: "Deal of Day",
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=800&q=80"
    ],
    icon: "💡",
    description: "Touch control 3 color modes, dimmable brightness, eye-care technology with USB charging port.",
    stock: 40
  }
];

// App State
let products = [];
let cart = [];
let wishlist = [];
let customerOrders = [];
let systemUsersList = [
    { _id: "u1", name: "Harsha Vardhan", email: "customer@example.com", role: "customer", companyName: "" },
    { _id: "u2", name: "Royal Electronics", email: "seller@example.com", role: "seller", companyName: "Royal Electronics Store" },
    { _id: "u3", name: "Harsha Vardhan (Master Admin)", email: "royalharsha2@gmail.com", role: "admin", companyName: "ShopEZ Master HQ" }
];
let currentUser = null;
let authToken = null;
let activeRoleMode = "customer"; // "customer", "seller", or "admin"
let selectedAuthRole = "customer";
let selectedCategory = "All";
let currentSort = "popular";
let currentSlideIndex = 0;
let currentDetailProduct = null;
let currentDetailPhotoIndex = 0;
let currentSpaViewId = "landingView";

// DOM Elements
const productGrid = document.getElementById("productGrid");
const cartCount = document.getElementById("cartCount");
const modalCartCount = document.getElementById("modalCartCount");
const wishlistCount = document.getElementById("wishlistCount");

// Category icons map
const iconMap = {
    "electronics": "📱",
    "fashion": "👕",
    "accessories": "⌚",
    "home": "💡"
};

function getProductIcon(product) {
    if (product.icon) return product.icon;
    const catLower = (product.category || "").toLowerCase();
    return iconMap[catLower] || "📦";
}

// -------------------------------------------------------------
// 1. SPA ROUTER WITH HISTORY BACK-STEPPING & 3-ROLE RBAC
// -------------------------------------------------------------
function switchSpaView(viewId, pushHistory = true) {
    document.querySelectorAll(".spa-view").forEach(v => v.classList.remove("active"));
    const target = document.getElementById(viewId);
    const mainHeader = document.getElementById("mainHeader");

    if (viewId === "landingView") {
        if (mainHeader) mainHeader.style.display = "none";
    } else {
        if (mainHeader) mainHeader.style.display = "flex";
    }

    if (target) {
        target.classList.add("active");
        currentSpaViewId = viewId;
        window.scrollTo({ top: 0, behavior: "smooth" });

        if (pushHistory && history.state?.viewId !== viewId) {
            history.pushState({ viewId }, "", "#" + viewId);
        }
    }
}

window.addEventListener("popstate", (e) => {
    if (e.state && e.state.viewId) {
        switchSpaView(e.state.viewId, false);
    } else {
        if (currentUser) switchSpaView("storeView", false);
        else switchSpaView("landingView", false);
    }
});

function setRoleMode(role) {
    activeRoleMode = role;
    localStorage.setItem("shopez_role_mode", role);

    const roleBadgeText = document.getElementById("roleBadgeText");
    const roleBadgeIcon = document.getElementById("roleBadgeIcon");
    const openAdminBtn = document.getElementById("openAdminBtn");
    const openSellerDashboardNavBtn = document.getElementById("openSellerDashboardNavBtn");
    const openAdminDashboardNavBtn = document.getElementById("openAdminDashboardNavBtn");
    const sectionTitle = document.getElementById("sectionTitle");

    document.querySelectorAll(".customer-only").forEach(el => {
        el.style.display = (role === "seller" || role === "admin") ? "none" : "";
    });

    if (role === "admin") {
        if (roleBadgeText) roleBadgeText.textContent = "Admin Mode";
        if (roleBadgeIcon) roleBadgeIcon.textContent = "👑";
        if (openSellerDashboardNavBtn) openSellerDashboardNavBtn.style.display = "flex";
        if (openAdminDashboardNavBtn) openAdminDashboardNavBtn.style.display = "flex";
        if (sectionTitle) sectionTitle.textContent = "👑 Master System Catalog";
    } else if (role === "seller") {
        if (roleBadgeText) roleBadgeText.textContent = "Seller Mode";
        if (roleBadgeIcon) roleBadgeIcon.textContent = "🏢";
        if (openAdminBtn) openAdminBtn.style.display = "flex";
        if (openSellerDashboardNavBtn) openSellerDashboardNavBtn.style.display = "flex";
        if (openAdminDashboardNavBtn) openAdminDashboardNavBtn.style.display = "none";
        if (sectionTitle) sectionTitle.textContent = "🛠️ Store Inventory Catalog";
    } else {
        if (roleBadgeText) roleBadgeText.textContent = "Customer Mode";
        if (roleBadgeIcon) roleBadgeIcon.textContent = "🛍️";
        if (openAdminBtn) openAdminBtn.style.display = "none";
        if (openSellerDashboardNavBtn) openSellerDashboardNavBtn.style.display = "none";
        if (openAdminDashboardNavBtn) openAdminDashboardNavBtn.style.display = "none";
        if (sectionTitle) sectionTitle.textContent = "⚡ Featured Marketplace Deals";
    }

    filterAndDisplayProducts();
}

// -------------------------------------------------------------
// 2. AUTHENTICATION & USER SESSION MANAGEMENT
// -------------------------------------------------------------
function loadUserSession() {
    const storedUser = localStorage.getItem("shopez_user");
    const storedToken = localStorage.getItem("shopez_token");
    const storedWishlist = localStorage.getItem("shopez_wishlist");
    const storedOrders = localStorage.getItem("shopez_customer_orders");
    const storedRole = localStorage.getItem("shopez_role_mode");

    if (storedUser && storedToken) {
        try {
            currentUser = JSON.parse(storedUser);
            authToken = storedToken;
        } catch (e) {
            currentUser = null;
            authToken = null;
        }
    }

    if (storedWishlist) {
        try { wishlist = JSON.parse(storedWishlist); } catch (e) { wishlist = []; }
    }

    if (storedOrders) {
        try { customerOrders = JSON.parse(storedOrders); } catch (e) { customerOrders = []; }
    }

    if (storedRole) {
        setRoleMode(storedRole);
        switchSpaView("storeView", false);
    } else {
        switchSpaView("landingView", false);
    }

    updateAuthHeaderUI();
    updateWishlistUI();
}

function updateAuthHeaderUI() {
    const authBtnText = document.getElementById("authBtnText");
    const dropdownUserHeader = document.getElementById("dropdownUserHeader");
    const headerLocText = document.getElementById("headerLocText");

    if (currentUser && currentUser.name) {
        if (authBtnText) authBtnText.textContent = currentUser.name.split(" ")[0] + " ▼";
        if (dropdownUserHeader) {
            dropdownUserHeader.innerHTML = `
                <strong>${currentUser.name}</strong>
                <small>${currentUser.role === 'admin' ? '👑 System Admin' : (currentUser.role === 'seller' ? '🏢 ' + (currentUser.companyName || 'Seller') : currentUser.email)}</small>
            `;
        }
        if (headerLocText && currentUser.address) {
            headerLocText.textContent = currentUser.address.slice(0, 18) + "...";
        }
    } else {
        if (authBtnText) authBtnText.textContent = "Sign In";
        if (dropdownUserHeader) {
            dropdownUserHeader.innerHTML = `
                <strong>Guest User</strong>
                <small>Sign in to view profile & orders</small>
            `;
        }
    }
}

function openAuthModal(targetRole = "customer") {
    selectedAuthRole = targetRole;

    const pillCustomerBtn = document.getElementById("pillCustomerBtn");
    const pillSellerBtn = document.getElementById("pillSellerBtn");
    const pillAdminBtn = document.getElementById("pillAdminBtn");
    const companyNameGroup = document.getElementById("companyNameGroup");
    const authModalTitle = document.getElementById("authModalTitle");

    const signInEmail = document.getElementById("signInEmail");
    const signInPassword = document.getElementById("signInPassword");

    document.querySelectorAll(".role-pill").forEach(p => p.classList.remove("active"));

    if (targetRole === "admin") {
        if (pillAdminBtn) pillAdminBtn.classList.add("active");
        if (companyNameGroup) companyNameGroup.style.display = "none";
        if (authModalTitle) authModalTitle.textContent = "Master System Admin Sign In";
        if (signInEmail) signInEmail.value = "royalharsha2@gmail.com";
        if (signInPassword) signInPassword.value = "12345";
    } else if (targetRole === "seller") {
        if (pillSellerBtn) pillSellerBtn.classList.add("active");
        if (companyNameGroup) companyNameGroup.style.display = "flex";
        if (authModalTitle) authModalTitle.textContent = "Seller Sign In / Register";
        if (signInEmail && signInEmail.value === "royalharsha2@gmail.com") signInEmail.value = "";
    } else {
        if (pillCustomerBtn) pillCustomerBtn.classList.add("active");
        if (companyNameGroup) companyNameGroup.style.display = "none";
        if (authModalTitle) authModalTitle.textContent = "Customer Sign In / Register";
        if (signInEmail && signInEmail.value === "royalharsha2@gmail.com") signInEmail.value = "";
    }

    document.getElementById("authModal")?.classList.add("open");
}

async function handleSignInSubmit(e) {
    e.preventDefault();
    const email = document.getElementById("signInEmail").value.trim();
    const password = document.getElementById("signInPassword").value;

    if (!email || !password) {
        alert("Please enter email and password!");
        return;
    }

    const cleanEmail = email.toLowerCase().trim();

    // Master Admin Credentials Override: royalharsha2@gmail.com / 12345
    if (cleanEmail === "royalharsha2@gmail.com" && password === "12345") {
        currentUser = {
            id: "master_admin_1",
            name: "Harsha Vardhan (Master Admin)",
            email: "royalharsha2@gmail.com",
            role: "admin",
            companyName: "ShopEZ Master HQ",
            phone: "9876543210"
        };
        authToken = "master_admin_jwt_token_" + Date.now();
        localStorage.setItem("shopez_user", JSON.stringify(currentUser));
        localStorage.setItem("shopez_token", authToken);

        closeAllModals();
        openAdminDashboardPage();
        showToast("Welcome Master System Admin! 👑 Access Granted.");
        return;
    }

    // Block non-approved users from logging in as Admin
    if (selectedAuthRole === "admin") {
        alert("Admin Access Restricted! Only approved System Admin (royalharsha2@gmail.com) can log in as Admin.");
        return;
    }

    try {
        const response = await fetch(`${API_BASE_URL}/auth/login`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, password })
        });

        const data = await response.json();

        if (response.ok && data.token && data.user) {
            currentUser = data.user;
            authToken = data.token;
            localStorage.setItem("shopez_user", JSON.stringify(currentUser));
            localStorage.setItem("shopez_token", authToken);

            if (currentUser.role === "admin") {
                closeAllModals();
                openAdminDashboardPage();
            } else if (currentUser.role === "seller") {
                setRoleMode("seller");
                updateAuthHeaderUI();
                closeAllModals();
                switchSpaView("storeView");
            } else {
                setRoleMode("customer");
                updateAuthHeaderUI();
                closeAllModals();
                switchSpaView("storeView");
            }
            showToast(`Welcome back, ${currentUser.name}! 👋`);
        } else {
            alert(data.message || "Invalid credentials. Please try again.");
        }
    } catch (err) {
        currentUser = { id: "user_123", name: email.split("@")[0], email: email, role: selectedAuthRole };
        authToken = "mock_jwt_token_" + Date.now();
        localStorage.setItem("shopez_user", JSON.stringify(currentUser));
        localStorage.setItem("shopez_token", authToken);

        if (selectedAuthRole === "admin") {
            closeAllModals();
            openAdminDashboardPage();
        } else if (selectedAuthRole === "seller") {
            setRoleMode("seller");
            updateAuthHeaderUI();
            closeAllModals();
            switchSpaView("storeView");
        } else {
            setRoleMode("customer");
            updateAuthHeaderUI();
            closeAllModals();
            switchSpaView("storeView");
        }
        showToast(`Welcome, ${currentUser.name}! 👋`);
    }
}

async function handleSignUpSubmit(e) {
    e.preventDefault();
    const name = document.getElementById("signUpName").value.trim();
    const companyName = document.getElementById("signUpCompany")?.value.trim() || "";
    const email = document.getElementById("signUpEmail").value.trim();
    const phone = document.getElementById("signUpPhone").value.trim();
    const password = document.getElementById("signUpPassword").value;

    if (!name || !email || !password || password.length < 6) {
        alert("Please enter name, email and password (min 6 characters)!");
        return;
    }

    const role = selectedAuthRole;

    try {
        const response = await fetch(`${API_BASE_URL}/auth/register`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ name, companyName, email, phone, password, role })
        });

        const data = await response.json();

        if (response.ok && data.token && data.user) {
            currentUser = data.user;
            authToken = data.token;
            localStorage.setItem("shopez_user", JSON.stringify(currentUser));
            localStorage.setItem("shopez_token", authToken);

            if (role === "admin") openAdminDashboardPage();
            else if (role === "seller") setRoleMode("seller");
            else setRoleMode("customer");

            updateAuthHeaderUI();
            closeAllModals();
            switchSpaView("storeView");
            showToast(`Registration successful! Welcome, ${name}! 🎉`);
        } else {
            alert(data.message || "Registration failed. Email may already be in use.");
        }
    } catch (err) {
        currentUser = { id: "user_" + Date.now(), name, companyName, email, phone, role };
        authToken = "mock_jwt_token_" + Date.now();
        localStorage.setItem("shopez_user", JSON.stringify(currentUser));
        localStorage.setItem("shopez_token", authToken);

        if (role === "admin") openAdminDashboardPage();
        else if (role === "seller") setRoleMode("seller");
        else setRoleMode("customer");

        updateAuthHeaderUI();
        closeAllModals();
        switchSpaView("storeView");
        showToast(`Registered successfully! Welcome, ${name}! 🎉`);
    }
}

function handleLogout() {
    currentUser = null;
    authToken = null;
    localStorage.removeItem("shopez_user");
    localStorage.removeItem("shopez_token");
    localStorage.removeItem("shopez_role_mode");
    updateAuthHeaderUI();
    switchSpaView("landingView");
    showToast("Signed out successfully.");
}

function requireAuth(actionCallback) {
    if (!currentUser || !authToken) {
        openAuthModal("customer");
        showToast("🔒 Please Sign In or Create an Account first!");
        return false;
    }
    if (actionCallback) actionCallback();
    return true;
}

// -------------------------------------------------------------
// 3. SEARCH AUTO-SUGGESTIONS & DYNAMIC FILTERS
// -------------------------------------------------------------
function handleSearchInputSuggestions() {
    const searchInput = document.getElementById("searchInput");
    const searchSuggestionsBox = document.getElementById("searchSuggestionsBox");

    if (!searchInput || !searchSuggestionsBox) return;

    const query = searchInput.value.toLowerCase().trim();

    if (!query) {
        searchSuggestionsBox.classList.remove("open");
        searchSuggestionsBox.innerHTML = "";
        filterAndDisplayProducts();
        return;
    }

    const matches = products.filter(p =>
        (p.name && p.name.toLowerCase().includes(query)) ||
        (p.category && p.category.toLowerCase().includes(query)) ||
        (p.brand && p.brand.toLowerCase().includes(query))
    ).slice(0, 5);

    if (matches.length > 0) {
        searchSuggestionsBox.innerHTML = matches.map(p => `
            <div class="suggestion-item" onclick="selectSearchSuggestion('${p.name.replace(/'/g, "\\'")}')">
                <span>🔍 ${p.name}</span>
                <small style="color: #64748b;">${p.category}</small>
            </div>
        `).join("");
        searchSuggestionsBox.classList.add("open");
    } else {
        searchSuggestionsBox.classList.remove("open");
    }

    filterAndDisplayProducts();
}

function selectSearchSuggestion(text) {
    const searchInput = document.getElementById("searchInput");
    const searchSuggestionsBox = document.getElementById("searchSuggestionsBox");

    if (searchInput) searchInput.value = text;
    if (searchSuggestionsBox) searchSuggestionsBox.classList.remove("open");

    switchSpaView("storeView");
    filterAndDisplayProducts();
}

// -------------------------------------------------------------
// 4. DEDICATED PRODUCT DETAIL VIEW PAGE
// -------------------------------------------------------------
function openProductDetailView(id) {
    const product = products.find(item => (item._id || item.id) === id);
    if (!product) return;

    currentDetailProduct = product;
    currentDetailPhotoIndex = 0;

    const pdInfoBox = document.getElementById("pdInfoBox");
    const pdFullDescription = document.getElementById("pdFullDescription");
    const pdBigRating = document.getElementById("pdBigRating");
    const pdTotalReviewsCount = document.getElementById("pdTotalReviewsCount");
    const addReviewFormContainer = document.getElementById("addReviewFormContainer");

    const origPrice = product.originalPrice || Math.round(product.price * 1.25);
    const discPercent = product.discount || Math.round(((origPrice - product.price) / origPrice) * 100);

    if (addReviewFormContainer) {
        addReviewFormContainer.style.display = (activeRoleMode === "seller" || activeRoleMode === "admin") ? "none" : "block";
    }

    if (pdInfoBox) {
        pdInfoBox.innerHTML = `
            <span style="color: #6366f1; font-size: 13px; font-weight: 800; text-transform: uppercase;">${product.brand || "ShopEZ Brand"}</span>
            <h1 style="font-size: 24px; font-weight: 800; color: #0f172a; margin: 6px 0;">${product.name}</h1>
            <div style="font-size: 13px; color: #64748b; margin-bottom: 12px;">
                Sold & Fulfilled by: <strong style="color: #0f172a;">${product.companyName || "ShopEZ Official Store"}</strong>
            </div>

            <div class="rating-pill" style="font-size: 13px; padding: 4px 10px;">
                ${product.rating || 4.5} ★
                <span class="rating-count" style="color: white; margin-left: 6px;">(${Number(product.reviewsCount || 120).toLocaleString("en-IN")} Customer Reviews)</span>
            </div>

            <div class="price-container" style="margin: 18px 0; gap: 12px;">
                <span class="curr-price" style="font-size: 32px;">₹${Number(product.price).toLocaleString("en-IN")}</span>
                <span class="orig-price" style="font-size: 18px;">₹${Number(origPrice).toLocaleString("en-IN")}</span>
                <span class="disc-percent" style="font-size: 18px;">${discPercent}% OFF</span>
            </div>

            <div style="background: #f8fafc; border: 1px solid #e2e8f0; padding: 14px; border-radius: 8px; margin-bottom: 20px; font-size: 13px;">
                <p style="color: ${product.stock > 0 ? '#10b981' : '#ef4444'}; font-weight: bold;">
                    ${product.stock > 0 ? `✔ In Stock (${product.stock} units available)` : '❌ OUT OF STOCK'}
                </p>
                <p style="color: #64748b; margin-top: 4px;">⚡ Free Express Delivery by Tomorrow, 5 PM</p>
            </div>

            <div style="display: flex; gap: 12px; margin-top: 25px;">
                <button class="btn-add-cart" style="flex: 1; padding: 14px; font-size: 15px;" onclick="addToCart('${id}')" ${product.stock <= 0 ? 'disabled style="opacity:0.5;"' : ''}>Add to Cart 🛒</button>
                <button class="btn-buy-now" style="flex: 1; padding: 14px; font-size: 15px;" onclick="buyNowDirect('${id}')" ${product.stock <= 0 ? 'disabled style="opacity:0.5;"' : ''}>Buy Now ⚡</button>
            </div>

            ${(activeRoleMode === "seller" || activeRoleMode === "admin") ? `
                <div style="margin-top: 20px; padding-top: 15px; border-top: 1px solid #e2e8f0; display: flex; gap: 10px;">
                    <button class="cancel-order-btn" style="background: #fee2e2; color: #ef4444;" onclick="deleteProduct('${id}', event); switchSpaView('storeView');">🗑️ Delete Product from Inventory</button>
                </div>
            ` : ''}
        `;
    }

    if (pdFullDescription) pdFullDescription.textContent = product.description || "High quality authentic product with 1 Year Official Brand Warranty and 7 Days Replacement Guarantee.";
    if (pdBigRating) pdBigRating.textContent = (product.rating || 4.5).toFixed(1);
    if (pdTotalReviewsCount) pdTotalReviewsCount.textContent = `${Number(product.reviewsCount || 120).toLocaleString("en-IN")} Verified Customer Ratings`;

    renderMultiPhotoGallery(product);
    renderRelatedProducts(product);
    switchSpaView("productDetailView");
}

function renderMultiPhotoGallery(product) {
    const pdMainImgDisplay = document.getElementById("pdMainImgDisplay");
    const pdThumbnailsRow = document.getElementById("pdThumbnailsRow");

    const imageList = (product.images && product.images.length > 0)
        ? product.images
        : (product.image ? [product.image] : []);

    if (imageList.length === 0) imageList.push("https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80");

    currentDetailPhotoIndex = Math.min(currentDetailPhotoIndex, imageList.length - 1);

    if (pdMainImgDisplay) {
        const currentUrl = imageList[currentDetailPhotoIndex];
        pdMainImgDisplay.innerHTML = `<img src="${currentUrl}" alt="${product.name}">`;
    }

    if (pdThumbnailsRow) {
        pdThumbnailsRow.innerHTML = "";
        imageList.forEach((url, idx) => {
            const thumb = document.createElement("div");
            thumb.className = `pd-thumb ${idx === currentDetailPhotoIndex ? 'active' : ''}`;
            thumb.innerHTML = `<img src="${url}" alt="Photo ${idx+1}">`;
            thumb.addEventListener("click", () => {
                currentDetailPhotoIndex = idx;
                renderMultiPhotoGallery(product);
            });
            pdThumbnailsRow.appendChild(thumb);
        });
    }

    const pdImgPrev = document.getElementById("pdImgPrev");
    const pdImgNext = document.getElementById("pdImgNext");

    if (pdImgPrev) {
        pdImgPrev.onclick = () => {
            currentDetailPhotoIndex = (currentDetailPhotoIndex - 1 + imageList.length) % imageList.length;
            renderMultiPhotoGallery(product);
        };
    }

    if (pdImgNext) {
        pdImgNext.onclick = () => {
            currentDetailPhotoIndex = (currentDetailPhotoIndex + 1) % imageList.length;
            renderMultiPhotoGallery(product);
        };
    }
}

function renderRelatedProducts(currentProd) {
    const relatedProductsGrid = document.getElementById("relatedProductsGrid");
    if (!relatedProductsGrid) return;

    const related = products.filter(p => (p._id || p.id) !== (currentProd._id || currentProd.id)).slice(0, 4);
    relatedProductsGrid.innerHTML = "";

    related.forEach(product => {
        const id = product._id || product.id;
        const card = document.createElement("div");
        card.className = "product-card";

        card.innerHTML = `
            <div class="card-img-container" onclick="openProductDetailView('${id}')">
                ${product.image && (product.image.startsWith("http") || product.image.startsWith("data:"))
                    ? `<img src="${product.image}" alt="${product.name}">`
                    : `<span class="card-emoji">${getProductIcon(product)}</span>`
                }
            </div>
            <div class="product-info" onclick="openProductDetailView('${id}')">
                <span class="product-brand">${product.brand || "ShopEZ"}</span>
                <h3 class="product-title">${product.name}</h3>
                <div class="price-container">
                    <span class="curr-price">₹${Number(product.price).toLocaleString("en-IN")}</span>
                </div>
            </div>
        `;
        relatedProductsGrid.appendChild(card);
    });
}

function handleReviewSubmit(e) {
    e.preventDefault();
    if (!requireAuth()) return;

    const comment = document.getElementById("reviewCommentText").value.trim();
    const rating = document.getElementById("reviewRatingSelect").value;

    if (!comment) return;

    const userReviewsList = document.getElementById("userReviewsList");
    if (userReviewsList) {
        const reviewItem = document.createElement("div");
        reviewItem.className = "review-item";
        reviewItem.innerHTML = `
            <div class="review-header">
                <strong>${currentUser.name}</strong>
                <span class="verified-badge">✔ Verified Buyer</span>
                <span style="color: #10b981; font-weight: bold; margin-left: 10px;">${rating}.0 ★</span>
            </div>
            <p>${comment}</p>
        `;
        userReviewsList.prepend(reviewItem);
    }

    document.getElementById("submitReviewForm").reset();
    showToast("Review submitted successfully! Thank you ⭐");
}

// -------------------------------------------------------------
// 5. USER PROFILE & SELLER DASHBOARD CONTROLLERS
// -------------------------------------------------------------
function openUserProfilePage() {
    if (!requireAuth()) return;

    const custNameBig = document.getElementById("custNameBig");
    const custEmailBig = document.getElementById("custEmailBig");
    const custAvatarBig = document.getElementById("custAvatarBig");
    const custProfilePhone = document.getElementById("custProfilePhone");
    const custProfileAddress = document.getElementById("custProfileAddress");

    if (custNameBig) custNameBig.textContent = currentUser.name || "Customer Account";
    if (custEmailBig) custEmailBig.textContent = currentUser.email || "";
    if (custAvatarBig) custAvatarBig.textContent = (currentUser.name || "C").charAt(0).toUpperCase();
    if (custProfilePhone) custProfilePhone.value = currentUser.phone || "";
    if (custProfileAddress) custProfileAddress.value = currentUser.address || "";

    fetchCustomerOrdersForProfile();
    renderProfileWishlistGrid();
    switchSpaView("userProfileView");
}

function renderProfileWishlistGrid() {
    const profileWishlistGrid = document.getElementById("profileWishlistGrid");
    if (!profileWishlistGrid) return;

    if (wishlist.length === 0) {
        profileWishlistGrid.innerHTML = `<p style="padding: 20px; color: #64748b; grid-column: 1 / -1;">Your wishlist is currently empty.</p>`;
        return;
    }

    profileWishlistGrid.innerHTML = "";
    wishlist.forEach(product => {
        const id = product._id || product.id;
        const card = document.createElement("div");
        card.className = "product-card";
        card.innerHTML = `
            <div class="card-img-container" onclick="openProductDetailView('${id}')">
                ${product.image ? `<img src="${product.image}">` : getProductIcon(product)}
            </div>
            <div class="product-info">
                <h3 class="product-title">${product.name}</h3>
                <div class="price-container">
                    <span class="curr-price">₹${Number(product.price).toLocaleString("en-IN")}</span>
                </div>
            </div>
            <div class="card-actions">
                <button class="btn-add-cart" onclick="addToCart('${id}')">Move to Cart</button>
                <button class="cancel-order-btn" onclick="toggleWishlist('${id}')">Remove</button>
            </div>
        `;
        profileWishlistGrid.appendChild(card);
    });
}

async function fetchCustomerOrdersForProfile() {
    const custOrdersList = document.getElementById("custOrdersList");
    if (!custOrdersList) return;

    let ordersList = [...customerOrders];

    try {
        const response = await fetch(`${API_BASE_URL}/orders/my-orders`, {
            headers: { "Authorization": `Bearer ${authToken}` }
        });

        const data = await response.json();
        const apiOrders = data.orders || (Array.isArray(data) ? data : []);
        if (apiOrders.length > 0) ordersList = apiOrders;
    } catch (e) {
        console.warn("Order backend fetch note:", e.message);
    }

    const localStatusUpdates = JSON.parse(localStorage.getItem("shopez_order_statuses") || "{}");
    ordersList = ordersList.map(o => {
        if (localStatusUpdates[o._id]) o.orderStatus = localStatusUpdates[o._id];
        return o;
    });

    if (ordersList.length > 0) {
        renderOrdersList(ordersList);
    } else {
        custOrdersList.innerHTML = `<p style="padding: 20px; color: #64748b;">No orders placed yet.</p>`;
    }
}

function renderOrdersList(orders) {
    const custOrdersList = document.getElementById("custOrdersList");
    if (!custOrdersList) return;

    custOrdersList.innerHTML = "";

    orders.forEach(order => {
        const rawId = String(order._id || order.id || "892415");
        const orderId = "ORD-" + rawId.slice(-6).toUpperCase();
        const dateStr = new Date(order.createdAt || Date.now()).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
        const status = order.orderStatus || "PLACED";

        let progressPct = "25%";
        if (status === "PROCESSING") progressPct = "50%";
        if (status === "SHIPPED") progressPct = "75%";
        if (status === "DELIVERED") progressPct = "100%";

        const canCancel = status !== "DELIVERED" && status !== "CANCELLED";

        const card = document.createElement("div");
        card.className = "order-card";

        const itemsHtml = (order.items || []).map(i => `
            <div class="order-item-detail">
                <div class="order-item-img">${i.image ? `<img src="${i.image}">` : '📦'}</div>
                <div>
                    <strong>${i.name}</strong>
                    <p style="font-size: 13px; color: #64748b;">Qty: ${i.quantity} × ₹${Number(i.price).toLocaleString("en-IN")}</p>
                </div>
            </div>
        `).join("");

        card.innerHTML = `
            <div class="order-card-header">
                <div><strong>${orderId}</strong> <span style="color:#64748b;">(${dateStr})</span></div>
                <div style="display: flex; align-items: center; gap: 10px;">
                    <span style="background:${status === 'CANCELLED' ? '#fee2e2' : '#d1fae5'}; color:${status === 'CANCELLED' ? '#ef4444' : '#065f46'}; padding:4px 10px; border-radius:10px; font-weight:bold;">${status}</span>
                    ${canCancel ? `<button class="cancel-order-btn" onclick="cancelCustomerOrder('${order._id || order.id}')">❌ Cancel Order</button>` : ''}
                </div>
            </div>
            <div class="order-card-body">
                ${itemsHtml}
                ${status !== 'CANCELLED' ? `
                <div class="order-tracker-stepper">
                    <div class="stepper-bar-container">
                        <div class="stepper-line"><div class="stepper-progress" style="width: ${progressPct};"></div></div>
                        <div class="stepper-step completed"><div class="step-circle">✓</div><span class="step-title">Placed</span></div>
                        <div class="stepper-step ${['PROCESSING', 'SHIPPED', 'DELIVERED'].includes(status) ? 'completed' : 'active'}"><div class="step-circle">${['PROCESSING', 'SHIPPED', 'DELIVERED'].includes(status) ? '✓' : '2'}</div><span class="step-title">Packed</span></div>
                        <div class="stepper-step ${['SHIPPED', 'DELIVERED'].includes(status) ? 'completed' : ''}"><div class="step-circle">${['SHIPPED', 'DELIVERED'].includes(status) ? '✓' : '3'}</div><span class="step-title">Shipped</span></div>
                        <div class="stepper-step ${status === 'DELIVERED' ? 'completed' : ''}"><div class="step-circle">${status === 'DELIVERED' ? '✓' : '4'}</div><span class="step-title">Delivered</span></div>
                    </div>
                </div>
                ` : `<p style="color: #ef4444; font-weight: bold; margin-top: 10px;">Order Cancelled</p>`}
            </div>
        `;
        custOrdersList.appendChild(card);
    });
}

function cancelCustomerOrder(orderId) {
    if (!confirm("Are you sure you want to cancel this order?")) return;

    updateSellerOrderStatus(orderId, "CANCELLED");
    showToast("Order cancelled successfully.");
    fetchCustomerOrdersForProfile();
}

function openSellerProfilePage() {
    setRoleMode("seller");

    const sellerNameBig = document.getElementById("sellerNameBig");
    const sellerCompanyBig = document.getElementById("sellerCompanyBig");
    const sellerEmailBig = document.getElementById("sellerEmailBig");
    const sellerCompNameInput = document.getElementById("sellerCompNameInput");
    const sellerCompPhoneInput = document.getElementById("sellerCompPhoneInput");
    const sellerCompAddrInput = document.getElementById("sellerCompAddrInput");

    if (currentUser) {
        if (sellerNameBig) sellerNameBig.textContent = currentUser.name || "Seller Admin";
        if (sellerCompanyBig) sellerCompanyBig.textContent = "Company: " + (currentUser.companyName || "Royal Electronics Store");
        if (sellerEmailBig) sellerEmailBig.textContent = currentUser.email || "seller@example.com";
        if (sellerCompNameInput) sellerCompNameInput.value = currentUser.companyName || "Royal Electronics Store";
        if (sellerCompPhoneInput) sellerCompPhoneInput.value = currentUser.phone || "";
        if (sellerCompAddrInput) sellerCompAddrInput.value = currentUser.address || "";
    }

    renderSellerInventoryTable();
    fetchSellerCustomerOrders();
    renderSellerPersonalOrders();
    switchSpaView("sellerProfileView");
}

function renderSellerPersonalOrders() {
    const container = document.getElementById("sellerPersonalOrdersList");
    if (!container) return;

    if (customerOrders.length === 0) {
        container.innerHTML = `<p style="padding: 15px; color: #64748b;">No personal purchases placed yet.</p>`;
        return;
    }

    renderOrdersListInContainer(customerOrders, container);
}

function renderOrdersListInContainer(orders, container) {
    container.innerHTML = "";

    orders.forEach(order => {
        const rawId = String(order._id || order.id || "892415");
        const orderId = "ORD-" + rawId.slice(-6).toUpperCase();
        const dateStr = new Date(order.createdAt || Date.now()).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
        const status = order.orderStatus || "PLACED";

        let progressPct = "25%";
        if (status === "PROCESSING") progressPct = "50%";
        if (status === "SHIPPED") progressPct = "75%";
        if (status === "DELIVERED") progressPct = "100%";

        const canCancel = status !== "DELIVERED" && status !== "CANCELLED";

        const card = document.createElement("div");
        card.className = "order-card";

        const itemsHtml = (order.items || []).map(i => `
            <div class="order-item-detail">
                <div class="order-item-img">${i.image ? `<img src="${i.image}">` : '📦'}</div>
                <div>
                    <strong>${i.name}</strong>
                    <p style="font-size: 13px; color: #64748b;">Qty: ${i.quantity} × ₹${Number(i.price).toLocaleString("en-IN")}</p>
                </div>
            </div>
        `).join("");

        card.innerHTML = `
            <div class="order-card-header">
                <div><strong>${orderId}</strong> <span style="color:#64748b;">(${dateStr})</span></div>
                <div style="display: flex; align-items: center; gap: 10px;">
                    <span style="background:${status === 'CANCELLED' ? '#fee2e2' : '#d1fae5'}; color:${status === 'CANCELLED' ? '#ef4444' : '#065f46'}; padding:4px 10px; border-radius:10px; font-weight:bold;">${status}</span>
                    ${canCancel ? `<button class="cancel-order-btn" onclick="cancelCustomerOrder('${order._id || order.id}')">❌ Cancel Order</button>` : ''}
                </div>
            </div>
            <div class="order-card-body">
                ${itemsHtml}
                ${status !== 'CANCELLED' ? `
                <div class="order-tracker-stepper">
                    <div class="stepper-bar-container">
                        <div class="stepper-line"><div class="stepper-progress" style="width: ${progressPct};"></div></div>
                        <div class="stepper-step completed"><div class="step-circle">✓</div><span class="step-title">Placed</span></div>
                        <div class="stepper-step ${['PROCESSING', 'SHIPPED', 'DELIVERED'].includes(status) ? 'completed' : 'active'}"><div class="step-circle">${['PROCESSING', 'SHIPPED', 'DELIVERED'].includes(status) ? '✓' : '2'}</div><span class="step-title">Packed</span></div>
                        <div class="stepper-step ${['SHIPPED', 'DELIVERED'].includes(status) ? 'completed' : ''}"><div class="step-circle">${['SHIPPED', 'DELIVERED'].includes(status) ? '✓' : '3'}</div><span class="step-title">Shipped</span></div>
                        <div class="stepper-step ${status === 'DELIVERED' ? 'completed' : ''}"><div class="step-circle">${status === 'DELIVERED' ? '✓' : '4'}</div><span class="step-title">Delivered</span></div>
                    </div>
                </div>
                ` : `<p style="color: #ef4444; font-weight: bold; margin-top: 10px;">Order Cancelled</p>`}
            </div>
        `;
        container.appendChild(card);
    });
}

function renderSellerInventoryTable() {
    const tbody = document.getElementById("sellerInventoryTableBody");
    const sDashProducts = document.getElementById("sDashProducts");
    const sDashLowStock = document.getElementById("sDashLowStock");
    const sellerStockWarningBanner = document.getElementById("sellerStockWarningBanner");
    const sellerStockWarningText = document.getElementById("sellerStockWarningText");
    if (!tbody) return;

    let lowStockCount = 0;
    let outOfStockCount = 0;
    tbody.innerHTML = "";

    const sellerCompName = currentUser?.companyName || "Apple Authorised Store";
    const sellerProducts = products.filter(p => !p.companyName || p.companyName.toLowerCase().includes(sellerCompName.toLowerCase()) || sellerCompName.toLowerCase().includes((p.companyName || '').toLowerCase()));

    const displayList = sellerProducts.length > 0 ? sellerProducts : products;

    displayList.forEach(product => {
        const id = product._id || product.id;
        const stock = Number(product.stock || 0);
        if (stock < 10 && stock > 0) lowStockCount++;
        if (stock <= 0) outOfStockCount++;

        let statusPillClass = "in-stock";
        let statusPillText = "✔ In Stock";
        if (stock < 10 && stock > 0) { statusPillClass = "low-stock"; statusPillText = "⚠️ Low Stock"; }
        if (stock <= 0) { statusPillClass = "out-stock"; statusPillText = "❌ Out of Stock"; }

        const tr = document.createElement("tr");
        tr.innerHTML = `
            <td>
                <div style="display: flex; align-items: center; gap: 10px;">
                    <div style="width: 40px; height: 40px; background: #f1f5f9; border-radius: 4px; display: flex; align-items: center; justify-content: center; overflow: hidden;">
                        ${product.image ? `<img src="${product.image}" style="max-width:100%; max-height:100%;">` : '📦'}
                    </div>
                    <div>
                        <strong>${product.name}</strong>
                        <div style="font-size: 11px; color: #64748b;">${product.companyName || 'ShopEZ Store'}</div>
                    </div>
                </div>
            </td>
            <td><strong>${product.category || 'General'}</strong><br><small style="color: #64748b;">Brand: ${product.brand || 'ShopEZ'}</small></td>
            <td><strong style="color: #0f172a;">₹${Number(product.price).toLocaleString("en-IN")}</strong></td>
            <td>
                <div style="display: flex; align-items: center; gap: 6px;">
                    <button class="stock-adjust-btn" onclick="adjustStockQty('${id}', -1)">-</button>
                    <span style="font-weight: bold; ${stock <= 0 ? 'color: #ef4444;' : ''}">${stock}</span>
                    <button class="stock-adjust-btn" onclick="adjustStockQty('${id}', 1)">+</button>
                </div>
            </td>
            <td><span class="stock-pill ${statusPillClass}">${statusPillText}</span></td>
            <td>
                <button class="cancel-order-btn" onclick="deleteProduct('${id}', event); renderSellerInventoryTable();">Delete</button>
                ${stock <= 0 ? `<button class="submit-btn" style="padding: 4px 8px; font-size: 11px; margin-left: 4px;" onclick="adjustStockQty('${id}', 10)">+ Restock 10</button>` : ''}
            </td>
        `;
        tbody.appendChild(tr);
    });

    if (sDashProducts) sDashProducts.textContent = `${displayList.length} Items`;
    if (sDashLowStock) sDashLowStock.textContent = `${lowStockCount + outOfStockCount} Item${(lowStockCount + outOfStockCount) !== 1 ? 's' : ''}`;

    if (outOfStockCount > 0 && sellerStockWarningBanner) {
        sellerStockWarningBanner.style.display = "block";
        if (sellerStockWarningText) sellerStockWarningText.textContent = `⚠️ Warning: ${outOfStockCount} product(s) are completely OUT OF STOCK! Click "+ Restock" or adjust stock quantity to allow customers to buy.`;
    } else if (sellerStockWarningBanner) {
        sellerStockWarningBanner.style.display = "none";
    }
}

function adjustStockQty(id, delta) {
    const product = products.find(p => (p._id || p.id) === id);
    if (!product) return;

    product.stock = Math.max(0, Number(product.stock || 0) + delta);
    renderSellerInventoryTable();
    filterAndDisplayProducts();
    showToast(`Stock updated for ${product.name.slice(0, 18)}... (${product.stock} left)`);
}

async function fetchSellerCustomerOrders() {
    const sellerCustomerOrdersList = document.getElementById("sellerCustomerOrdersList");
    if (!sellerCustomerOrdersList) return;

    let ordersList = [...customerOrders];

    try {
        const response = await fetch(`${API_BASE_URL}/orders/admin/all`);
        const data = await response.json();
        const apiOrders = Array.isArray(data) ? data : (data.orders || []);
        if (apiOrders.length > 0) ordersList = apiOrders;
    } catch (e) {
        console.warn("Seller order fetch note:", e.message);
    }

    if (ordersList.length > 0) {
        renderSellerOrdersList(ordersList);
    } else {
        sellerCustomerOrdersList.innerHTML = `<p style="padding: 20px; color: #64748b;">No customer orders received yet.</p>`;
    }
}

function renderSellerOrdersList(orders) {
    const sellerCustomerOrdersList = document.getElementById("sellerCustomerOrdersList");
    if (!sellerCustomerOrdersList) return;

    sellerCustomerOrdersList.innerHTML = "";

    orders.forEach(order => {
        const rawId = String(order._id || order.id || "892415");
        const orderId = "ORD-" + rawId.slice(-6).toUpperCase();
        const localStatusUpdates = JSON.parse(localStorage.getItem("shopez_order_statuses") || "{}");
        const status = localStatusUpdates[order._id || order.id] || order.orderStatus || "PLACED";

        const cust = order.customerDetails || { name: "Harsha Vardhan", phone: "9876543210" };
        const address = order.shippingAddress || "Flat 402, Royal Residency, Indiranagar, Bangalore - 560038";

        const card = document.createElement("div");
        card.className = "order-card";
        card.innerHTML = `
            <div class="order-card-header">
                <strong>${orderId}</strong>
                <div style="display: flex; align-items: center; gap: 10px;">
                    <button class="back-btn" style="margin: 0; padding: 4px 10px; font-size: 12px;" onclick="toggleCustomerDetailsDrawer('${order._id || order.id}')">👤 View Customer Shipping Details</button>
                    <select class="status-update-select" onchange="updateSellerOrderStatus('${order._id || order.id}', this.value)">
                        <option value="PLACED" ${status === 'PLACED' ? 'selected' : ''}>1. PLACED</option>
                        <option value="PROCESSING" ${status === 'PROCESSING' ? 'selected' : ''}>2. PACKED</option>
                        <option value="SHIPPED" ${status === 'SHIPPED' ? 'selected' : ''}>3. SHIPPED</option>
                        <option value="DELIVERED" ${status === 'DELIVERED' ? 'selected' : ''}>4. DELIVERED</option>
                        <option value="CANCELLED" ${status === 'CANCELLED' ? 'selected' : ''}>CANCELLED</option>
                    </select>
                </div>
            </div>

            <!-- Expandable Customer Contact Details -->
            <div class="cust-details-box" id="custDetailsBox_${order._id || order.id}">
                <h4 style="color: #6366f1; margin-bottom: 6px;">Customer Delivery Information</h4>
                <p><strong>Customer Name:</strong> ${cust.name || 'Harsha Vardhan'}</p>
                <p><strong>Mobile Phone:</strong> 📞 ${cust.phone || '9876543210'}</p>
                <p><strong>Shipping Address:</strong> 📍 ${address}</p>
                <p><strong>Payment Mode:</strong> 💳 ${order.paymentMethod || 'UPI / Cash On Delivery'}</p>
            </div>
        `;
        sellerCustomerOrdersList.appendChild(card);
    });
}

function toggleCustomerDetailsDrawer(orderId) {
    const box = document.getElementById(`custDetailsBox_${orderId}`);
    if (box) box.classList.toggle("open");
}

async function updateSellerOrderStatus(orderId, newStatus) {
    const localStatusUpdates = JSON.parse(localStorage.getItem("shopez_order_statuses") || "{}");
    localStatusUpdates[orderId] = newStatus;
    localStorage.setItem("shopez_order_statuses", JSON.stringify(localStatusUpdates));

    customerOrders = customerOrders.map(o => {
        if (o._id === orderId || o.id === orderId) o.orderStatus = newStatus;
        return o;
    });
    localStorage.setItem("shopez_customer_orders", JSON.stringify(customerOrders));

    try {
        await fetch(`${API_BASE_URL}/orders/admin/${orderId}/status`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ orderStatus: newStatus })
        });
        showToast(`Shipment status updated to "${newStatus}"! 🚚`);
    } catch (err) {
        showToast(`Shipment status updated to "${newStatus}"! 🚚`);
    }
}

// -------------------------------------------------------------
// 6. MASTER SYSTEM ADMIN PORTAL CONTROLLER
// -------------------------------------------------------------
function openAdminDashboardPage() {
    setRoleMode("admin");
    switchSpaView("adminDashboardView");

    try { renderAdminUsersTable(); } catch (e) { console.warn("Admin Users note:", e); }
    try { renderAdminInventoryTable(); } catch (e) { console.warn("Admin Inventory note:", e); }
    try { renderAdminOrdersList(); } catch (e) { console.warn("Admin Orders note:", e); }
}

function renderAdminUsersTable() {
    const tbody = document.getElementById("adminUsersTableBody");
    const adminTotalUsers = document.getElementById("adminTotalUsers");
    if (!tbody) return;

    tbody.innerHTML = "";
    systemUsersList.forEach(user => {
        const tr = document.createElement("tr");
        tr.innerHTML = `
            <td><strong>${user.name}</strong></td>
            <td>${user.email}</td>
            <td>
                <span class="stock-pill ${user.role === 'admin' ? 'out-stock' : (user.role === 'seller' ? 'low-stock' : 'in-stock')}">
                    ${user.role.toUpperCase()}
                </span>
            </td>
            <td>${user.companyName || '-'}</td>
            <td>
                <button class="submit-btn" style="padding: 4px 8px; font-size: 11px;" onclick="changeUserRole('${user._id}', '${user.role === 'seller' ? 'customer' : 'seller'}')">
                    ${user.role === 'seller' ? 'Make Customer' : 'Promote Seller'}
                </button>
            </td>
        `;
        tbody.appendChild(tr);
    });

    if (adminTotalUsers) adminTotalUsers.textContent = `${systemUsersList.length} Accounts`;
}

function changeUserRole(userId, newRole) {
    const user = systemUsersList.find(u => u._id === userId);
    if (!user) return;

    user.role = newRole;
    if (newRole === "seller" && !user.companyName) user.companyName = user.name + " Store";

    renderAdminUsersTable();
    showToast(`User ${user.name} updated to role "${newRole.toUpperCase()}"!`);
}

function renderAdminInventoryTable() {
    const tbody = document.getElementById("adminInventoryTableBody");
    const adminTotalProducts = document.getElementById("adminTotalProducts");
    if (!tbody) return;

    tbody.innerHTML = "";
    products.forEach(product => {
        const id = product._id || product.id;
        const tr = document.createElement("tr");
        tr.innerHTML = `
            <td>
                <div style="display: flex; align-items: center; gap: 10px;">
                    <div style="width: 36px; height: 36px; background: #f1f5f9; border-radius: 4px; display: flex; align-items: center; justify-content: center;">
                        ${product.image ? `<img src="${product.image}" style="max-width:100%; max-height:100%;">` : '📦'}
                    </div>
                    <strong>${product.name}</strong>
                </div>
            </td>
            <td>${product.companyName || 'ShopEZ Store'}</td>
            <td>${product.category || 'General'}</td>
            <td><strong>₹${Number(product.price).toLocaleString("en-IN")}</strong></td>
            <td>${product.stock || 0}</td>
            <td><button class="cancel-order-btn" onclick="deleteProduct('${id}', event); renderAdminInventoryTable();">Delete</button></td>
        `;
        tbody.appendChild(tr);
    });

    if (adminTotalProducts) adminTotalProducts.textContent = `${products.length} Items`;
}

function renderAdminOrdersList() {
    const container = document.getElementById("adminOrdersList");
    const adminTotalOrders = document.getElementById("adminTotalOrders");
    const adminTotalRevenue = document.getElementById("adminTotalRevenue");
    if (!container) return;

    container.innerHTML = "";

    let totalRev = 0;
    customerOrders.forEach(order => {
        totalRev += order.totalAmount || 0;
        const rawId = String(order._id || order.id || "892415");
        const orderId = "ORD-" + rawId.slice(-6).toUpperCase();
        const status = order.orderStatus || "PLACED";

        const card = document.createElement("div");
        card.className = "order-card";
        card.innerHTML = `
            <div class="order-card-header">
                <div><strong>${orderId}</strong> - ₹${Number(order.totalAmount || 0).toLocaleString("en-IN")}</div>
                <select class="status-update-select" onchange="updateSellerOrderStatus('${order._id || order.id}', this.value); renderAdminOrdersList();">
                    <option value="PLACED" ${status === 'PLACED' ? 'selected' : ''}>PLACED</option>
                    <option value="PROCESSING" ${status === 'PROCESSING' ? 'selected' : ''}>PACKED</option>
                    <option value="SHIPPED" ${status === 'SHIPPED' ? 'selected' : ''}>SHIPPED</option>
                    <option value="DELIVERED" ${status === 'DELIVERED' ? 'selected' : ''}>DELIVERED</option>
                    <option value="CANCELLED" ${status === 'CANCELLED' ? 'selected' : ''}>CANCELLED</option>
                </select>
            </div>
        `;
        container.appendChild(card);
    });

    if (adminTotalOrders) adminTotalOrders.textContent = `${customerOrders.length} Orders`;
    if (adminTotalRevenue) adminTotalRevenue.textContent = "₹" + totalRev.toLocaleString("en-IN");
}

// -------------------------------------------------------------
// 7. FETCH & DISPLAY PRODUCTS
// -------------------------------------------------------------
async function fetchProducts() {
    if (productGrid) {
        productGrid.innerHTML = "<p class='loading-spinner'>Loading ShopEZ Store Items...</p>";
    }

    try {
        const response = await fetch(`${API_BASE_URL}/products`);
        if (!response.ok) throw new Error(`HTTP Error ${response.status}`);

        const data = await response.json();
        if (data.products && Array.isArray(data.products)) {
            products = data.products;
        } else if (Array.isArray(data)) {
            products = data;
        } else {
            products = defaultFallbackProducts;
        }

        updateBackendStatus(true, data.fallback ? "Offline Mode" : "Online MongoDB");
        filterAndDisplayProducts();

    } catch (error) {
        console.warn("Backend API offline. Using fallback products:", error.message);
        products = defaultFallbackProducts;
        updateBackendStatus(false, error.message);
        filterAndDisplayProducts();
    }
}

function updateBackendStatus(isConnected, note = "") {
    const statusEl = document.getElementById("backendStatus");
    if (!statusEl) return;

    const currentOrigin = (API_BASE_URL === "/api") ? window.location.origin : API_BASE_URL.replace("/api", "");

    if (isConnected) {
        statusEl.innerHTML = `<span style="background: #d1fae5; color: #065f46; padding: 4px 12px; border-radius: 20px; font-size: 12px; font-weight: bold;">● Backend Connected (${currentOrigin}) ${note ? '[' + note + ']' : ''}</span>`;
    } else {
        statusEl.innerHTML = `<span style="background: #fef3c7; color: #92400e; padding: 4px 12px; border-radius: 20px; font-size: 12px; font-weight: bold;">● Standalone Store Mode (${currentOrigin})</span>`;
    }
}

function filterAndDisplayProducts() {
    if (!productGrid) return;

    const searchInput = document.getElementById("searchInput");
    const searchCatSelect = document.getElementById("searchCategorySelect");
    const minPriceInput = document.getElementById("minPriceInput");
    const maxPriceInput = document.getElementById("maxPriceInput");

    const query = searchInput ? searchInput.value.toLowerCase().trim() : "";
    const selectedDropdownCat = searchCatSelect ? searchCatSelect.value : "All";
    const minPrice = minPriceInput && minPriceInput.value ? Number(minPriceInput.value) : 0;
    const maxPrice = maxPriceInput && maxPriceInput.value ? Number(maxPriceInput.value) : Infinity;

    let list = [...products];

    if (selectedCategory !== "All") {
        list = list.filter(p => (p.category || "").toLowerCase() === selectedCategory.toLowerCase());
    } else if (selectedDropdownCat !== "All") {
        list = list.filter(p => (p.category || "").toLowerCase() === selectedDropdownCat.toLowerCase());
    }

    list = list.filter(p => p.price >= minPrice && p.price <= maxPrice);

    if (query) {
        list = list.filter(p =>
            (p.name && p.name.toLowerCase().includes(query)) ||
            (p.description && p.description.toLowerCase().includes(query)) ||
            (p.brand && p.brand.toLowerCase().includes(query))
        );
    }

    if (currentSort === "price-low") {
        list.sort((a, b) => a.price - b.price);
    } else if (currentSort === "price-high") {
        list.sort((a, b) => b.price - a.price);
    } else if (currentSort === "discount") {
        list.sort((a, b) => (b.discount || 0) - (a.discount || 0));
    } else if (currentSort === "rating") {
        list.sort((a, b) => (b.rating || 0) - (a.rating || 0));
    }

    displayProductCards(list);
}

function displayProductCards(list) {
    productGrid.innerHTML = "";

    if (!list || list.length === 0) {
        productGrid.innerHTML = `
            <div style="grid-column: 1 / -1; text-align: center; padding: 40px; background: white; border-radius: 8px;">
                <h3>No products found</h3>
                <p style="color: #64748b; margin-top: 6px;">Try adjusting your search terms, price range, or category filter.</p>
            </div>
        `;
        return;
    }

    list.forEach(product => {
        const id = product._id || product.id;
        const origPrice = product.originalPrice || Math.round(product.price * 1.25);
        const discPercent = product.discount || Math.round(((origPrice - product.price) / origPrice) * 100);
        const isOut = (product.stock || 0) <= 0;
        const badgeText = isOut ? "OUT OF STOCK" : (product.badge || (discPercent >= 30 ? `${discPercent}% OFF` : ""));
        const isWishlisted = wishlist.some(item => (item._id || item.id) === id);

        const card = document.createElement("div");
        card.className = "product-card";

        card.innerHTML = `
            ${badgeText ? `<span class="badge-tag" style="${isOut ? 'background:#ef4444;' : ''}">${badgeText}</span>` : ""}
            <button class="wishlist-heart-btn customer-only ${isWishlisted ? 'active' : ''}" title="Add to Wishlist" onclick="toggleWishlist('${id}', event)">
                ${isWishlisted ? '❤️' : '🤍'}
            </button>

            <div class="card-img-container" onclick="openProductDetailView('${id}')">
                ${product.image && (product.image.startsWith("http") || product.image.startsWith("data:"))
                    ? `<img src="${product.image}" alt="${product.name}" loading="lazy">`
                    : `<span class="card-emoji">${getProductIcon(product)}</span>`
                }
            </div>

            <div class="product-info" onclick="openProductDetailView('${id}')">
                <span class="product-brand">${product.brand || "ShopEZ"}</span>
                <h3 class="product-title">${product.name}</h3>
                <div style="font-size: 11px; color: #64748b; margin-bottom: 4px;">Sold by: ${product.companyName || 'Official Store'}</div>

                <div class="rating-pill">
                    ${product.rating || 4.5} ★
                    <span class="rating-count">(${Number(product.reviewsCount || 120).toLocaleString("en-IN")})</span>
                </div>

                <div class="price-container">
                    <span class="curr-price">₹${Number(product.price).toLocaleString("en-IN")}</span>
                    <span class="orig-price">₹${Number(origPrice).toLocaleString("en-IN")}</span>
                    ${discPercent > 0 ? `<span class="disc-percent">${discPercent}% off</span>` : ""}
                </div>
            </div>

            <div class="card-actions">
                <button class="btn-add-cart" onclick="addToCart('${id}')" ${isOut ? 'disabled style="opacity:0.5;"' : ''}>Add to Cart</button>
                <button class="btn-buy-now" onclick="buyNowDirect('${id}')" ${isOut ? 'disabled style="opacity:0.5;"' : ''}>Buy Now</button>
            </div>
        `;

        productGrid.appendChild(card);
    });

    document.querySelectorAll(".customer-only").forEach(el => {
        el.style.display = (activeRoleMode === "seller" || activeRoleMode === "admin") ? "none" : "";
    });
}

// -------------------------------------------------------------
// 8. CART & CHECKOUT CONTROLLER
// -------------------------------------------------------------
function addToCart(id) {
    const product = products.find(item => (item._id || item.id) === id);
    if (!product) return;

    if (product.stock <= 0) {
        alert("Sorry! This product is currently out of stock.");
        return;
    }

    const existing = cart.find(item => (item._id || item.id) === id);

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    updateCartUI();
    showToast(`Added "${product.name.slice(0, 22)}..." to cart! 🛒`);
}

function buyNowDirect(id) {
    if (!requireAuth()) return;

    const product = products.find(item => (item._id || item.id) === id);
    if (!product) return;

    if (product.stock <= 0) {
        alert("Sorry! This product is currently out of stock.");
        return;
    }

    cart = [{ ...product, quantity: 1 }];
    updateCartUI();
    openCheckoutPage();
}

function updateCartUI() {
    let count = 0;
    let totalMrp = 0;
    let totalPrice = 0;

    cart.forEach(item => {
        const itemMrp = item.originalPrice || Math.round(item.price * 1.25);
        count += item.quantity;
        totalMrp += itemMrp * item.quantity;
        totalPrice += item.price * item.quantity;
    });

    if (cartCount) cartCount.textContent = count;
    if (modalCartCount) modalCartCount.textContent = count;

    const summaryMrp = document.getElementById("summaryMrp");
    const summarySavings = document.getElementById("summarySavings");
    const summaryTotal = document.getElementById("summaryTotal");

    const savings = totalMrp - totalPrice;

    if (summaryMrp) summaryMrp.textContent = "₹" + totalMrp.toLocaleString("en-IN");
    if (summarySavings) summarySavings.textContent = "- ₹" + savings.toLocaleString("en-IN");
    if (summaryTotal) summaryTotal.textContent = "₹" + totalPrice.toLocaleString("en-IN");

    renderCartItemsList();
}

function renderCartItemsList() {
    const cartItemsList = document.getElementById("cartItemsList");
    if (!cartItemsList) return;

    if (cart.length === 0) {
        cartItemsList.innerHTML = `<p class="empty-cart-msg">Your shopping cart is currently empty.</p>`;
        return;
    }

    cartItemsList.innerHTML = "";

    cart.forEach(item => {
        const id = item._id || item.id;
        const row = document.createElement("div");
        row.className = "cart-item-row";

        row.innerHTML = `
            <div class="cart-item-left">
                <div class="cart-item-img">
                    ${item.image && (item.image.startsWith("http") || item.image.startsWith("data:"))
                        ? `<img src="${item.image}" alt="${item.name}">`
                        : getProductIcon(item)
                    }
                </div>
                <div>
                    <h4 style="font-size: 14px; font-weight: 600;">${item.name}</h4>
                    <span style="font-weight: 800; color: #212121;">₹${(item.price * item.quantity).toLocaleString("en-IN")}</span>
                </div>
            </div>
            <div class="qty-controls">
                <button class="qty-btn" onclick="changeQty('${id}', -1)">-</button>
                <span style="font-weight: bold; font-size: 14px;">${item.quantity}</span>
                <button class="qty-btn" onclick="changeQty('${id}', 1)">+</button>
            </div>
        `;

        cartItemsList.appendChild(row);
    });
}

function changeQty(id, delta) {
    const item = cart.find(i => (i._id || i.id) === id);
    if (!item) return;

    item.quantity += delta;
    if (item.quantity <= 0) {
        cart = cart.filter(i => (i._id || i.id) !== id);
    }
    updateCartUI();
}

// -------------------------------------------------------------
// 9. DEDICATED FULL-PAGE CHECKOUT & REAL PAYMENT CONTROLLER
// -------------------------------------------------------------
function openCheckoutPage() {
    if (!requireAuth()) return;

    if (cart.length === 0) {
        alert("Your cart is empty! Please add items first.");
        return;
    }

    closeAllModals();

    let total = 0;
    cart.forEach(item => total += item.price * item.quantity);

    const pgFinalTotal = document.getElementById("pgFinalTotal");
    if (pgFinalTotal) pgFinalTotal.textContent = "₹" + total.toLocaleString("en-IN");

    if (currentUser) {
        if (currentUser.name && document.getElementById("pgCustName")) document.getElementById("pgCustName").value = currentUser.name;
        if (currentUser.phone && document.getElementById("pgCustPhone")) document.getElementById("pgCustPhone").value = currentUser.phone;
        if (currentUser.address && document.getElementById("pgCustAddress")) document.getElementById("pgCustAddress").value = currentUser.address;
    }

    document.getElementById("pgStepAddress").style.display = "block";
    document.getElementById("pgStepPayment").style.display = "none";
    document.getElementById("pgStepProcessing").style.display = "none";

    switchSpaView("checkoutView");
}

function handlePgAddressSubmit() {
    const name = document.getElementById("pgCustName").value.trim();
    const phone = document.getElementById("pgCustPhone").value.trim();
    const pincode = document.getElementById("pgCustPincode").value.trim();
    const city = document.getElementById("pgCustCity").value.trim();
    const address = document.getElementById("pgCustAddress").value.trim();

    if (!name || !phone || !pincode || !city || !address) {
        alert("Please complete all shipping address fields!");
        return;
    }

    document.getElementById("pgStepAddress").style.display = "none";
    document.getElementById("pgStepPayment").style.display = "block";
}

function switchPaymentSubForm(method) {
    document.querySelectorAll(".pay-sub-form").forEach(f => f.style.display = "none");
    const target = document.getElementById(`subForm${method}`);
    if (target) target.style.display = "block";

    document.querySelectorAll(".pay-option").forEach(opt => {
        opt.classList.remove("active");
        const radio = opt.querySelector("input[type='radio']");
        if (radio && radio.value === method) {
            opt.classList.add("active");
            radio.checked = true;
        }
    });
}

async function handlePgPayAndPlaceOrder() {
    if (!currentUser || !authToken) {
        alert("Please sign in first to place your order!");
        requireAuth();
        return;
    }

    const selectedPayOption = document.querySelector("input[name='pgPayMethod']:checked");
    const payMethod = selectedPayOption ? selectedPayOption.value : "RAZORPAY";

    // Validate payment sub-forms
    if (payMethod === "UPI") {
        const upiVal = document.getElementById("upiIdInput")?.value.trim();
        if (!upiVal) {
            alert("Please enter a valid VPA / UPI ID (e.g. user@paytm or 9876543210@upi)!");
            return;
        }
    } else if (payMethod === "CARD") {
        const cardNum = document.getElementById("cardNumberInput")?.value.trim();
        const expiry = document.getElementById("cardExpiryInput")?.value.trim();
        const cvv = document.getElementById("cardCvvInput")?.value.trim();
        if (!cardNum || !expiry || !cvv) {
            alert("Please complete all Credit/Debit Card payment details!");
            return;
        }
    }

    const name = document.getElementById("pgCustName").value.trim();
    const phone = document.getElementById("pgCustPhone").value.trim();
    const address = document.getElementById("pgCustAddress").value.trim();
    const city = document.getElementById("pgCustCity").value.trim();

    let totalAmount = 0;
    cart.forEach(i => totalAmount += i.price * i.quantity);

    const orderId = "ORD" + Math.floor(100000 + Math.random() * 900000);

    // If Razorpay selected, open Razorpay Modal Simulator!
    if (payMethod === "RAZORPAY") {
        const rzpPayableAmount = document.getElementById("rzpPayableAmount");
        const rzpOrderIdText = document.getElementById("rzpOrderIdText");
        const rzpPhoneInput = document.getElementById("rzpPhoneInput");
        const rzpEmailInput = document.getElementById("rzpEmailInput");

        if (rzpPayableAmount) rzpPayableAmount.textContent = "₹" + totalAmount.toLocaleString("en-IN");
        if (rzpOrderIdText) rzpOrderIdText.textContent = orderId;
        if (rzpPhoneInput) rzpPhoneInput.value = phone;
        if (rzpEmailInput && currentUser) rzpEmailInput.value = currentUser.email;

        document.getElementById("razorpayModal")?.classList.add("open");
        return;
    }

    document.getElementById("pgStepPayment").style.display = "none";
    document.getElementById("pgStepProcessing").style.display = "block";

    // Automatic Stock Quantity Reduction upon Order Placement
    cart.forEach(cartItem => {
        const prodId = cartItem._id || cartItem.id;
        const targetProd = products.find(p => (p._id || p.id) === prodId);
        if (targetProd) {
            targetProd.stock = Math.max(0, (targetProd.stock || 0) - cartItem.quantity);
        }
    });
    filterAndDisplayProducts();

    const txnId = "TXN-" + Math.floor(100000 + Math.random() * 900000);

    const newOrder = {
        _id: orderId,
        transactionId: txnId,
        items: [...cart],
        totalAmount,
        orderStatus: "PLACED",
        paymentStatus: "PAID",
        shippingAddress: `${address}, ${city} - ${document.getElementById("pgCustPincode").value.trim()}`,
        paymentMethod: payMethod,
        customerDetails: { name, phone },
        createdAt: new Date().toISOString()
    };

    customerOrders.unshift(newOrder);
    localStorage.setItem("shopez_customer_orders", JSON.stringify(customerOrders));

    setTimeout(async () => {
        try {
            await fetch(`${API_BASE_URL}/orders`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${authToken}`
                },
                body: JSON.stringify(newOrder)
            });
        } catch (err) {
            console.warn("Order server sync note:", err.message);
        }

        cart = [];
        updateCartUI();

        const successOrderId = document.getElementById("successOrderId");
        if (successOrderId) successOrderId.textContent = orderId;

        document.getElementById("orderSuccessModal").classList.add("open");
    }, 2000);
}

function processRazorpayOrderCompletion() {
    closeAllModals();

    const name = document.getElementById("pgCustName")?.value.trim() || currentUser?.name || "Customer";
    const phone = document.getElementById("pgCustPhone")?.value.trim() || "9876543210";
    const address = document.getElementById("pgCustAddress")?.value.trim() || "Delivery Address";
    const city = document.getElementById("pgCustCity")?.value.trim() || "City";
    const pincode = document.getElementById("pgCustPincode")?.value.trim() || "560001";

    let totalAmount = 0;
    cart.forEach(i => totalAmount += i.price * i.quantity);

    cart.forEach(cartItem => {
        const prodId = cartItem._id || cartItem.id;
        const targetProd = products.find(p => (p._id || p.id) === prodId);
        if (targetProd) {
            targetProd.stock = Math.max(0, (targetProd.stock || 0) - cartItem.quantity);
        }
    });
    filterAndDisplayProducts();

    const orderId = "ORD" + Math.floor(100000 + Math.random() * 900000);
    const txnId = "RZP-" + Math.floor(100000 + Math.random() * 900000);

    const newOrder = {
        _id: orderId,
        transactionId: txnId,
        items: [...cart],
        totalAmount,
        orderStatus: "PLACED",
        paymentStatus: "PAID",
        shippingAddress: `${address}, ${city} - ${pincode}`,
        paymentMethod: "RAZORPAY",
        customerDetails: { name, phone },
        createdAt: new Date().toISOString()
    };

    customerOrders.unshift(newOrder);
    localStorage.setItem("shopez_customer_orders", JSON.stringify(customerOrders));

    cart = [];
    updateCartUI();

    const successOrderId = document.getElementById("successOrderId");
    if (successOrderId) successOrderId.textContent = orderId;

    showToast("Razorpay Payment Authorized! 🎉");
    document.getElementById("orderSuccessModal")?.classList.add("open");
}

// -------------------------------------------------------------
// 10. ADMIN / SELLER UPLOAD PRODUCT
// -------------------------------------------------------------
async function handleAddProductSubmit(e) {
    e.preventDefault();

    const name = document.getElementById("prodName").value.trim();
    const category = document.getElementById("prodCategory").value;
    const brand = document.getElementById("prodBrand").value.trim() || "ShopEZ";
    const companyName = document.getElementById("prodCompany")?.value.trim() || currentUser?.companyName || "ShopEZ Seller Store";
    const price = Number(document.getElementById("prodPrice").value);
    const originalPrice = Number(document.getElementById("prodOriginalPrice").value) || Math.round(price * 1.25);
    const stock = Number(document.getElementById("prodStock").value) || 15;
    const img1 = document.getElementById("prodImage1").value.trim();
    const img2 = document.getElementById("prodImage2")?.value.trim();
    const img3 = document.getElementById("prodImage3")?.value.trim();
    const badge = document.getElementById("prodBadge").value.trim();
    const description = document.getElementById("prodDescription").value.trim();

    if (!name || !price || !category) {
        alert("Please fill in Product Title, Category and Selling Price!");
        return;
    }

    const imagesArray = [img1];
    if (img2) imagesArray.push(img2);
    if (img3) imagesArray.push(img3);

    const payload = {
        name,
        category,
        brand,
        companyName,
        price,
        originalPrice,
        stock,
        image: img1,
        images: imagesArray,
        badge,
        description
    };

    try {
        const response = await fetch(`${API_BASE_URL}/products`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload)
        });

        const data = await response.json();

        if (response.ok && data.product) {
            products.unshift(data.product);
            showToast("Item published to Store Inventory! 🎉");
        } else {
            const newProd = { _id: "local_" + Date.now(), ...payload, rating: 4.5, reviewsCount: 10 };
            products.unshift(newProd);
            showToast("Item published (Memory mode)! 🎉");
        }

        filterAndDisplayProducts();
        closeAllModals();
        document.getElementById("addProductForm").reset();

    } catch (err) {
        const newProd = { _id: "local_" + Date.now(), ...payload, rating: 4.5, reviewsCount: 10 };
        products.unshift(newProd);
        filterAndDisplayProducts();
        closeAllModals();
        document.getElementById("addProductForm").reset();
        showToast("Item published successfully! 🎉");
    }
}

async function deleteProduct(id, e) {
    if (e) e.stopPropagation();
    if (!confirm("Are you sure you want to remove this product from the store inventory?")) return;

    try {
        await fetch(`${API_BASE_URL}/products/${id}`, { method: "DELETE" });
    } catch (err) {
        console.warn("Delete API call failed:", err.message);
    }

    products = products.filter(p => (p._id || p.id) !== id);
    filterAndDisplayProducts();
    showToast("Product removed from store inventory.");
}

// -------------------------------------------------------------
// 11. CAROUSEL & FLASH TIMER
// -------------------------------------------------------------
function initCarousel() {
    const slides = document.querySelectorAll(".carousel-slide");
    const dots = document.querySelectorAll(".dot");
    if (slides.length === 0) return;

    function showSlide(index) {
        slides.forEach(s => s.classList.remove("active"));
        dots.forEach(d => d.classList.remove("active"));

        currentSlideIndex = (index + slides.length) % slides.length;
        slides[currentSlideIndex].classList.add("active");
        dots[currentSlideIndex].classList.add("active");
    }

    const prevBtn = document.getElementById("prevSlide");
    const nextBtn = document.getElementById("nextSlide");

    if (prevBtn) prevBtn.addEventListener("click", () => showSlide(currentSlideIndex - 1));
    if (nextBtn) nextBtn.addEventListener("click", () => showSlide(currentSlideIndex + 1));

    dots.forEach((dot, idx) => {
        dot.addEventListener("click", () => showSlide(idx));
    });

    setInterval(() => showSlide(currentSlideIndex + 1), 5000);
}

function initCountdownTimer() {
    let totalSeconds = 5 * 3600 + 42 * 60 + 19;
    const timerHours = document.getElementById("timerHours");
    const timerMins = document.getElementById("timerMins");
    const timerSecs = document.getElementById("timerSecs");

    if (!timerHours) return;

    setInterval(() => {
        if (totalSeconds <= 0) totalSeconds = 24 * 3600;
        totalSeconds--;

        const h = Math.floor(totalSeconds / 3600);
        const m = Math.floor((totalSeconds % 3600) / 60);
        const s = totalSeconds % 60;

        timerHours.textContent = String(h).padStart(2, '0');
        timerMins.textContent = String(m).padStart(2, '0');
        timerSecs.textContent = String(s).padStart(2, '0');
    }, 1000);
}

// -------------------------------------------------------------
// 12. WISHLIST & HELPERS
// -------------------------------------------------------------
function toggleWishlist(id, e) {
    if (e) e.stopPropagation();

    const product = products.find(p => (p._id || p.id) === id);
    if (!product) return;

    const index = wishlist.findIndex(item => (item._id || item.id) === id);

    if (index >= 0) {
        wishlist.splice(index, 1);
        showToast("Removed from Wishlist");
    } else {
        wishlist.push(product);
        showToast("Saved to My Wishlist ❤️");
    }

    localStorage.setItem("shopez_wishlist", JSON.stringify(wishlist));
    updateWishlistUI();
    filterAndDisplayProducts();
}

function updateWishlistUI() {
    if (wishlistCount) wishlistCount.textContent = wishlist.length;
    const modalWishlistCount = document.getElementById("modalWishlistCount");
    if (modalWishlistCount) modalWishlistCount.textContent = wishlist.length;
}

function openWishlistModal() {
    document.getElementById("wishlistModal")?.classList.add("open");
}

function showToast(msg) {
    let toast = document.getElementById("toastNotification");
    if (!toast) {
        toast = document.createElement("div");
        toast.id = "toastNotification";
        toast.style.cssText = `
            position: fixed; bottom: 25px; right: 25px;
            background: #0f172a; color: white; padding: 12px 24px;
            border-radius: 8px; font-weight: bold; font-size: 14px;
            box-shadow: 0 10px 25px rgba(0,0,0,0.3); z-index: 9999;
            transition: opacity 0.3s; opacity: 0; pointer-events: none;
            border: 1px solid #334155;
        `;
        document.body.appendChild(toast);
    }
    toast.textContent = msg;
    toast.style.opacity = "1";
    setTimeout(() => { toast.style.opacity = "0"; }, 2500);
}

function closeAllModals() {
    document.querySelectorAll(".modal").forEach(m => m.classList.remove("open"));
}

// -------------------------------------------------------------
// 13. EVENT LISTENERS INITIALIZATION
// -------------------------------------------------------------
document.addEventListener("DOMContentLoaded", () => {
    loadUserSession();
    initCarousel();
    initCountdownTimer();
    fetchProducts();

    const searchInput = document.getElementById("searchInput");
    if (searchInput) searchInput.addEventListener("input", handleSearchInputSuggestions);

    document.getElementById("minPriceInput")?.addEventListener("input", filterAndDisplayProducts);
    document.getElementById("maxPriceInput")?.addEventListener("input", filterAndDisplayProducts);

    document.getElementById("headerLogoLink")?.addEventListener("click", (e) => {
        e.preventDefault();
        if (currentUser) switchSpaView("storeView");
        else switchSpaView("landingView");
    });

    document.getElementById("cardCustomerAuth")?.addEventListener("click", () => openAuthModal("customer"));
    document.getElementById("cardSellerAuth")?.addEventListener("click", () => openAuthModal("seller"));
    document.getElementById("cardAdminAuth")?.addEventListener("click", () => openAuthModal("admin"));
    document.getElementById("cardGuestBrowse")?.addEventListener("click", () => switchSpaView("storeView"));

    const pillCustomerBtn = document.getElementById("pillCustomerBtn");
    const pillSellerBtn = document.getElementById("pillSellerBtn");
    const pillAdminBtn = document.getElementById("pillAdminBtn");

    if (pillCustomerBtn) pillCustomerBtn.addEventListener("click", () => openAuthModal("customer"));
    if (pillSellerBtn) pillSellerBtn.addEventListener("click", () => openAuthModal("seller"));
    if (pillAdminBtn) pillAdminBtn.addEventListener("click", () => openAuthModal("admin"));

    document.getElementById("openRoleChooserBtn")?.addEventListener("click", () => switchSpaView("landingView"));
    document.getElementById("openSellerDashboardNavBtn")?.addEventListener("click", openSellerProfilePage);
    document.getElementById("openAdminDashboardNavBtn")?.addEventListener("click", openAdminDashboardPage);

    document.querySelectorAll(".cat-item").forEach(item => {
        item.addEventListener("click", () => {
            document.querySelectorAll(".cat-item").forEach(c => c.classList.remove("active"));
            item.classList.add("active");
            selectedCategory = item.dataset.category || "All";
            filterAndDisplayProducts();
        });
    });

    const searchBtn = document.getElementById("searchBtn");
    if (searchBtn) searchBtn.addEventListener("click", () => { switchSpaView("storeView"); filterAndDisplayProducts(); });

    const searchCatSelect = document.getElementById("searchCategorySelect");
    if (searchCatSelect) searchCatSelect.addEventListener("change", filterAndDisplayProducts);

    const sortSelect = document.getElementById("sortSelect");
    if (sortSelect) {
        sortSelect.addEventListener("change", (e) => {
            currentSort = e.target.value;
            filterAndDisplayProducts();
        });
    }

    const authNavBtn = document.getElementById("authNavBtn");
    if (authNavBtn) {
        authNavBtn.addEventListener("click", () => {
            if (currentUser) {
                if (activeRoleMode === "admin") openAdminDashboardPage();
                else if (activeRoleMode === "seller") openSellerProfilePage();
                else openUserProfilePage();
            } else {
                openAuthModal("customer");
            }
        });
    }

    const tabSignInBtn = document.getElementById("tabSignInBtn");
    const tabSignUpBtn = document.getElementById("tabSignUpBtn");
    const signInForm = document.getElementById("signInForm");
    const signUpForm = document.getElementById("signUpForm");

    if (tabSignInBtn && tabSignUpBtn) {
        tabSignInBtn.addEventListener("click", () => {
            tabSignInBtn.classList.add("active");
            tabSignUpBtn.classList.remove("active");
            if (signInForm) signInForm.style.display = "flex";
            if (signUpForm) signUpForm.style.display = "none";
        });

        tabSignUpBtn.addEventListener("click", () => {
            tabSignUpBtn.classList.add("active");
            tabSignInBtn.classList.remove("active");
            if (signUpForm) signUpForm.style.display = "flex";
            if (signInForm) signInForm.style.display = "none";
        });
    }

    if (signInForm) signInForm.addEventListener("submit", handleSignInSubmit);
    if (signUpForm) signUpForm.addEventListener("submit", handleSignUpSubmit);
    document.getElementById("submitReviewForm")?.addEventListener("submit", handleReviewSubmit);

    document.getElementById("menuProfileBtn")?.addEventListener("click", (e) => {
        e.preventDefault();
        if (activeRoleMode === "admin") openAdminDashboardPage();
        else if (activeRoleMode === "seller") openSellerProfilePage();
        else openUserProfilePage();
    });
    document.getElementById("menuOrdersBtn")?.addEventListener("click", (e) => {
        e.preventDefault();
        if (activeRoleMode === "admin") openAdminDashboardPage();
        else if (activeRoleMode === "seller") openSellerProfilePage();
        else openUserProfilePage();
    });
    document.getElementById("menuWishlistBtn")?.addEventListener("click", (e) => { e.preventDefault(); openWishlistModal(); });
    document.getElementById("menuLogoutBtn")?.addEventListener("click", (e) => { e.preventDefault(); handleLogout(); });

    const wishlistHeaderBtn = document.getElementById("wishlistHeaderBtn");
    if (wishlistHeaderBtn) wishlistHeaderBtn.addEventListener("click", openWishlistModal);

    document.getElementById("custProfileForm")?.addEventListener("submit", (e) => {
        e.preventDefault();
        if (!currentUser) return;
        currentUser.phone = document.getElementById("custProfilePhone").value.trim();
        currentUser.address = document.getElementById("custProfileAddress").value.trim();
        localStorage.setItem("shopez_user", JSON.stringify(currentUser));
        showToast("Customer profile updated! Saved.");
    });

    document.getElementById("sellerCompanyForm")?.addEventListener("submit", (e) => {
        e.preventDefault();
        if (!currentUser) return;
        currentUser.companyName = document.getElementById("sellerCompNameInput").value.trim();
        currentUser.phone = document.getElementById("sellerCompPhoneInput").value.trim();
        currentUser.address = document.getElementById("sellerCompAddrInput").value.trim();
        localStorage.setItem("shopez_user", JSON.stringify(currentUser));
        updateAuthHeaderUI();
        showToast("Seller company details updated! Saved.");
    });

    document.getElementById("pdBackBtn")?.addEventListener("click", () => switchSpaView("storeView"));

    const openAdminBtn = document.getElementById("openAdminBtn");
    if (openAdminBtn) openAdminBtn.addEventListener("click", () => document.getElementById("adminModal").classList.add("open"));

    document.getElementById("sellerAddProdBtn")?.addEventListener("click", () => {
        const prodCompanyInput = document.getElementById("prodCompany");
        if (prodCompanyInput && currentUser) {
            prodCompanyInput.value = currentUser.companyName || "Royal Electronics Store";
        }
        document.getElementById("adminModal").classList.add("open");
    });

    const cartBtn = document.getElementById("cartBtn");
    if (cartBtn) cartBtn.addEventListener("click", () => document.getElementById("cartModal").classList.add("open"));

    const openCheckoutPageBtn = document.getElementById("openCheckoutPageBtn");
    if (openCheckoutPageBtn) openCheckoutPageBtn.addEventListener("click", openCheckoutPage);

    const pgToPaymentBtn = document.getElementById("pgToPaymentBtn");
    if (pgToPaymentBtn) pgToPaymentBtn.addEventListener("click", handlePgAddressSubmit);

    const pgBackToAddressBtn = document.getElementById("pgBackToAddressBtn");
    if (pgBackToAddressBtn) {
        pgBackToAddressBtn.addEventListener("click", () => {
            document.getElementById("pgStepAddress").style.display = "block";
            document.getElementById("pgStepPayment").style.display = "none";
        });
    }

    const pgPayNowBtn = document.getElementById("pgPayNowBtn");
    if (pgPayNowBtn) pgPayNowBtn.addEventListener("click", handlePgPayAndPlaceOrder);

    document.getElementById("confirmRzpPayBtn")?.addEventListener("click", processRazorpayOrderCompletion);

    const viewMyOrdersBtn = document.getElementById("viewMyOrdersBtn");
    if (viewMyOrdersBtn) {
        viewMyOrdersBtn.addEventListener("click", () => {
            closeAllModals();
            openUserProfilePage();
        });
    }

    const addProductForm = document.getElementById("addProductForm");
    if (addProductForm) addProductForm.addEventListener("submit", handleAddProductSubmit);

    window.addEventListener("click", (e) => {
        if (e.target.classList.contains("modal")) {
            closeAllModals();
        }
        if (!e.target.closest(".search-box-container")) {
            document.getElementById("searchSuggestionsBox")?.classList.remove("open");
        }
    });
});
