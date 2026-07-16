// MELJAD Marketplace - Frontend Logic
document.addEventListener("DOMContentLoaded", () => {
  // Global State
  let state = {
    currentScreen: "home",
    cart: [...MOCK_DATA.initialCart],
    products: [...MOCK_DATA.searchProducts],
    activeProduct: { ...MOCK_DATA.productDetails },
    categories: [...MOCK_DATA.categories],
    dashboard: { ...MOCK_DATA.dashboard },
    sponsored: [...(MOCK_DATA.sponsoredProducts || [])]
  };

  // Load state from local storage if exists
  const savedState = localStorage.getItem("meljad_state");
  if (savedState) {
    try {
      const parsed = JSON.parse(savedState);
      state = { ...state, ...parsed };
    } catch(e) {
      console.error("Error parsing saved state", e);
    }
  }

  function saveState() {
    localStorage.setItem("meljad_state", JSON.stringify(state));
  }

  // Selectors
  const screens = {
    home: document.getElementById("screen-home"),
    categories: document.getElementById("screen-categories"),
    details: document.getElementById("screen-details"),
    cart: document.getElementById("screen-cart"),
    dashboard: document.getElementById("screen-dashboard"),
    offers: document.getElementById("screen-offers"),
    dev: document.getElementById("screen-dev")
  };

  const headers = {
    home: document.getElementById("app-header-home"),
    standard: document.getElementById("app-header-standard"),
    userIcon: document.getElementById("header-user-icon"),
    notificationIcon: document.getElementById("header-notification-icon")
  };

  const navTabs = {
    home: document.getElementById("nav-home"),
    categories: document.getElementById("nav-categories"),
    offers: document.getElementById("nav-offers"),
    cart: document.getElementById("nav-cart"),
    dashboard: document.getElementById("nav-dashboard")
  };

  // Initialize App
  function init() {
    setupEventListeners();
    startCountdown();
    updateCartBadges();
    renderHome();
    renderCategories();
    renderProductDetails(state.activeProduct);
    renderCart();
    renderDashboard();
    renderOffers();
  }

  // Navigation Logic
  window.navigateTo = function(screenId) {
    state.currentScreen = screenId;
    navigateToScreen(screenId);
  };

  // Show "Em Desenvolvimento" page with feature name
  window.showDevPage = function(featureName) {
    const featureLabel = document.getElementById("dev-feature-name");
    if (featureLabel) {
      featureLabel.textContent = `"${featureName}" está em desenvolvimento`;
    }
    state.currentScreen = "dev";
    navigateToScreen("dev");
  };

  function navigateToScreen(screenId) {
    // Hide all screens
    Object.values(screens).forEach(screen => screen.classList.remove("active"));
    
    // Show target screen
    if (screens[screenId]) {
      screens[screenId].classList.add("active");
    }

    // Toggle Header styles
    if (screenId === "home") {
      headers.home.style.display = "flex";
      headers.standard.style.display = "none";
    } else {
      headers.home.style.display = "none";
      headers.standard.style.display = "flex";
      
      // Customize header icons based on screen
      if (screenId === "dashboard") {
        headers.userIcon.style.display = "none";
        headers.notificationIcon.style.display = "flex";
      } else if (screenId === "details") {
        headers.userIcon.style.display = "flex";
        headers.notificationIcon.style.display = "none";
      } else {
        headers.userIcon.style.display = "none";
        headers.notificationIcon.style.display = "none";
      }
    }

    // Update bottom nav state
    Object.values(navTabs).forEach(tab => tab.classList.remove("active"));
    
    // Map offers redirect/categories screen tab
    if (screenId === "home") navTabs.home.classList.add("active");
    else if (screenId === "categories") navTabs.categories.classList.add("active");
    else if (screenId === "offers") navTabs.offers.classList.add("active");
    else if (screenId === "cart") navTabs.cart.classList.add("active");
    else if (screenId === "dashboard") navTabs.dashboard.classList.add("active");
    
    // Scroll to top of content
    document.querySelector(".screen-content").scrollTop = 0;
  }

  // Timer Countdown logic (Ofertas do Dia)
  function startCountdown() {
    let hours = 5;
    let minutes = 22;
    let seconds = 17;

    const timerElement = document.getElementById("countdown-timer");

    const interval = setInterval(() => {
      seconds--;
      if (seconds < 0) {
        seconds = 59;
        minutes--;
        if (minutes < 0) {
          minutes = 59;
          hours--;
          if (hours < 0) {
            clearInterval(interval);
            timerElement.textContent = "Oferta Expirada";
            return;
          }
        }
      }

      const hStr = hours.toString().padStart(2, "0");
      const mStr = minutes.toString().padStart(2, "0");
      const sStr = seconds.toString().padStart(2, "0");
      timerElement.textContent = `Termina em ${hStr}:${mStr}:${sStr}`;
    }, 1000);
  }

  // Update Cart Badge counts on headers
  function updateCartBadges() {
    const totalItems = state.cart.reduce((sum, item) => sum + item.quantity, 0);
    document.getElementById("cart-badge-count-home").textContent = totalItems;
    document.getElementById("cart-badge-count-standard").textContent = totalItems;
  }

  // --- SCREEN 1: HOME RENDERING ---
  function renderHome() {
    // Populate Categories
    const categoriesContainer = document.getElementById("home-categories-list");
    categoriesContainer.innerHTML = "";
    
    state.categories.forEach(cat => {
      const card = document.createElement("div");
      card.className = "category-card";
      card.onclick = () => {
        const searchInput = document.getElementById("category-search-input");
        if (searchInput) searchInput.value = cat.name;
        window.navigateTo("categories");
        renderCategories(cat.id);
      };
      
      card.innerHTML = `
        <div class="category-icon-box">
          <span class="material-icons">${cat.icon}</span>
        </div>
        <span class="category-name">${cat.name}</span>
      `;
      categoriesContainer.appendChild(card);
    });

    // Populate Daily Offers
    const offersContainer = document.getElementById("home-offers-list");
    offersContainer.innerHTML = "";

    MOCK_DATA.dailyOffers.forEach(offer => {
      const card = document.createElement("div");
      card.className = "offer-card";
      card.onclick = () => {
        // Map offer to Details template dynamically
        state.activeProduct = {
          id: offer.id,
          name: offer.name,
          badge: offer.discount,
          rating: offer.rating,
          reviewsCount: offer.reviews,
          price: offer.price,
          originalPrice: offer.originalPrice,
          discount: `Economize R$ ${(offer.originalPrice - offer.price).toFixed(2).replace('.', ',')} (${offer.discount})`,
          description: `Oferta por tempo limitado: adquira o ${offer.name} por um preço imperdível e frete grátis nacional.`,
          images: [
            offer.image,
            "https://images.unsplash.com/photo-1542496658-e33a6d0d50f6?w=500&auto=format&fit=crop&q=60",
            "https://images.unsplash.com/photo-1517256064527-09c53b2d0ec6?w=500&auto=format&fit=crop&q=60"
          ],
          delivery: {
            estimate: "Entrega estimada para amanhã",
            cutoff: "Hoje dentro de 3h 45m",
            location: "Entregar em São Paulo, 01001-000"
          },
          seller: {
            name: "Meljad Oficial Store",
            badge: "Vendedor Platinum",
            url: "#"
          },
          highlights: [
            "Garantia de 1 ano do fabricante",
            "Disponibilidade de frete rápido prime",
            "Qualidade premium testada e garantida"
          ],
          reviews: MOCK_DATA.productDetails.reviews,
          related: MOCK_DATA.productDetails.related
        };
        renderProductDetails(state.activeProduct);
        window.navigateTo("details");
      };

      card.innerHTML = `
        <span class="discount-badge">${offer.discount}</span>
        <div class="offer-image-box">
          <img src="${offer.image}" alt="${offer.name}">
        </div>
        <h4 class="offer-title">${offer.name}</h4>
        <div style="display: flex; align-items: center; margin-bottom: 6px;">
          <div class="star-rating">
            <span class="material-icons">star</span>
            <span style="font-weight: bold;">${offer.rating}</span>
          </div>
          <span class="rating-text">(${offer.reviews})</span>
        </div>
        <div class="offer-price-row">
          <span class="offer-old-price">R$ ${offer.originalPrice.toFixed(2).replace('.', ',')}</span>
          <div>
            <span class="currency">R$</span>
            <span class="offer-price">${offer.price.toFixed(2).replace('.', ',')}</span>
          </div>
          ${offer.freeShipping ? `
            <div class="free-shipping-tag">
              <span class="material-icons" style="font-size: 12px;">local_shipping</span> Frete Grátis
            </div>
          ` : ''}
        </div>
      `;
      offersContainer.appendChild(card);
    });

    // Populate Sponsored
    const sponsoredContainer = document.getElementById("home-sponsored-list");
    if (sponsoredContainer) {
      sponsoredContainer.innerHTML = "";
      state.sponsored.forEach(spon => {
        const card = document.createElement("div");
        card.className = "offer-card";
        card.onclick = () => {
          state.activeProduct = {
            id: spon.id,
            name: spon.name,
            badge: spon.badge,
            rating: spon.rating,
            reviewsCount: spon.reviews,
            price: spon.price,
            originalPrice: spon.price * 1.15,
            discount: `Economize R$ ${(spon.price * 0.15).toFixed(2).replace('.', ',')}`,
            description: `Este produto foi recomendado com base no seu interesse recente. Qualidade superior garantida pela nossa plataforma.`,
            images: [
              spon.image,
              "https://images.unsplash.com/photo-1542496658-e33a6d0d50f6?w=500&auto=format&fit=crop&q=60",
            ],
            delivery: {
              estimate: "Entrega Rápida Prime",
              cutoff: "Despacho em 2h",
              location: "Seu endereço padrão"
            },
            seller: {
              name: "Loja Patrocinadora Premium",
              badge: "Anunciante Verificado",
              url: "#"
            },
            highlights: [
              "Satisfação garantida ou seu dinheiro de volta",
              "Suporte prioritário"
            ],
            reviews: MOCK_DATA.productDetails.reviews,
            related: MOCK_DATA.productDetails.related
          };
          renderProductDetails(state.activeProduct);
          window.navigateTo("details");
        };

        card.innerHTML = `
          <div class="offer-image-box">
            <img src="${spon.image}" alt="${spon.name}">
          </div>
          <h4 class="offer-title">${spon.name}</h4>
          <div style="display: flex; align-items: center; margin-bottom: 6px;">
            <div class="star-rating">
              <span class="material-icons">star</span>
              <span style="font-weight: bold;">${spon.rating}</span>
            </div>
            <span class="rating-text">(${spon.reviews})</span>
          </div>
          <div class="offer-price-row">
            <div>
              <span class="currency">R$</span>
              <span class="offer-price">${spon.price.toFixed(2).replace('.', ',')}</span>
            </div>
            ${spon.shippingClass === 'free' ? `
              <div class="free-shipping-tag">
                <span class="material-icons" style="font-size: 12px;">local_shipping</span> Frete Grátis
              </div>
            ` : ''}
          </div>
        `;
        sponsoredContainer.appendChild(card);
      });
    }
  }

  // --- SCREEN 2: SEARCH / CATEGORIES GRID ---
  function renderCategories(filterType = 'all') {
    const gridContainer = document.getElementById("search-products-grid");
    gridContainer.innerHTML = "";

    let list = [...state.products];
    const searchVal = document.getElementById("category-search-input").value.toLowerCase();

    // Apply dynamic search filter
    if (searchVal) {
      list = list.filter(p => 
        p.name.toLowerCase().includes(searchVal) || 
        (p.description && p.description.toLowerCase().includes(searchVal))
      );
    } else if (filterType === "offers") {
      list = list.filter(p => p.badge && p.badge.includes("desconto"));
      if(list.length === 0) list = [...state.products].slice(0, 3);
    } else if (filterType !== 'all') {
      // Simulate fallback for empty categories
      list = [...state.products].slice(3, 6);
    }

    list.forEach(prod => {
      const card = document.createElement("div");
      card.className = "product-card";
      
      // Card clicks open product detail
      card.onclick = (e) => {
        if (e.target.closest('.fav-btn')) return; // ignore favorite click
        
        state.activeProduct = {
          id: prod.id,
          name: prod.name,
          badge: prod.badge || "DESTAQUE",
          rating: prod.rating,
          reviewsCount: prod.reviews,
          price: prod.price,
          originalPrice: prod.price * 1.25,
          discount: `Economize R$ ${(prod.price * 0.25).toFixed(2).replace('.', ',')} (20% de desconto)`,
          description: `O ${prod.name} oferece o que há de melhor em tecnologia, design premium, tela imersiva e performance superior.`,
          images: [
            prod.image,
            "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500&auto=format&fit=crop&q=60",
            "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=500&auto=format&fit=crop&q=60"
          ],
          delivery: {
            estimate: prod.shippingType === "Entrega Rápida" ? "Entrega estimada para hoje" : "Entrega estimada para amanhã",
            cutoff: "Hoje dentro de 2h 15m",
            location: "Entregar em São Paulo, 01001-000"
          },
          seller: {
            name: "TechStore Oficial",
            badge: "Vendedor Platinum",
            url: "#"
          },
          highlights: [
            "Conectividade de última geração",
            "Bateria otimizada inteligente",
            "Materiais resistentes e premium"
          ],
          reviews: MOCK_DATA.productDetails.reviews,
          related: MOCK_DATA.productDetails.related
        };
        renderProductDetails(state.activeProduct);
        window.navigateTo("details");
      };

      const isFav = prod.favorite ? 'active' : '';
      const favIcon = prod.favorite ? 'favorite' : 'favorite_border';

      card.innerHTML = `
        ${prod.badge ? `<span class="product-badge-blue">${prod.badge}</span>` : ''}
        <button class="fav-btn ${isFav}" data-id="${prod.id}" aria-label="Favoritar">
          <span class="material-icons" style="font-size: 16px;">${favIcon}</span>
        </button>
        <div class="product-img-box">
          <img src="${prod.image}" alt="${prod.name}">
        </div>
        <h4 class="product-title">${prod.name}</h4>
        <div style="display: flex; align-items: center; margin-bottom: 6px;">
          <div class="star-rating">
            <span class="material-icons">star</span>
            <span style="font-weight: bold;">${prod.rating}</span>
          </div>
          <span class="rating-text">(${prod.reviews})</span>
        </div>
        <div class="product-price-row">
          <span class="product-price">R$ ${prod.price.toFixed(2).replace('.', ',')}</span>
          <span class="shipping-status ${prod.shippingClass}">${prod.shippingType}</span>
        </div>
      `;
      gridContainer.appendChild(card);
    });

    // Favorite click listeners
    gridContainer.querySelectorAll(".fav-btn").forEach(btn => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const id = btn.getAttribute("data-id");
        const prod = state.products.find(p => p.id === id);
        if (prod) {
          prod.favorite = !prod.favorite;
          saveState(); // Persist favorite
          const icon = btn.querySelector(".material-icons");
          if (prod.favorite) {
            btn.classList.add("active");
            icon.textContent = "favorite";
          } else {
            btn.classList.remove("active");
            icon.textContent = "favorite_border";
          }
        }
      });
    });
  }

  // --- SCREEN 3: PRODUCT DETAILS RENDERING ---
  function renderProductDetails(prod) {
    // Basic text info
    document.getElementById("detail-badge").textContent = prod.badge || "PRODUTO PREMIUM";
    document.getElementById("detail-rating-number").textContent = prod.rating.toFixed(1);
    document.getElementById("detail-reviews-count").textContent = `(${prod.reviewsCount} avaliações)`;
    document.getElementById("detail-title").textContent = prod.name;
    document.getElementById("detail-description").textContent = prod.description;
    
    // Price details
    document.getElementById("detail-old-price").textContent = `R$ ${prod.originalPrice.toFixed(2).replace('.', ',')}`;
    document.getElementById("detail-price").textContent = `R$ ${prod.price.toFixed(2).replace('.', ',')}`;
    document.getElementById("detail-savings").textContent = prod.discount;

    // Delivery
    document.getElementById("delivery-estimate").textContent = prod.delivery.estimate;
    document.getElementById("delivery-cutoff").textContent = prod.delivery.cutoff;
    document.getElementById("delivery-location").textContent = prod.delivery.location;

    // Seller
    document.getElementById("seller-name").textContent = `Vendido por ${prod.seller.name}`;
    document.getElementById("seller-badge").textContent = prod.seller.badge;

    // Image gallery
    const mainImg = document.getElementById("detail-main-image");
    mainImg.src = prod.images[0];

    const thumbsContainer = document.getElementById("detail-thumbs-container");
    thumbsContainer.innerHTML = "";
    prod.images.forEach((imgSrc, index) => {
      const thumb = document.createElement("div");
      thumb.className = `thumb-box ${index === 0 ? 'active' : ''}`;
      thumb.onclick = () => {
        thumbsContainer.querySelectorAll(".thumb-box").forEach(t => t.classList.remove("active"));
        thumb.classList.add("active");
        mainImg.src = imgSrc;
      };
      thumb.innerHTML = `<img src="${imgSrc}" alt="Thumbnail ${index + 1}">`;
      thumbsContainer.appendChild(thumb);
    });

    // Highlights
    const highlightsContainer = document.getElementById("detail-highlights-list");
    highlightsContainer.innerHTML = "";
    prod.highlights.forEach(high => {
      const item = document.createElement("div");
      item.className = "highlight-item";
      item.innerHTML = `
        <span class="material-icons" style="color:#00FF66">check_circle</span>
        <span>${high}</span>
      `;
      highlightsContainer.appendChild(item);
    });

    // Reviews list
    const reviewsContainer = document.getElementById("detail-reviews-list");
    reviewsContainer.innerHTML = "";
    prod.reviews.forEach(rev => {
      const item = document.createElement("div");
      item.className = "review-item";
      
      let stars = "";
      for (let i = 1; i <= 5; i++) {
        if (i <= rev.rating) stars += `<span class="material-icons">star</span>`;
        else stars += `<span class="material-icons" style="color:#E2E8F0">star</span>`;
      }

      item.innerHTML = `
        <div class="star-rating">${stars}</div>
        <div class="review-headline">${rev.title}</div>
        <p class="review-body">"${rev.content}"</p>
        <div class="review-user-row">
          <div class="user-avatar-placeholder">${rev.avatar}</div>
          <div>
            <span class="review-author">${rev.author}</span>
            ${rev.purchaseVerified ? '<span class="verified-purchase"> • Compra Verificada</span>' : ''}
          </div>
        </div>
      `;
      reviewsContainer.appendChild(item);
    });

    // Related Products list (Você também pode gostar)
    const relatedContainer = document.getElementById("detail-related-list");
    relatedContainer.innerHTML = "";
    prod.related.forEach(rel => {
      const card = document.createElement("div");
      card.className = "like-card";
      card.onclick = () => {
        // Find if this is in dailyOffers or just render a dummy detail
        const offerMatch = MOCK_DATA.dailyOffers.find(o => o.id === rel.id);
        if (offerMatch) {
          state.activeProduct = {
            id: offerMatch.id,
            name: offerMatch.name,
            badge: offerMatch.discount,
            rating: offerMatch.rating,
            reviewsCount: offerMatch.reviews,
            price: offerMatch.price,
            originalPrice: offerMatch.originalPrice,
            discount: `Economize R$ ${(offerMatch.originalPrice - offerMatch.price).toFixed(2).replace('.', ',')} (${offerMatch.discount})`,
            description: `Oferta por tempo limitado: adquira o ${offerMatch.name} por um preço incrível.`,
            images: [offerMatch.image],
            delivery: { estimate: "Entrega em 2 dias", cutoff: "Frete Express", location: "São Paulo" },
            seller: { name: "Meljad Store", badge: "Premium", url: "#" },
            highlights: ["Design premium", "Material resistente"],
            reviews: MOCK_DATA.productDetails.reviews,
            related: MOCK_DATA.productDetails.related
          };
        } else {
          state.activeProduct = {
            id: rel.id,
            name: rel.name,
            badge: "RECOMENDADO",
            rating: 4.6,
            reviewsCount: 140,
            price: rel.price,
            originalPrice: rel.price * 1.2,
            discount: `Aproveite o melhor preço do mercado`,
            description: `Acessório de couro legítimo de alta durabilidade e acabamento premium para complementar seus aparelhos.`,
            images: [rel.image],
            delivery: { estimate: "Entrega em 3 dias", cutoff: "Envio Nacional", location: "São Paulo" },
            seller: { name: "Couro & Cia", badge: "Excelente", url: "#" },
            highlights: ["Costura reforçada", "Toque sofisticado"],
            reviews: MOCK_DATA.productDetails.reviews,
            related: MOCK_DATA.productDetails.related
          };
        }
        renderProductDetails(state.activeProduct);
      };

      card.innerHTML = `
        <div class="like-img">
          <img src="${rel.image}" alt="${rel.name}">
        </div>
        <div class="like-name">${rel.name}</div>
        <div class="like-price">R$ ${rel.price.toFixed(2).replace('.', ',')}</div>
        <button class="like-btn">Ver detalhes</button>
      `;
      relatedContainer.appendChild(card);
    });
  }

  // --- SCREEN 4: SHOPPING CART RENDERING ---
  function renderCart() {
    const cartContainer = document.getElementById("cart-items-list");
    cartContainer.innerHTML = "";

    const cartCountTitle = document.getElementById("cart-title-text");
    cartCountTitle.textContent = `Carrinho de Compras (${state.cart.length} ${state.cart.length === 1 ? 'item' : 'itens'})`;

    if (state.cart.length === 0) {
      cartContainer.innerHTML = `
        <div style="text-align: center; padding: 40px 16px; color: var(--text-muted);">
          <span class="material-icons" style="font-size: 64px; color: #1e1e22; margin-bottom: 12px;">shopping_cart</span>
          <p style="font-weight: 600;">Seu carrinho está vazio</p>
          <button class="load-more-btn" style="margin-top: 20px; width: 100%;" onclick="navigateTo('categories')">Ir às Compras</button>
        </div>
      `;
      document.getElementById("cart-payment-total").textContent = "R$ 0,00";
      return;
    }

    let subtotal = 0;

    state.cart.forEach(item => {
      subtotal += item.price * item.quantity;
      const cartItem = document.createElement("div");
      cartItem.className = "cart-item";

      cartItem.innerHTML = `
        <button class="btn-delete-item" data-id="${item.id}" aria-label="Remover item">
          <span class="material-icons" style="font-size: 20px;">delete_outline</span>
        </button>
        <div class="cart-item-img">
          <img src="${item.image}" alt="${item.name}">
        </div>
        <div class="cart-item-info">
          <h4 class="cart-item-name">${item.name}</h4>
          <span class="cart-item-sub">${item.subtitle}</span>
          ${item.badge ? `<span class="cart-item-badge ${item.badgeClass}">${item.badge}</span>` : ''}
          <div class="cart-qty-row">
            <div class="qty-control">
              <button class="qty-btn dec-btn" data-id="${item.id}">-</button>
              <span class="qty-val">${item.quantity}</span>
              <button class="qty-btn inc-btn" data-id="${item.id}">+</button>
            </div>
            <span class="cart-item-price">R$ ${(item.price * item.quantity).toFixed(2).replace('.', ',')}</span>
          </div>
        </div>
      `;
      cartContainer.appendChild(cartItem);
    });

    // Subtotal, Freight, and Taxes details to hit exactly the R$ 2.964,55 markup
    // Math logic explained: 
    // Initial: subtotal = 2744.95
    // Required total = 2964.55
    // Delta = 219.60 (Freight = 120.00, Taxas = 99.60)
    // Dynamic math logic scales taxes based on subtotal (tax_ratio = 99.60 / 2744.95 = 0.0362848)
    const hasFreightItems = state.cart.some(item => !item.badge || item.badge !== "FRETE GRÁTIS");
    const freight = hasFreightItems ? 120.00 : 0.00;
    const taxesRatio = 0.0362848;
    const taxes = subtotal * taxesRatio;
    const total = subtotal + freight + taxes;

    document.getElementById("cart-payment-total").textContent = `R$ ${total.toFixed(2).replace('.', ',')}`;

    // Add list event listeners
    cartContainer.querySelectorAll(".inc-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-id");
        const item = state.cart.find(i => i.id === id);
        if (item) {
          item.quantity++;
          saveState(); // Persist cart change
          updateCartBadges();
          renderCart();
        }
      });
    });

    cartContainer.querySelectorAll(".dec-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-id");
        const item = state.cart.find(i => i.id === id);
        if (item && item.quantity > 1) {
          item.quantity--;
          saveState(); // Persist cart change
          updateCartBadges();
          renderCart();
        }
      });
    });

    cartContainer.querySelectorAll(".btn-delete-item").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-id");
        state.cart = state.cart.filter(i => i.id !== id);
        saveState(); // Persist cart change
        updateCartBadges();
        renderCart();
      });
    });
  }

  // --- SCREEN 5: SELLER DASHBOARD RENDERING ---
  function renderDashboard() {
    // KPIs
    document.getElementById("dashboard-sales-value").textContent = `R$ ${state.dashboard.totalSales.toFixed(2).replace('.', ',')}`;
    document.getElementById("dashboard-sales-growth").textContent = state.dashboard.salesGrowth;
    document.getElementById("dashboard-pending-value").textContent = state.dashboard.pendingOrders;
    document.getElementById("dashboard-active-value").textContent = state.dashboard.activeProducts;

    // Recent orders table
    const tableBody = document.getElementById("dashboard-orders-rows");
    tableBody.innerHTML = "";

    state.dashboard.recentOrders.forEach(ord => {
      const row = document.createElement("tr");
      row.innerHTML = `
        <td style="font-weight: bold; color: #00FF66;">${ord.id}</td>
        <td>
          <div class="table-product-cell">
            <div class="table-product-img">
              <img src="${ord.image}" alt="${ord.product}">
            </div>
            <span>${ord.product}</span>
          </div>
        </td>
        <td>${ord.client}</td>
      `;
      tableBody.appendChild(row);
    });

    // Store insights progress bars
    const insightsContainer = document.getElementById("dashboard-insights-list");
    insightsContainer.innerHTML = "";

    state.dashboard.insights.forEach(ins => {
      const item = document.createElement("div");
      item.className = "insight-progress-item";
      item.innerHTML = `
        <div class="insight-progress-info">
          <span style="font-weight: 600;">${ins.category}</span>
          <span style="color: var(--text-muted);">${ins.percentage}%</span>
        </div>
        <div class="insight-bar-bg">
          <div class="insight-bar-fill" style="width: ${ins.percentage}%;"></div>
        </div>
      `;
      insightsContainer.appendChild(item);
    });
  }

  // --- SCREEN 7: OFFERS PAGE RENDERING ---
  function renderOffers() {
    const offersContainer = document.getElementById("offers-full-list");
    const sponsoredContainer = document.getElementById("offers-sponsored-full-list");
    if (!offersContainer || !sponsoredContainer) return;

    offersContainer.innerHTML = "";
    sponsoredContainer.innerHTML = "";

    // Update offers count
    const countBadge = document.getElementById("offers-total-count");
    if (countBadge) {
      countBadge.textContent = `${MOCK_DATA.dailyOffers.length} ofertas`;
    }

    // Sync countdown timer with offers page timer
    syncOffersCountdown();

    // Render daily offer cards (full width)
    MOCK_DATA.dailyOffers.forEach(offer => {
      const card = document.createElement("div");
      card.className = "offer-full-card";
      card.onclick = () => {
        state.activeProduct = {
          id: offer.id,
          name: offer.name,
          badge: offer.discount,
          rating: offer.rating,
          reviewsCount: offer.reviews,
          price: offer.price,
          originalPrice: offer.originalPrice,
          discount: `Economize R$ ${(offer.originalPrice - offer.price).toFixed(2).replace('.', ',')} (${offer.discount})`,
          description: `Oferta por tempo limitado: adquira o ${offer.name} por um preço imperdível e frete grátis nacional.`,
          images: [
            offer.image,
            "https://images.unsplash.com/photo-1542496658-e33a6d0d50f6?w=500&auto=format&fit=crop&q=60",
            "https://images.unsplash.com/photo-1517256064527-09c53b2d0ec6?w=500&auto=format&fit=crop&q=60"
          ],
          delivery: {
            estimate: "Entrega estimada para amanhã",
            cutoff: "Hoje dentro de 3h 45m",
            location: "Entregar em São Paulo, 01001-000"
          },
          seller: {
            name: "Meljad Oficial Store",
            badge: "Vendedor Platinum",
            url: "#"
          },
          highlights: [
            "Garantia de 1 ano do fabricante",
            "Disponibilidade de frete rápido prime",
            "Qualidade premium testada e garantida"
          ],
          reviews: MOCK_DATA.productDetails.reviews,
          related: MOCK_DATA.productDetails.related
        };
        renderProductDetails(state.activeProduct);
        window.navigateTo("details");
      };

      const savings = (offer.originalPrice - offer.price).toFixed(2).replace('.', ',');

      card.innerHTML = `
        <div class="offer-full-img">
          <img src="${offer.image}" alt="${offer.name}">
          <span class="offer-full-discount">${offer.discount}</span>
        </div>
        <div class="offer-full-info">
          <h4 class="offer-full-name">${offer.name}</h4>
          <div class="offer-full-rating">
            <div class="star-rating">
              <span class="material-icons">star</span>
              <span style="font-weight: bold;">${offer.rating}</span>
            </div>
            <span class="rating-text">(${offer.reviews} avaliações)</span>
          </div>
          <div class="offer-full-prices">
            <span class="offer-full-old-price">R$ ${offer.originalPrice.toFixed(2).replace('.', ',')}</span>
            <span class="offer-full-current-price">R$ ${offer.price.toFixed(2).replace('.', ',')}</span>
          </div>
          <div class="offer-full-savings">
            <span class="material-icons" style="font-size: 14px;">savings</span>
            Economize R$ ${savings}
          </div>
          <div class="offer-full-tags">
            ${offer.freeShipping ? '<span class="offer-full-tag"><span class="material-icons" style="font-size: 12px;">local_shipping</span> Frete Grátis</span>' : ''}
            <span class="offer-full-tag"><span class="material-icons" style="font-size: 12px;">verified</span> Garantido</span>
          </div>
          <button class="offer-full-cart-btn" onclick="event.stopPropagation(); addOfferToCart('${offer.id}')">
            <span class="material-icons" style="font-size: 16px;">add_shopping_cart</span>
            Adicionar ao Carrinho
          </button>
        </div>
      `;
      offersContainer.appendChild(card);
    });

    // Render sponsored products
    state.sponsored.forEach(spon => {
      const card = document.createElement("div");
      card.className = "offer-full-card offer-full-card-compact";
      card.onclick = () => {
        state.activeProduct = {
          id: spon.id,
          name: spon.name,
          badge: spon.badge,
          rating: spon.rating,
          reviewsCount: spon.reviews,
          price: spon.price,
          originalPrice: spon.price * 1.15,
          discount: `Economize R$ ${(spon.price * 0.15).toFixed(2).replace('.', ',')}`,
          description: `Produto recomendado com base no seu interesse. Qualidade superior garantida.`,
          images: [
            spon.image,
            "https://images.unsplash.com/photo-1542496658-e33a6d0d50f6?w=500&auto=format&fit=crop&q=60",
          ],
          delivery: {
            estimate: "Entrega Rápida Prime",
            cutoff: "Despacho em 2h",
            location: "Seu endereço padrão"
          },
          seller: {
            name: "Loja Patrocinadora Premium",
            badge: "Anunciante Verificado",
            url: "#"
          },
          highlights: [
            "Satisfação garantida ou seu dinheiro de volta",
            "Suporte prioritário"
          ],
          reviews: MOCK_DATA.productDetails.reviews,
          related: MOCK_DATA.productDetails.related
        };
        renderProductDetails(state.activeProduct);
        window.navigateTo("details");
      };

      card.innerHTML = `
        <div class="offer-full-img">
          <img src="${spon.image}" alt="${spon.name}">
        </div>
        <div class="offer-full-info">
          <h4 class="offer-full-name">${spon.name}</h4>
          <div class="offer-full-rating">
            <div class="star-rating">
              <span class="material-icons">star</span>
              <span style="font-weight: bold;">${spon.rating}</span>
            </div>
            <span class="rating-text">(${spon.reviews})</span>
          </div>
          <div class="offer-full-prices">
            <span class="offer-full-current-price">R$ ${spon.price.toFixed(2).replace('.', ',')}</span>
          </div>
          <div class="offer-full-tags">
            ${spon.shippingClass === 'free' ? '<span class="offer-full-tag"><span class="material-icons" style="font-size: 12px;">local_shipping</span> Frete Grátis</span>' : '<span class="offer-full-tag"><span class="material-icons" style="font-size: 12px;">bolt</span> Entrega Rápida</span>'}
          </div>
        </div>
      `;
      sponsoredContainer.appendChild(card);
    });

    // Coupon copy button
    const couponBtn = document.getElementById("coupon-copy-btn");
    if (couponBtn) {
      couponBtn.onclick = () => {
        navigator.clipboard.writeText("MELJAD10").catch(() => {});
        couponBtn.textContent = "Copiado!";
        couponBtn.style.background = "#00CC52";
        showToast('Cupom "MELJAD10" copiado para a área de transferência!');
        setTimeout(() => {
          couponBtn.textContent = "Copiar";
          couponBtn.style.background = "";
        }, 2000);
      };
    }

    // Notification button
    const notifyBtn = document.getElementById("offers-notify-btn");
    if (notifyBtn) {
      notifyBtn.onclick = () => {
        showToast('Notificações ativadas! Você receberá alertas de novas promoções.');
        notifyBtn.innerHTML = '<span class="material-icons" style="font-size: 16px;">notifications_active</span> Notificações Ativadas';
        notifyBtn.style.background = "#022C22";
        notifyBtn.style.color = "#00FF66";
        notifyBtn.style.border = "1px solid #00FF66";
      };
    }
  }

  // Helper to add offer to cart from offers page
  window.addOfferToCart = function(offerId) {
    const offer = MOCK_DATA.dailyOffers.find(o => o.id === offerId);
    if (!offer) return;

    const existing = state.cart.find(item => item.id === offer.id);
    if (existing) {
      existing.quantity++;
    } else {
      state.cart.push({
        id: offer.id,
        name: offer.name.split(" ").slice(0, 3).join(" ") + "...",
        subtitle: "Oferta do Dia",
        badge: offer.discount,
        badgeClass: "hot",
        image: offer.image,
        price: offer.price,
        quantity: 1
      });
    }
    updateCartBadges();
    saveState();
    renderCart();
    showToast(`"${offer.name.split(" ").slice(0, 4).join(" ")}..." adicionado ao carrinho!`);
  };

  // Sync countdown timer on offers page
  function syncOffersCountdown() {
    const homeTimer = document.getElementById("countdown-timer");
    const offersTimer = document.getElementById("offers-countdown-timer");
    if (homeTimer && offersTimer) {
      offersTimer.textContent = homeTimer.textContent;
      // Create an observer to keep them in sync
      const observer = new MutationObserver(() => {
        offersTimer.textContent = homeTimer.textContent;
      });
      observer.observe(homeTimer, { childList: true, characterData: true, subtree: true });
    }
  }

  // --- ACTIONS & EVENTS ---
  function setupEventListeners() {
    // Sidebar logic
    const sidebar = document.getElementById("app-sidebar");
    const sidebarOverlay = document.getElementById("sidebar-overlay");
    const openSidebarBtns = document.querySelectorAll(".btn-open-sidebar");
    const closeSidebarBtn = document.getElementById("close-sidebar-btn");

    function openSidebar() {
      if(sidebar) sidebar.classList.add("open");
      if(sidebarOverlay) sidebarOverlay.classList.add("open");
    }

    function closeSidebar() {
      if(sidebar) sidebar.classList.remove("open");
      if(sidebarOverlay) sidebarOverlay.classList.remove("open");
    }

    openSidebarBtns.forEach(btn => btn.addEventListener("click", openSidebar));
    if(closeSidebarBtn) closeSidebarBtn.addEventListener("click", closeSidebar);
    if(sidebarOverlay) sidebarOverlay.addEventListener("click", closeSidebar);

    // Trigger Search bar filter
    const searchInput = document.getElementById("category-search-input");
    searchInput.addEventListener("input", () => {
      renderCategories();
    });

    // Home Search icon click triggers Categories Search
    const searchTrigger = document.getElementById("header-search-trigger");
    searchTrigger.addEventListener("click", () => {
      window.navigateTo("categories");
      setTimeout(() => {
        const input = document.getElementById("category-search-input");
        input.focus();
        input.select();
      }, 100);
    });

    // Filter pills functionality
    const filterCatBtn = document.getElementById("filter-cat-btn");
    const filterPriceBtn = document.getElementById("filter-price-btn");
    const filterRatingBtn = document.getElementById("filter-rating-btn");

    if (filterCatBtn) {
      filterCatBtn.addEventListener("click", () => {
        // Toggle active state and cycle through categories
        document.querySelectorAll('.filter-pill').forEach(p => p.classList.remove('active'));
        filterCatBtn.classList.add('active');
        const cats = ['Eletrônicos', 'Moda', 'Casa', 'Brinquedos', 'Bebê / Beleza'];
        const currentText = filterCatBtn.textContent.trim().split(' ')[1] || '';
        const idx = cats.indexOf(currentText);
        const nextCat = cats[(idx + 1) % cats.length];
        filterCatBtn.innerHTML = `Categoria: ${nextCat} <span class="material-icons" style="font-size: 14px;">expand_more</span>`;
        const searchInputEl = document.getElementById("category-search-input");
        searchInputEl.value = nextCat;
        renderCategories();
      });
    }

    if (filterPriceBtn) {
      filterPriceBtn.addEventListener("click", () => {
        document.querySelectorAll('.filter-pill').forEach(p => p.classList.remove('active'));
        filterPriceBtn.classList.add('active');
        const priceFilters = ['Todos', 'Até R$1.000', 'R$1.000 - R$3.000', 'Acima de R$3.000'];
        const currentText = filterPriceBtn.textContent.trim().replace('Preço: ', '').split(' ')[0];
        let idx = priceFilters.findIndex(f => filterPriceBtn.textContent.trim().includes(f));
        idx = (idx + 1) % priceFilters.length;
        filterPriceBtn.innerHTML = `Preço: ${priceFilters[idx]} <span class="material-icons" style="font-size: 14px;">expand_more</span>`;
        // Apply price filter
        state._priceFilter = idx;
        renderCategoriesWithPriceFilter(idx);
      });
    }

    if (filterRatingBtn) {
      filterRatingBtn.addEventListener("click", () => {
        document.querySelectorAll('.filter-pill').forEach(p => p.classList.remove('active'));
        filterRatingBtn.classList.add('active');
        const ratings = ['Todas', '4.0+', '4.5+', '4.8+'];
        const currentText = filterRatingBtn.textContent.trim();
        let idx = ratings.findIndex(r => currentText.includes(r));
        idx = (idx + 1) % ratings.length;
        filterRatingBtn.innerHTML = `Avaliação: ${ratings[idx]} <span class="material-icons" style="font-size: 14px;">expand_more</span>`;
        state._ratingFilter = idx;
        renderCategoriesWithRatingFilter(idx);
      });
    }

    // Add to Cart from Details
    const addCartBtn = document.getElementById("btn-add-cart-trigger");
    addCartBtn.addEventListener("click", () => {
      addToCartFromDetail(state.activeProduct);
    });

    // Buy Now from Details
    const buyNowBtn = document.getElementById("btn-buy-now-trigger");
    buyNowBtn.addEventListener("click", () => {
      addToCartFromDetail(state.activeProduct);
      window.navigateTo("cart");
    });

    // Checkout button trigger
    const checkoutBtn = document.getElementById("checkout-trigger-btn");
    checkoutBtn.addEventListener("click", () => {
      alert("Compra finalizada com sucesso! Seus pedidos estão sendo processados.");
      state.cart = [];
      updateCartBadges();
      renderCart();
      
      // Update seller stats dynamically to show new orders simulation
      state.dashboard.pendingOrders += 3;
      state.dashboard.totalSales += 2964.55;
      state.dashboard.recentOrders.unshift({
        id: `#940${Math.floor(Math.random() * 90) + 13}`,
        product: "Pedido Múltiplo Meljad",
        client: "Você (Cliente)",
        image: "https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?w=100"
      });
      saveState(); // Persist checkout action
      renderDashboard();
    });

    // Seller Dashboard modal triggers
    const addProductBtn = document.getElementById("btn-add-product-modal-trigger");
    const modalOverlay = document.getElementById("add-product-modal");
    const cancelModalBtn = document.getElementById("btn-add-product-cancel");
    const saveProductBtn = document.getElementById("btn-add-product-save");

    addProductBtn.addEventListener("click", () => {
      modalOverlay.style.display = "flex";
    });

    cancelModalBtn.addEventListener("click", () => {
      modalOverlay.style.display = "none";
      clearModalForm();
    });

    saveProductBtn.addEventListener("click", () => {
      const name = document.getElementById("new-prod-name").value;
      const price = parseFloat(document.getElementById("new-prod-price").value);
      const cat = document.getElementById("new-prod-category").value;

      if (!name || isNaN(price)) {
        alert("Preencha todos os campos corretamente.");
        return;
      }

      // Add to simulated product database
      const newProduct = {
        id: `custom-${Math.random().toString(36).substr(2, 9)}`,
        name: name,
        image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=500&auto=format&fit=crop&q=60", // default console/gaming gear look
        price: price,
        rating: 5.0,
        reviews: 1,
        badge: "NOVO",
        shippingType: "FRETE GRÁTIS",
        shippingClass: "free"
      };

      state.products.unshift(newProduct);
      
      // Update dashboard active product counter
      state.dashboard.activeProducts++;
      
      // Update UI
      modalOverlay.style.display = "none";
      clearModalForm();
      saveState(); // Persist new product
      renderDashboard();
      renderCategories();
      alert("Produto adicionado com sucesso!");
    });
  }

  function addToCartFromDetail(prod) {
    const existing = state.cart.find(item => item.id === prod.id);
    if (existing) {
      existing.quantity++;
    } else {
      state.cart.push({
        id: prod.id,
        name: prod.name.split("-")[0].trim(), // keep it short like images
        subtitle: prod.name.includes("512GB") ? "512GB / Obsidian Black" : "Cor Selecionada / Padrão",
        badge: prod.badge,
        badgeClass: prod.badge === "MAIS VENDIDO" ? "hot" : "free",
        image: prod.images[0],
        price: prod.price,
        quantity: 1
      });
    }
    updateCartBadges();
    saveState(); // Persist adding to cart
    renderCart();
    alert(`"${prod.name}" adicionado ao carrinho!`);
  }

  function clearModalForm() {
    document.getElementById("new-prod-name").value = "";
    document.getElementById("new-prod-price").value = "";
    document.getElementById("new-prod-category").selectedIndex = 0;
  }

  // Price filter for categories
  function renderCategoriesWithPriceFilter(filterIdx) {
    const gridContainer = document.getElementById("search-products-grid");
    gridContainer.innerHTML = "";

    let list = [...state.products];
    const searchVal = document.getElementById("category-search-input").value.toLowerCase();

    if (searchVal) {
      list = list.filter(p =>
        p.name.toLowerCase().includes(searchVal) ||
        (p.description && p.description.toLowerCase().includes(searchVal))
      );
    }

    // Apply price filter
    if (filterIdx === 1) {
      list = list.filter(p => p.price <= 1000);
    } else if (filterIdx === 2) {
      list = list.filter(p => p.price >= 1000 && p.price <= 3000);
    } else if (filterIdx === 3) {
      list = list.filter(p => p.price > 3000);
    }

    if (list.length === 0) {
      gridContainer.innerHTML = `
        <div style="grid-column: 1 / -1; text-align: center; padding: 40px 16px; color: var(--text-muted);">
          <span class="material-icons" style="font-size: 48px; color: #1e1e22; margin-bottom: 12px;">search_off</span>
          <p style="font-weight: 600;">Nenhum produto encontrado</p>
          <p style="font-size: 11px; margin-top: 4px;">Tente ajustar seus filtros</p>
        </div>
      `;
      return;
    }

    renderProductCards(list, gridContainer);
  }

  // Rating filter for categories
  function renderCategoriesWithRatingFilter(filterIdx) {
    const gridContainer = document.getElementById("search-products-grid");
    gridContainer.innerHTML = "";

    let list = [...state.products];
    const searchVal = document.getElementById("category-search-input").value.toLowerCase();

    if (searchVal) {
      list = list.filter(p =>
        p.name.toLowerCase().includes(searchVal) ||
        (p.description && p.description.toLowerCase().includes(searchVal))
      );
    }

    // Apply rating filter
    const minRatings = [0, 4.0, 4.5, 4.8];
    if (filterIdx > 0) {
      list = list.filter(p => p.rating >= minRatings[filterIdx]);
    }

    if (list.length === 0) {
      gridContainer.innerHTML = `
        <div style="grid-column: 1 / -1; text-align: center; padding: 40px 16px; color: var(--text-muted);">
          <span class="material-icons" style="font-size: 48px; color: #1e1e22; margin-bottom: 12px;">search_off</span>
          <p style="font-weight: 600;">Nenhum produto encontrado</p>
          <p style="font-size: 11px; margin-top: 4px;">Tente ajustar seus filtros</p>
        </div>
      `;
      return;
    }

    renderProductCards(list, gridContainer);
  }

  // Shared helper to render product cards in a grid
  function renderProductCards(list, gridContainer) {
    list.forEach(prod => {
      const card = document.createElement("div");
      card.className = "product-card";

      card.onclick = (e) => {
        if (e.target.closest('.fav-btn')) return;

        state.activeProduct = {
          id: prod.id,
          name: prod.name,
          badge: prod.badge || "DESTAQUE",
          rating: prod.rating,
          reviewsCount: prod.reviews,
          price: prod.price,
          originalPrice: prod.price * 1.25,
          discount: `Economize R$ ${(prod.price * 0.25).toFixed(2).replace('.', ',')} (20% de desconto)`,
          description: `O ${prod.name} oferece o que há de melhor em tecnologia, design premium, tela imersiva e performance superior.`,
          images: [
            prod.image,
            "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500&auto=format&fit=crop&q=60",
            "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=500&auto=format&fit=crop&q=60"
          ],
          delivery: {
            estimate: prod.shippingType === "Entrega Rápida" ? "Entrega estimada para hoje" : "Entrega estimada para amanhã",
            cutoff: "Hoje dentro de 2h 15m",
            location: "Entregar em São Paulo, 01001-000"
          },
          seller: {
            name: "TechStore Oficial",
            badge: "Vendedor Platinum",
            url: "#"
          },
          highlights: [
            "Conectividade de última geração",
            "Bateria otimizada inteligente",
            "Materiais resistentes e premium"
          ],
          reviews: MOCK_DATA.productDetails.reviews,
          related: MOCK_DATA.productDetails.related
        };
        renderProductDetails(state.activeProduct);
        window.navigateTo("details");
      };

      const isFav = prod.favorite ? 'active' : '';
      const favIcon = prod.favorite ? 'favorite' : 'favorite_border';

      card.innerHTML = `
        ${prod.badge ? `<span class="product-badge-blue">${prod.badge}</span>` : ''}
        <button class="fav-btn ${isFav}" data-id="${prod.id}" aria-label="Favoritar">
          <span class="material-icons" style="font-size: 16px;">${favIcon}</span>
        </button>
        <div class="product-img-box">
          <img src="${prod.image}" alt="${prod.name}">
        </div>
        <h4 class="product-title">${prod.name}</h4>
        <div style="display: flex; align-items: center; margin-bottom: 6px;">
          <div class="star-rating">
            <span class="material-icons">star</span>
            <span style="font-weight: bold;">${prod.rating}</span>
          </div>
          <span class="rating-text">(${prod.reviews})</span>
        </div>
        <div class="product-price-row">
          <span class="product-price">R$ ${prod.price.toFixed(2).replace('.', ',')}</span>
          <span class="shipping-status ${prod.shippingClass}">${prod.shippingType}</span>
        </div>
      `;
      gridContainer.appendChild(card);
    });

    // Favorite click listeners
    gridContainer.querySelectorAll(".fav-btn").forEach(btn => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const id = btn.getAttribute("data-id");
        const prod = state.products.find(p => p.id === id);
        if (prod) {
          prod.favorite = !prod.favorite;
          saveState();
          const icon = btn.querySelector(".material-icons");
          if (prod.favorite) {
            btn.classList.add("active");
            icon.textContent = "favorite";
          } else {
            btn.classList.remove("active");
            icon.textContent = "favorite_border";
          }
        }
      });
    });
  }

  // Dev page "Me avise" chip handler
  function setupDevPageChips() {
    document.querySelectorAll('.dev-chip').forEach(chip => {
      chip.addEventListener('click', () => {
        showToast('Notificação registrada! Você será avisado quando esta funcionalidade estiver disponível.');
      });
    });
  }

  // Toast notification helper
  function showToast(message) {
    let existingToast = document.querySelector('.toast-notification');
    if (existingToast) existingToast.remove();

    const toast = document.createElement('div');
    toast.className = 'toast-notification';
    toast.innerHTML = `
      <span class="material-icons" style="font-size: 18px; color: #00FF66;">check_circle</span>
      <span>${message}</span>
    `;
    document.querySelector('.app-container').appendChild(toast);

    setTimeout(() => {
      toast.classList.add('show');
    }, 10);

    setTimeout(() => {
      toast.classList.remove('show');
      setTimeout(() => toast.remove(), 300);
    }, 3000);
  }

  // Run initial calculations
  init();
  setupDevPageChips();
});
