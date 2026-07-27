// MELJAD Platform — Complete Multi-Role Application Logic
document.addEventListener("DOMContentLoaded", () => {
  // ═══ GLOBAL STATE ═══
  let state = {
    currentRole: "consumer",
    currentScreen: "login",
    cart: [...MOCK_DATA.initialCart],
    products: [...MOCK_DATA.searchProducts],
    activeProduct: { ...MOCK_DATA.productDetails },
    categories: [...MOCK_DATA.categories],
    selectedRole: "consumer"
  };

  // ═══ ROLE CONFIGURATIONS ═══
  const roleConfigs = {
    consumer: {
      label: "Consumidor",
      homeScreen: "consumer-home",
      nav: [
        { id: "consumer-home", icon: "home", label: "Início" },
        { id: "consumer-search", icon: "search", label: "Buscar" },
        { id: "consumer-cart", icon: "shopping_bag", label: "Carrinho" },
        { id: "consumer-favorites", icon: "favorite", label: "Favoritos" },
        { id: "consumer-profile", icon: "person", label: "Perfil" }
      ],
      sidebar: [
        { screen: "consumer-home", icon: "home", label: "Início" },
        { screen: "consumer-categories", icon: "grid_view", label: "Categorias" },
        { screen: "consumer-history", icon: "shopping_bag", label: "Meus Pedidos" },
        { screen: "consumer-favorites", icon: "favorite", label: "Favoritos" },
        { screen: "consumer-notifications", icon: "notifications", label: "Notificações" },
        { screen: "consumer-chat", icon: "chat", label: "Mensagens" },
        { divider: true },
        { screen: "consumer-profile", icon: "person", label: "Meu Perfil" }
      ],
      showCart: true,
      showNotifications: true
    },
    merchant: {
      label: "Comerciante",
      homeScreen: "merchant-dashboard",
      nav: [
        { id: "merchant-dashboard", icon: "dashboard", label: "Painel" },
        { id: "merchant-products", icon: "inventory_2", label: "Produtos" },
        { id: "merchant-orders", icon: "receipt", label: "Pedidos" },
        { id: "merchant-chat", icon: "chat", label: "Chat" },
        { id: "merchant-profile", icon: "storefront", label: "Loja" }
      ],
      sidebar: [
        { screen: "merchant-dashboard", icon: "dashboard", label: "Dashboard" },
        { screen: "merchant-store", icon: "edit", label: "Cadastro da Loja" },
        { screen: "merchant-products", icon: "inventory_2", label: "Produtos" },
        { screen: "merchant-stock", icon: "warehouse", label: "Estoque" },
        { screen: "merchant-orders", icon: "receipt", label: "Pedidos" },
        { screen: "merchant-finance", icon: "payments", label: "Financeiro" },
        { screen: "merchant-reports", icon: "bar_chart", label: "Relatórios" },
        { screen: "merchant-promos", icon: "local_offer", label: "Promoções" },
        { screen: "merchant-ads", icon: "campaign", label: "Propagandas" },
        { divider: true },
        { screen: "merchant-chat", icon: "chat", label: "Chat Clientes" },
        { screen: "merchant-chat-meljad", icon: "support_agent", label: "Chat MELJAD" },
        { screen: "merchant-profile", icon: "storefront", label: "Perfil da Loja" }
      ],
      showCart: false,
      showNotifications: true
    },
    driver: {
      label: "Entregador",
      homeScreen: "driver-dashboard",
      nav: [
        { id: "driver-dashboard", icon: "dashboard", label: "Painel" },
        { id: "driver-deliveries", icon: "list_alt", label: "Entregas" },
        { id: "driver-routes", icon: "map", label: "Mapa" },
        { id: "driver-earnings", icon: "payments", label: "Ganhos" },
        { id: "driver-profile", icon: "person", label: "Perfil" }
      ],
      sidebar: [
        { screen: "driver-dashboard", icon: "dashboard", label: "Dashboard" },
        { screen: "driver-deliveries", icon: "list_alt", label: "Entregas" },
        { screen: "driver-schedule", icon: "calendar_today", label: "Agendamento" },
        { screen: "driver-routes", icon: "map", label: "Rotas / Mapa" },
        { screen: "driver-history", icon: "history", label: "Histórico" },
        { screen: "driver-earnings", icon: "payments", label: "Ganhos" },
        { divider: true },
        { screen: "driver-chat", icon: "support_agent", label: "Chat Suporte" },
        { screen: "driver-profile", icon: "person", label: "Perfil" }
      ],
      showCart: false,
      showNotifications: true
    },
    support: {
      label: "Suporte",
      homeScreen: "support-dashboard",
      nav: [
        { id: "support-dashboard", icon: "dashboard", label: "Painel" },
        { id: "support-tickets", icon: "confirmation_number", label: "Chamados" },
        { id: "support-chat", icon: "chat", label: "Chat" },
        { id: "support-reports", icon: "bar_chart", label: "Relatórios" },
        { id: "support-profile", icon: "person", label: "Perfil" }
      ],
      sidebar: [
        { screen: "support-dashboard", icon: "dashboard", label: "Dashboard" },
        { screen: "support-tickets", icon: "confirmation_number", label: "Chamados" },
        { screen: "support-customer", icon: "person", label: "Atend. Clientes" },
        { screen: "support-merchant", icon: "storefront", label: "Atend. Comerciantes" },
        { screen: "support-driver", icon: "local_shipping", label: "Atend. Entregadores" },
        { screen: "support-history", icon: "history", label: "Histórico" },
        { screen: "support-reports", icon: "bar_chart", label: "Relatórios" },
        { divider: true },
        { screen: "support-chat", icon: "chat", label: "Chat Equipe" },
        { screen: "support-profile", icon: "person", label: "Perfil" }
      ],
      showCart: false,
      showNotifications: true
    },
    admin: {
      label: "Admin MELJAD",
      homeScreen: "admin-dashboard",
      nav: [
        { id: "admin-dashboard", icon: "dashboard", label: "Painel" },
        { id: "admin-users", icon: "people", label: "Usuários" },
        { id: "admin-finance", icon: "payments", label: "Finanças" },
        { id: "admin-chat", icon: "chat", label: "Chat" },
        { id: "admin-settings", icon: "settings", label: "Config" }
      ],
      sidebar: [
        { screen: "admin-dashboard", icon: "dashboard", label: "Dashboard" },
        { screen: "admin-users", icon: "people", label: "Usuários" },
        { screen: "admin-merchants", icon: "storefront", label: "Comerciantes" },
        { screen: "admin-drivers", icon: "local_shipping", label: "Entregadores" },
        { screen: "admin-support", icon: "headset_mic", label: "Suporte" },
        { screen: "admin-approvals", icon: "how_to_reg", label: "Aprovações" },
        { screen: "admin-products", icon: "inventory_2", label: "Produtos" },
        { divider: true },
        { screen: "admin-finance", icon: "payments", label: "Financeiro" },
        { screen: "admin-reports", icon: "bar_chart", label: "Relatórios" },
        { screen: "admin-messages", icon: "email", label: "Mensagens" },
        { screen: "admin-chat", icon: "chat", label: "Chat MELJAD" },
        { screen: "admin-settings", icon: "settings", label: "Configurações" }
      ],
      showCart: false,
      showNotifications: true
    }
  };

  // ═══ DOM REFS ═══
  const bottomNav = document.getElementById("bottom-nav");
  const headerRoleBadge = document.getElementById("header-role-badge");
  const headerCartBtn = document.getElementById("header-cart-btn");
  const headerNotifBtn = document.getElementById("header-notifications-btn");
  const headerThemeBtn = document.getElementById("header-theme-btn");
  const themeIcon = document.getElementById("theme-icon");
  const sidebarMenu = document.getElementById("sidebar-menu-items");

  // ═══ INIT ═══
  function init() {
    setupLoginListeners();
    setupSidebar();
    setupModals();
    setupChatInputs();
    setupThemeToggle();
    startCountdown();
  }

  // ═══ THEME TOGGLE ═══
  function setupThemeToggle() {
    // Check saved theme
    const savedTheme = localStorage.getItem("meljad_theme");
    if (savedTheme === "light") {
      document.body.classList.add("light-mode");
      themeIcon.textContent = "dark_mode";
    }

    headerThemeBtn.addEventListener("click", () => {
      document.body.classList.toggle("light-mode");
      if (document.body.classList.contains("light-mode")) {
        themeIcon.textContent = "dark_mode";
        localStorage.setItem("meljad_theme", "light");
      } else {
        themeIcon.textContent = "light_mode";
        localStorage.setItem("meljad_theme", "dark");
      }
    });
  }

  // ═══ LOGIN ═══
  function setupLoginListeners() {
    // Tab switching
    document.querySelectorAll(".login-tab").forEach(tab => {
      tab.addEventListener("click", () => {
        document.querySelectorAll(".login-tab").forEach(t => t.classList.remove("active"));
        tab.classList.add("active");
        const target = tab.dataset.tab;
        document.querySelectorAll(".login-form-panel").forEach(p => p.classList.remove("active"));
        document.getElementById(target + "-form").classList.add("active");
      });
    });

    // Role selection
    document.querySelectorAll(".role-option").forEach(btn => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".role-option").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        state.selectedRole = btn.dataset.role;
      });
    });

    // Login button
    document.getElementById("btn-login").addEventListener("click", () => {
      state.currentRole = state.selectedRole;
      const config = roleConfigs[state.currentRole];
      setupRoleUI(config);
      navigateTo(config.homeScreen);
      renderAllScreens();
    });
  }

  // ═══ ROLE UI SETUP ═══
  function setupRoleUI(config) {
    // Header
    headerRoleBadge.textContent = config.label;
    headerCartBtn.style.display = config.showCart ? "flex" : "none";
    headerNotifBtn.style.display = config.showNotifications ? "flex" : "none";
    if (config.showCart) updateCartBadge();

    // Bottom Nav
    bottomNav.innerHTML = "";
    config.nav.forEach(item => {
      const btn = document.createElement("button");
      btn.className = "nav-tab";
      btn.id = "nav-" + item.id;
      btn.onclick = () => navigateTo(item.id);
      btn.innerHTML = `<span class="material-icons">${item.icon}</span><span>${item.label}</span>`;
      bottomNav.appendChild(btn);
    });

    // Sidebar
    sidebarMenu.innerHTML = "";
    config.sidebar.forEach(item => {
      if (item.divider) {
        const div = document.createElement("div");
        div.className = "sidebar-divider";
        sidebarMenu.appendChild(div);
      } else {
        const link = document.createElement("a");
        link.className = "sidebar-link";
        link.href = "#";
        link.innerHTML = `<span class="material-icons">${item.icon}</span> ${item.label}`;
        link.onclick = (e) => {
          e.preventDefault();
          navigateTo(item.screen);
          closeSidebar();
        };
        sidebarMenu.appendChild(link);
      }
    });
    // Add logout
    const logoutDiv = document.createElement("div");
    logoutDiv.className = "sidebar-divider";
    sidebarMenu.appendChild(logoutDiv);
    const logoutLink = document.createElement("a");
    logoutLink.className = "sidebar-link";
    logoutLink.href = "#";
    logoutLink.style.color = "#EF4444";
    logoutLink.innerHTML = `<span class="material-icons">logout</span> Sair`;
    logoutLink.onclick = (e) => { e.preventDefault(); closeSidebar(); navigateTo("login"); };
    sidebarMenu.appendChild(logoutLink);
  }

  // ═══ NAVIGATION ═══
  window.navigateTo = function(screenId) {
    // Handle login screen specially
    if (screenId === "login") {
      document.querySelectorAll(".screen").forEach(s => s.classList.remove("active"));
      document.getElementById("screen-login").classList.add("active");
      document.getElementById("app-header").style.display = "none";
      bottomNav.style.display = "none";
      state.currentScreen = "login";
      return;
    }

    // Show header and nav
    document.getElementById("app-header").style.display = "flex";
    bottomNav.style.display = "flex";

    // Hide all screens, show target
    document.querySelectorAll(".screen").forEach(s => s.classList.remove("active"));
    const target = document.getElementById("screen-" + screenId);
    if (target) {
      target.classList.add("active");
    }

    // Update bottom nav active state
    document.querySelectorAll(".nav-tab").forEach(t => t.classList.remove("active"));
    const navBtn = document.getElementById("nav-" + screenId);
    if (navBtn) {
      navBtn.classList.add("active");
    } else {
      // Find parent nav that best matches
      const config = roleConfigs[state.currentRole];
      if (config) {
        const prefix = screenId.split("-").slice(0, -1).join("-");
        config.nav.forEach(n => {
          if (screenId.startsWith(n.id.split("-").slice(0, -1).join("-"))) {
            const nb = document.getElementById("nav-" + n.id);
            // Keep first nav tab active as fallback
          }
        });
      }
    }

    state.currentScreen = screenId;
    document.getElementById("screen-content").scrollTop = 0;
  };

  window.closeModal = function(id) {
    document.getElementById(id).classList.remove("active");
  };

  // ═══ SIDEBAR ═══
  function setupSidebar() {
    const sidebar = document.getElementById("app-sidebar");
    const overlay = document.getElementById("sidebar-overlay");
    const openBtn = document.getElementById("btn-open-sidebar");
    const closeBtn = document.getElementById("close-sidebar-btn");

    openBtn.addEventListener("click", () => {
      sidebar.classList.add("active");
      overlay.classList.add("active");
    });

    closeBtn.addEventListener("click", closeSidebar);
    overlay.addEventListener("click", closeSidebar);
  }

  function closeSidebar() {
    document.getElementById("app-sidebar").classList.remove("active");
    document.getElementById("sidebar-overlay").classList.remove("active");
  }

  // ═══ MODALS ═══
  function setupModals() {
    // Add Product Modal
    const addBtns = [
      document.getElementById("btn-add-product-modal-trigger"),
      document.getElementById("btn-add-product-trigger2")
    ];
    addBtns.forEach(btn => {
      if (btn) btn.addEventListener("click", () => {
        document.getElementById("add-product-modal").classList.add("active");
      });
    });

    const cancelBtn = document.getElementById("btn-add-product-cancel");
    if (cancelBtn) cancelBtn.addEventListener("click", () => {
      document.getElementById("add-product-modal").classList.remove("active");
    });

    const saveBtn = document.getElementById("btn-add-product-save");
    if (saveBtn) saveBtn.addEventListener("click", () => {
      document.getElementById("add-product-modal").classList.remove("active");
      showToast("Produto adicionado com sucesso!");
    });

    // Payment confirmation
    const payBtn = document.getElementById("btn-confirm-payment");
    if (payBtn) payBtn.addEventListener("click", () => {
      document.getElementById("payment-success-modal").classList.add("active");
    });

    // Add to cart
    const addCartBtn = document.getElementById("btn-add-cart-trigger");
    if (addCartBtn) addCartBtn.addEventListener("click", () => {
      showToast("Produto adicionado ao carrinho!");
      state.cart.push({
        id: "new-" + Date.now(), name: state.activeProduct.name,
        subtitle: "", badge: null, badgeClass: null,
        image: state.activeProduct.images[0],
        price: state.activeProduct.price, quantity: 1
      });
      updateCartBadge();
    });

    // Payment method selection
    document.querySelectorAll(".payment-method-option").forEach(opt => {
      opt.addEventListener("click", () => {
        document.querySelectorAll(".payment-method-option").forEach(o => o.classList.remove("selected"));
        opt.classList.add("selected");
        opt.querySelector("input").checked = true;
      });
    });

    // Toggle switches
    document.querySelectorAll(".toggle-switch").forEach(toggle => {
      toggle.addEventListener("click", () => {
        toggle.classList.toggle("active");
        if (toggle.id === "theme-toggle") {
          document.body.classList.toggle("light-mode", !toggle.classList.contains("active"));
        }
      });
    });

    // Driver online toggle
    const driverToggle = document.getElementById("driver-online-toggle");
    if (driverToggle) driverToggle.addEventListener("click", () => {
      driverToggle.classList.toggle("active");
      if (driverToggle.classList.contains("active")) {
        driverToggle.innerHTML = '<span class="material-icons" style="font-size:14px;">circle</span> Online';
      } else {
        driverToggle.innerHTML = '<span class="material-icons" style="font-size:14px;">circle</span> Offline';
      }
    });

    // Schedule slots
    document.addEventListener("click", (e) => {
      if (e.target.classList.contains("schedule-slot")) {
        e.target.classList.toggle("active");
      }
    });

    // Filter pills
    document.addEventListener("click", (e) => {
      if (e.target.classList.contains("filter-pill")) {
        const row = e.target.parentElement;
        row.querySelectorAll(".filter-pill").forEach(p => p.classList.remove("active"));
        e.target.classList.add("active");
      }
    });

    // Approval buttons
    document.addEventListener("click", (e) => {
      if (e.target.classList.contains("btn-approve")) {
        const card = e.target.closest(".approval-card");
        if (card) { card.style.opacity = "0.5"; showToast("Cadastro aprovado!"); }
      }
      if (e.target.classList.contains("btn-deny")) {
        const card = e.target.closest(".approval-card");
        if (card) { card.style.opacity = "0.3"; showToast("Cadastro recusado."); }
      }
    });
  }

  // ═══ CHAT INPUTS ═══
  function setupChatInputs() {
    const sendChat = (inputId, containerId) => {
      const input = document.getElementById(inputId);
      const container = document.getElementById(containerId);
      if (!input || !container) return;

      const send = () => {
        const text = input.value.trim();
        if (!text) return;
        const msg = document.createElement("div");
        msg.className = "chat-msg sent";
        const now = new Date();
        msg.innerHTML = `<div class="chat-msg-bubble"><p>${text}</p><span class="chat-msg-time">${now.getHours()}:${String(now.getMinutes()).padStart(2, '0')}</span></div>`;
        container.appendChild(msg);
        input.value = "";
        container.scrollTop = container.scrollHeight;

        // Auto reply after 1s
        setTimeout(() => {
          const reply = document.createElement("div");
          reply.className = "chat-msg received";
          reply.innerHTML = `<div class="chat-msg-avatar">M</div><div class="chat-msg-bubble"><p>Obrigado pela mensagem! Estamos analisando. 😊</p><span class="chat-msg-time">${now.getHours()}:${String(now.getMinutes() + 1).padStart(2, '0')}</span></div>`;
          container.appendChild(reply);
          container.scrollTop = container.scrollHeight;
        }, 1000);
      };

      input.addEventListener("keypress", (e) => { if (e.key === "Enter") send(); });
      const sendBtn = input.parentElement.querySelector(".chat-send-btn");
      if (sendBtn) sendBtn.addEventListener("click", send);
    };

    sendChat("consumer-chat-input", "consumer-chat-messages");
  }

  // ═══ TOAST ═══
  function showToast(message) {
    const toast = document.getElementById("app-toast");
    document.getElementById("toast-text").textContent = message;
    toast.classList.add("active");
    setTimeout(() => toast.classList.remove("active"), 2500);
  }

  // ═══ COUNTDOWN ═══
  function startCountdown() {
    let h = 5, m = 22, s = 17;
    const el = document.getElementById("countdown-timer");
    if (!el) return;
    setInterval(() => {
      s--;
      if (s < 0) { s = 59; m--; }
      if (m < 0) { m = 59; h--; }
      if (h < 0) { el.textContent = "Oferta Expirada"; return; }
      el.textContent = `Termina em ${String(h).padStart(2,'0')}:${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`;
    }, 1000);
  }

  // ═══ CART BADGE ═══
  function updateCartBadge() {
    const total = state.cart.reduce((s, i) => s + i.quantity, 0);
    const badge = document.getElementById("cart-badge-count");
    if (badge) badge.textContent = total;
  }

  // ═══ RENDER ALL SCREENS ═══
  function renderAllScreens() {
    renderConsumerHome();
    renderConsumerSearch();
    renderConsumerCategories();
    renderConsumerDetails();
    renderConsumerCompare();
    renderConsumerCart();
    renderConsumerFavorites();
    renderConsumerHistory();
    renderConsumerReviews();
    renderConsumerNotifications();
    renderConsumerChat();
    renderMerchantDashboard();
    renderMerchantProducts();
    renderMerchantStock();
    renderMerchantOrders();
    renderMerchantFinance();
    renderMerchantReports();
    renderMerchantPromos();
    renderMerchantCustomerChats();
    renderDriverDashboard();
    renderDriverDeliveries();
    renderDriverSchedule();
    renderDriverHistory();
    renderDriverEarnings();
    renderSupportDashboard();
    renderSupportTickets();
    renderSupportServiceTickets();
    renderSupportHistory();
    renderSupportTeamChat();
    renderAdminDashboard();
    renderAdminUsers();
    renderAdminMerchants();
    renderAdminDrivers();
    renderAdminApprovals();
    renderAdminProducts();
    renderAdminFinance();
    renderAdminChat();
    renderAdminMessages();
  }

  // ═══ HELPERS ═══
  function formatCurrency(val) {
    return `R$ ${val.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  }

  function createStars(rating) {
    let html = '';
    for (let i = 1; i <= 5; i++) {
      html += `<span class="material-icons" style="font-size:12px;color:#FFB800;">${i <= rating ? 'star' : 'star_border'}</span>`;
    }
    return html;
  }

  function renderBarChart(containerId, data, labels, maxVal) {
    const container = document.getElementById(containerId);
    if (!container) return;
    const max = maxVal || Math.max(...data);
    container.innerHTML = data.map((val, i) => {
      const pct = (val / max) * 100;
      return `<div class="bar-col"><div class="bar-value">${typeof val === 'number' && val >= 1000 ? (val/1000).toFixed(0) + 'K' : val}</div><div class="bar-fill" style="height:${pct}%;"></div><div class="bar-label">${labels[i]}</div></div>`;
    }).join('');
  }

  // ═══ CONSUMER RENDERS ═══
  function renderConsumerHome() {
    // Categories
    const catContainer = document.getElementById("home-categories-list");
    if (!catContainer) return;
    catContainer.innerHTML = state.categories.map(c => `
      <div class="category-card" onclick="navigateTo('consumer-categories')">
        <div class="category-icon-box"><span class="material-icons">${c.icon}</span></div>
        <span class="category-name">${c.name}</span>
      </div>
    `).join('');

    // Offers
    const offersContainer = document.getElementById("home-offers-list");
    if (offersContainer) {
      offersContainer.innerHTML = MOCK_DATA.dailyOffers.map(o => `
        <div class="offer-card" onclick="navigateTo('consumer-details')">
          <img class="offer-card-img" src="${o.image}" alt="${o.name}" loading="lazy">
          <div class="offer-card-body">
            <span class="offer-discount-badge">${o.discount}</span>
            <p class="offer-card-name">${o.name}</p>
            <div class="offer-card-rating">
              <span class="material-icons">star</span>
              <span>${o.rating} (${o.reviews})</span>
            </div>
            <div class="offer-card-price">${formatCurrency(o.price)}</div>
            <div class="offer-card-original">${formatCurrency(o.originalPrice)}</div>
          </div>
        </div>
      `).join('');
    }

    // Sponsored
    const sponContainer = document.getElementById("home-sponsored-list");
    if (sponContainer) {
      sponContainer.innerHTML = MOCK_DATA.sponsoredProducts.map(p => `
        <div class="offer-card" onclick="navigateTo('consumer-details')">
          <img class="offer-card-img" src="${p.image}" alt="${p.name}" loading="lazy">
          <div class="offer-card-body">
            <span class="product-badge-green" style="margin-bottom:4px;">${p.badge}</span>
            <p class="offer-card-name">${p.name}</p>
            <div class="offer-card-rating"><span class="material-icons">star</span><span>${p.rating}</span></div>
            <div class="offer-card-price">${formatCurrency(p.price)}</div>
          </div>
        </div>
      `).join('');
    }
  }

  function renderConsumerSearch() {
    const grid = document.getElementById("search-products-grid");
    if (!grid) return;
    grid.innerHTML = state.products.map(p => `
      <div class="product-card" onclick="navigateTo('consumer-details')">
        <img class="product-card-img" src="${p.image}" alt="${p.name}" loading="lazy">
        <div class="product-card-body">
          ${p.badge ? `<span class="product-card-badge new">${p.badge}</span>` : ''}
          <p class="product-card-name">${p.name}</p>
          <div class="offer-card-rating"><span class="material-icons">star</span><span>${p.rating} (${p.reviews})</span></div>
          <div class="product-card-price">${formatCurrency(p.price)}</div>
          <div class="product-card-shipping ${p.shippingClass}">${p.shippingType}</div>
        </div>
      </div>
    `).join('');
  }

  function renderConsumerCategories() {
    const grid = document.getElementById("categories-full-grid");
    if (!grid) return;
    grid.innerHTML = state.categories.map(c => `
      <div class="category-full-card" onclick="navigateTo('consumer-search')">
        <span class="material-icons">${c.icon}</span>
        <h4>${c.name}</h4>
        <p>${c.count.toLocaleString()} produtos</p>
      </div>
    `).join('');
  }

  function renderConsumerDetails() {
    const p = state.activeProduct;
    const mainImg = document.getElementById("detail-main-image");
    if (mainImg) mainImg.src = p.images[0];

    const setEl = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
    setEl("detail-badge", p.badge);
    setEl("detail-rating-number", p.rating);
    setEl("detail-reviews-count", `(${p.reviewsCount.toLocaleString()})`);
    setEl("detail-title", p.name);
    setEl("detail-description", p.description);
    setEl("detail-old-price", formatCurrency(p.originalPrice));
    setEl("detail-price", formatCurrency(p.price));
    setEl("detail-savings", p.discount);
    setEl("delivery-estimate", p.delivery.estimate);
    setEl("delivery-cutoff", p.delivery.cutoff);

    // Thumbnails
    const thumbs = document.getElementById("detail-thumbs-container");
    if (thumbs) {
      thumbs.innerHTML = p.images.map((img, i) => `
        <div class="thumb-box ${i === 0 ? 'active' : ''}" onclick="document.getElementById('detail-main-image').src='${img}'; document.querySelectorAll('.thumb-box').forEach(t=>t.classList.remove('active')); this.classList.add('active');">
          <img src="${img}" alt="Thumb ${i+1}" loading="lazy">
        </div>
      `).join('');
    }

    // Highlights
    const highlights = document.getElementById("detail-highlights-list");
    if (highlights) {
      highlights.innerHTML = p.highlights.map(h => `
        <div class="highlight-item"><span class="material-icons">check_circle</span> ${h}</div>
      `).join('');
    }

    // Reviews
    const reviews = document.getElementById("detail-reviews-list");
    if (reviews) {
      reviews.innerHTML = p.reviews.map(r => `
        <div class="review-item">
          <div class="review-header">
            <div class="review-avatar">${r.avatar}</div>
            <div>
              <div class="review-author">${r.author}</div>
              ${r.purchaseVerified ? '<div class="review-verified"><span class="material-icons" style="font-size:10px;">verified</span> Compra verificada</div>' : ''}
            </div>
          </div>
          <div class="review-stars">${createStars(r.rating)}</div>
          <div class="review-title-text">${r.title}</div>
          <div class="review-content">${r.content}</div>
        </div>
      `).join('');
    }
  }

  function renderConsumerCompare() {
    const list = document.getElementById("compare-prices-list");
    if (!list) return;
    list.innerHTML = state.activeProduct.comparePrices.map((c, i) => `
      <div class="compare-item ${i === 0 ? 'best' : ''}">
        <div class="compare-item-header">
          <span class="compare-store-name">${c.store}</span>
          ${c.badge ? `<span class="compare-badge">${c.badge}</span>` : ''}
        </div>
        <div class="compare-price">${formatCurrency(c.price)}</div>
        <div class="compare-details">
          <div class="compare-detail">Frete: <span>${c.shipping}</span></div>
          <div class="compare-detail">Entrega: <span>${c.delivery}</span></div>
        </div>
      </div>
    `).join('');
  }

  function renderConsumerCart() {
    const list = document.getElementById("cart-items-list");
    if (!list) return;

    const totalItems = state.cart.reduce((s, i) => s + i.quantity, 0);
    const countEl = document.getElementById("cart-title-count");
    if (countEl) countEl.textContent = `${totalItems} itens`;

    list.innerHTML = state.cart.map((item, idx) => `
      <div class="cart-item">
        <img class="cart-item-img" src="${item.image}" alt="${item.name}" loading="lazy">
        <div class="cart-item-info">
          <div class="cart-item-name">${item.name}</div>
          <div class="cart-item-subtitle">${item.subtitle || ''}</div>
          ${item.badge ? `<span class="cart-item-badge ${item.badgeClass || ''}">${item.badge}</span>` : ''}
          <div class="cart-item-price">${formatCurrency(item.price * item.quantity)}</div>
          <div class="cart-item-qty">
            <button class="qty-btn" onclick="updateCartQty(${idx}, -1)">−</button>
            <span class="qty-value">${item.quantity}</span>
            <button class="qty-btn" onclick="updateCartQty(${idx}, 1)">+</button>
          </div>
        </div>
      </div>
    `).join('');

    const total = state.cart.reduce((s, i) => s + i.price * i.quantity, 0);
    const totalEl = document.getElementById("cart-payment-total");
    if (totalEl) totalEl.textContent = formatCurrency(total);

    const paySubtotal = document.getElementById("payment-subtotal");
    if (paySubtotal) paySubtotal.textContent = formatCurrency(total);
    const payTotal = document.getElementById("payment-total");
    if (payTotal) payTotal.textContent = formatCurrency(total);

    updateCartBadge();
  }

  window.updateCartQty = function(idx, delta) {
    state.cart[idx].quantity = Math.max(0, state.cart[idx].quantity + delta);
    if (state.cart[idx].quantity === 0) state.cart.splice(idx, 1);
    renderConsumerCart();
  };

  function renderConsumerFavorites() {
    const list = document.getElementById("favorites-list");
    if (!list) return;
    const favCount = document.getElementById("favorites-count");
    if (favCount) favCount.textContent = `${MOCK_DATA.consumerFavorites.length} itens`;

    list.innerHTML = MOCK_DATA.consumerFavorites.map(f => `
      <div class="favorite-card" onclick="navigateTo('consumer-details')">
        <img src="${f.image}" alt="${f.name}" loading="lazy">
        <div class="favorite-card-info">
          <h4>${f.name}</h4>
          <div class="star-rating"><span class="material-icons">star</span><span style="font-size:11px;">${f.rating}</span></div>
          <div class="price">${formatCurrency(f.price)}</div>
        </div>
        <button class="favorite-remove-btn" onclick="event.stopPropagation();showToast('Removido dos favoritos');this.closest('.favorite-card').style.display='none';"><span class="material-icons">favorite</span></button>
      </div>
    `).join('');
  }

  function renderConsumerHistory() {
    const list = document.getElementById("consumer-orders-list");
    if (!list) return;
    list.innerHTML = MOCK_DATA.consumerOrders.map(o => `
      <div class="order-card" onclick="navigateTo('consumer-tracking')">
        <img src="${o.image}" alt="${o.product}" loading="lazy">
        <div class="order-card-info">
          <h4>${o.product}</h4>
          <span class="order-id">${o.id}</span>
          <span class="order-date"> • ${o.date}</span>
          <div class="order-price">${formatCurrency(o.price)}</div>
        </div>
        <div class="order-card-status">
          <span class="status-badge ${o.statusClass}">${o.status}</span>
        </div>
      </div>
    `).join('');
  }

  function renderConsumerReviews() {
    const list = document.getElementById("reviews-full-list");
    if (!list) return;
    list.innerHTML = state.activeProduct.reviews.map(r => `
      <div class="review-item">
        <div class="review-header">
          <div class="review-avatar">${r.avatar}</div>
          <div>
            <div class="review-author">${r.author}</div>
            ${r.purchaseVerified ? '<div class="review-verified"><span class="material-icons" style="font-size:10px;">verified</span> Compra verificada</div>' : ''}
          </div>
        </div>
        <div class="review-stars">${createStars(r.rating)}</div>
        <div class="review-title-text">${r.title}</div>
        <div class="review-content">${r.content}</div>
      </div>
    `).join('');
  }

  function renderConsumerNotifications() {
    const list = document.getElementById("notifications-list");
    if (!list) return;
    list.innerHTML = MOCK_DATA.notifications.map(n => `
      <div class="notification-item ${n.read ? '' : 'unread'}">
        <div class="notification-icon-box ${n.type}"><span class="material-icons">${n.icon}</span></div>
        <div class="notification-content">
          <h4>${n.title}</h4>
          <p>${n.desc}</p>
        </div>
        <span class="notification-time">${n.time}</span>
      </div>
    `).join('');
  }

  function renderConsumerChat() {
    const container = document.getElementById("consumer-chat-messages");
    if (!container) return;
    container.innerHTML = MOCK_DATA.chatMessages.map(m => {
      if (m.from === "user") {
        return `<div class="chat-msg sent"><div class="chat-msg-bubble"><p>${m.text}</p><span class="chat-msg-time">${m.time}</span></div></div>`;
      }
      return `<div class="chat-msg received"><div class="chat-msg-avatar">${m.avatar}</div><div class="chat-msg-bubble"><p>${m.text}</p><span class="chat-msg-time">${m.time}</span></div></div>`;
    }).join('');
  }

  // ═══ MERCHANT RENDERS ═══
  function renderMerchantDashboard() {
    const d = MOCK_DATA.merchantDashboard;
    const kpi = document.getElementById("merchant-kpi-container");
    if (!kpi) return;

    kpi.innerHTML = `
      <div class="kpi-card"><div class="kpi-card-left"><div class="kpi-icon-box" style="background:#E0F2FE1a;color:#0284C7;"><span class="material-icons">payments</span></div><div class="kpi-info"><span class="kpi-label">Vendas Totais</span><span class="kpi-value">${formatCurrency(d.totalSales)}</span></div></div><span class="kpi-badge-green">${d.salesGrowth}</span></div>
      <div class="kpi-card"><div class="kpi-card-left"><div class="kpi-icon-box" style="background:#FEF3C71a;color:#D97706;"><span class="material-icons">pending_actions</span></div><div class="kpi-info"><span class="kpi-label">Pedidos Pendentes</span><span class="kpi-value">${d.pendingOrders}</span></div></div><span class="kpi-period">Hoje</span></div>
      <div class="kpi-card"><div class="kpi-card-left"><div class="kpi-icon-box" style="background:#E0F2FE1a;color:#1E40AF;"><span class="material-icons">inventory_2</span></div><div class="kpi-info"><span class="kpi-label">Produtos Ativos</span><span class="kpi-value">${d.activeProducts.toLocaleString()}</span></div></div><span class="kpi-period">Ativos</span></div>
      <div class="kpi-card"><div class="kpi-card-left"><div class="kpi-icon-box" style="background:#00FF661a;color:#00FF66;"><span class="material-icons">people</span></div><div class="kpi-info"><span class="kpi-label">Total Clientes</span><span class="kpi-value">${d.totalCustomers.toLocaleString()}</span></div></div><span class="kpi-badge-green">${d.customerGrowth}</span></div>
    `;

    // Recent Orders
    const orders = document.getElementById("merchant-recent-orders");
    if (orders) {
      orders.innerHTML = d.recentOrders.map(o => `
        <div class="merchant-order-row">
          <img src="${o.image}" alt="${o.product}" loading="lazy">
          <div class="merchant-order-info"><h4>${o.product}</h4><p>${o.id} • ${o.client}</p></div>
          <span class="status-badge ${o.statusClass}">${o.status}</span>
        </div>
      `).join('');
    }

    // Insights
    const insights = document.getElementById("merchant-insights-list");
    if (insights) {
      insights.innerHTML = d.insights.map(i => `
        <div class="insight-row">
          <span class="insight-label">${i.category}</span>
          <div class="insight-bar"><div class="insight-bar-fill" style="width:${i.percentage}%;"></div></div>
          <span class="insight-pct">${i.percentage}%</span>
        </div>
      `).join('');
    }
  }

  function renderMerchantProducts() {
    const list = document.getElementById("merchant-products-list");
    if (!list) return;
    list.innerHTML = MOCK_DATA.merchantProducts.map(p => {
      const statusClass = p.stock === 0 ? 'out' : p.stock < 15 ? 'low' : 'active';
      return `
        <div class="merchant-product-item">
          <img src="${p.image}" alt="${p.name}" loading="lazy">
          <div class="merchant-product-info">
            <h4>${p.name}</h4>
            <p>${p.category} • Estoque: ${p.stock}</p>
            <div class="product-price-small">${formatCurrency(p.price)}</div>
          </div>
          <span class="product-stock-badge ${statusClass}">${p.status}</span>
        </div>
      `;
    }).join('');
  }

  function renderMerchantStock() {
    const list = document.getElementById("stock-list");
    if (!list) return;
    list.innerHTML = MOCK_DATA.merchantProducts.map(p => {
      const statusClass = p.stock === 0 ? 'out' : p.stock < 15 ? 'low' : 'active';
      const pct = Math.min(100, (p.stock / 150) * 100);
      return `
        <div class="merchant-product-item">
          <img src="${p.image}" alt="${p.name}" loading="lazy">
          <div class="merchant-product-info">
            <h4>${p.name}</h4>
            <div style="margin-top:4px;">
              <div style="display:flex;align-items:center;gap:8px;">
                <div style="flex:1;height:6px;background:#222;border-radius:3px;overflow:hidden;">
                  <div style="height:100%;width:${pct}%;background:${p.stock === 0 ? '#EF4444' : p.stock < 15 ? '#FFB800' : '#00FF66'};border-radius:3px;"></div>
                </div>
                <span style="font-size:11px;font-weight:700;">${p.stock}</span>
              </div>
            </div>
          </div>
          <span class="product-stock-badge ${statusClass}">${p.status}</span>
        </div>
      `;
    }).join('');
  }

  function renderMerchantOrders() {
    const list = document.getElementById("merchant-orders-full-list");
    if (!list) return;
    list.innerHTML = MOCK_DATA.merchantDashboard.recentOrders.map(o => `
      <div class="merchant-order-row" style="padding:16px;">
        <img src="${o.image}" alt="${o.product}" loading="lazy" style="width:48px;height:48px;">
        <div class="merchant-order-info">
          <h4>${o.product}</h4>
          <p>${o.id} • ${o.client} • ${formatCurrency(o.price)}</p>
        </div>
        <span class="status-badge ${o.statusClass}">${o.status}</span>
      </div>
    `).join('');
  }

  function renderMerchantFinance() {
    const f = MOCK_DATA.merchantFinance;
    renderBarChart("merchant-revenue-chart", f.monthlyRevenue, f.months);

    const list = document.getElementById("merchant-transactions-list");
    if (!list) return;
    list.innerHTML = f.transactions.map(t => {
      const iconClass = t.amount > 0 ? 'sale' : t.type === 'Reembolso' ? 'refund' : 'withdrawal';
      const icon = t.amount > 0 ? 'add_circle' : t.type === 'Reembolso' ? 'remove_circle' : 'arrow_downward';
      return `
        <div class="transaction-item">
          <div class="transaction-icon ${iconClass}"><span class="material-icons">${icon}</span></div>
          <div class="transaction-info"><h4>${t.type}</h4><p>${t.desc} • ${t.date}</p></div>
          <div class="transaction-amount ${t.amount > 0 ? 'positive' : 'negative'}">${t.amount > 0 ? '+' : ''}${formatCurrency(Math.abs(t.amount))}</div>
        </div>
      `;
    }).join('');
  }

  function renderMerchantReports() {
    const insights = document.getElementById("merchant-report-insights");
    if (!insights) return;
    insights.innerHTML = MOCK_DATA.merchantDashboard.insights.map(i => `
      <div class="insight-row">
        <span class="insight-label">${i.category}</span>
        <div class="insight-bar"><div class="insight-bar-fill" style="width:${i.percentage}%;"></div></div>
        <span class="insight-pct">${i.percentage}%</span>
      </div>
    `).join('');
  }

  function renderMerchantPromos() {
    const list = document.getElementById("merchant-promos-list");
    if (!list) return;
    list.innerHTML = MOCK_DATA.merchantPromos.map(p => `
      <div class="promo-item">
        <div class="promo-item-header">
          <h4>${p.name}</h4>
          <span class="promo-discount-tag">${p.discount}</span>
        </div>
        <div class="promo-item-meta">
          <span>${p.start} - ${p.end}</span>
          <span class="status-badge ${p.status === 'Ativa' ? 'delivered' : p.status === 'Agendada' ? 'transit' : 'cancelled'}">${p.status}</span>
        </div>
        <div class="promo-item-stats">
          <span><strong>${p.products}</strong> produtos</span>
          <span><strong>${p.views.toLocaleString()}</strong> visualizações</span>
        </div>
      </div>
    `).join('');
  }

  function renderMerchantCustomerChats() {
    const list = document.getElementById("merchant-customer-chats");
    if (!list) return;
    list.innerHTML = MOCK_DATA.merchantCustomerChats.map(c => `
      <div class="chat-contact-item" onclick="navigateTo('merchant-chat-meljad')">
        <div class="chat-avatar" style="background:${c.online ? 'rgba(0,255,102,0.15)' : 'rgba(148,163,184,0.15)'}; color:${c.online ? '#00FF66' : '#94A3B8'};">${c.avatar}</div>
        <div class="chat-contact-info">
          <h4>${c.customer}</h4>
          <p>${c.lastMsg}</p>
        </div>
        <div class="chat-contact-meta">
          <span class="chat-contact-time">${c.time}</span>
          ${c.unread > 0 ? `<span class="chat-unread-badge">${c.unread}</span>` : ''}
        </div>
      </div>
    `).join('');
  }

  // ═══ DRIVER RENDERS ═══
  function renderDriverDashboard() {
    const d = MOCK_DATA.driverDashboard;
    const kpi = document.getElementById("driver-kpi-container");
    if (!kpi) return;

    kpi.innerHTML = `
      <div class="kpi-card"><div class="kpi-card-left"><div class="kpi-icon-box" style="background:rgba(0,255,102,0.1);color:#00FF66;"><span class="material-icons">payments</span></div><div class="kpi-info"><span class="kpi-label">Ganhos Hoje</span><span class="kpi-value">${formatCurrency(d.todayEarnings)}</span></div></div><span class="kpi-period">${d.completed}/${d.todayDeliveries}</span></div>
      <div class="kpi-card"><div class="kpi-card-left"><div class="kpi-icon-box" style="background:rgba(255,184,0,0.1);color:#FFB800;"><span class="material-icons">star</span></div><div class="kpi-info"><span class="kpi-label">Avaliação</span><span class="kpi-value">${d.rating}</span></div></div><span class="kpi-period">${d.totalDeliveries} entregas</span></div>
    `;

    // Current delivery
    const currentDel = document.getElementById("driver-current-delivery");
    if (currentDel) {
      const active = MOCK_DATA.driverDeliveries.find(d => d.status === "Em Andamento");
      if (active) {
        currentDel.innerHTML = `
          <h4 class="section-title" style="padding:0 16px;margin-bottom:8px;">Entrega Atual</h4>
          <div class="current-delivery-card">
            <div class="current-delivery-header"><h4>${active.customer}</h4><span class="status-badge transit">Em Andamento</span></div>
            <div class="current-delivery-address"><span class="material-icons" style="font-size:14px;color:#00FF66;">place</span> ${active.address}</div>
            <div class="current-delivery-progress"><div class="current-delivery-progress-fill"></div></div>
            <div class="current-delivery-eta">ETA: ${active.estimatedTime} • ${formatCurrency(active.payment)}</div>
          </div>
        `;
      }
    }
  }

  function renderDriverDeliveries() {
    const list = document.getElementById("driver-deliveries-list");
    if (!list) return;
    list.innerHTML = MOCK_DATA.driverDeliveries.map(d => `
      <div class="delivery-card ${d.priority === 'urgent' ? 'urgent' : ''}" onclick="navigateTo('driver-accept')">
        <div class="delivery-card-header">
          <h4>${d.customer}</h4>
          <span class="delivery-card-payment">${formatCurrency(d.payment)}</span>
        </div>
        <div class="delivery-card-address"><span class="material-icons" style="font-size:14px;">place</span> ${d.address}</div>
        <div class="delivery-card-stats">
          <span><span class="material-icons">straighten</span> ${d.distance}</span>
          <span><span class="material-icons">schedule</span> ${d.estimatedTime}</span>
          <span><span class="material-icons">shopping_bag</span> ${d.items} ${d.items === 1 ? 'item' : 'itens'}</span>
          <span class="status-badge ${d.status === 'Em Andamento' ? 'transit' : 'delivered'}" style="margin-left:auto;">${d.status}</span>
        </div>
      </div>
    `).join('');
  }

  function renderDriverSchedule() {
    const grid = document.getElementById("driver-schedule-grid");
    if (!grid) return;
    grid.innerHTML = MOCK_DATA.driverSchedule.map(day => `
      <div class="schedule-day-card">
        <div class="schedule-day-header">
          <span class="schedule-day-name">${day.day}</span>
          <span class="schedule-day-date">${day.date} Jul</span>
        </div>
        <div class="schedule-slots">
          ${day.slots.map(s => `<button class="schedule-slot ${s.active ? 'active' : ''}">${s.time}</button>`).join('')}
        </div>
      </div>
    `).join('');
  }

  function renderDriverHistory() {
    const list = document.getElementById("driver-history-list");
    if (!list) return;
    list.innerHTML = MOCK_DATA.driverHistory.map(h => `
      <div class="driver-history-item">
        <div class="kpi-icon-box" style="background:rgba(0,255,102,0.1);color:#00FF66;width:40px;height:40px;flex-shrink:0;border-radius:10px;">
          <span class="material-icons" style="font-size:20px;">check_circle</span>
        </div>
        <div class="driver-history-info">
          <h4>${h.customer}</h4>
          <p>${h.id} • ${h.date}, ${h.time}</p>
        </div>
        <div style="text-align:right;">
          <div class="driver-history-earning">${formatCurrency(h.earnings)}</div>
          <div class="driver-history-rating">${'⭐'.repeat(h.rating)}</div>
        </div>
      </div>
    `).join('');
  }

  function renderDriverEarnings() {
    const e = MOCK_DATA.driverEarnings;
    renderBarChart("driver-earnings-chart", e.weeklyChart, e.weekDays);

    const list = document.getElementById("driver-bonuses-list");
    if (!list) return;
    list.innerHTML = e.bonuses.map(b => `
      <div class="bonus-item">
        <div class="bonus-icon"><span class="material-icons" style="font-size:18px;">emoji_events</span></div>
        <div class="bonus-info"><h4>${b.name}</h4><p>${b.desc}</p></div>
        <div class="bonus-value">+${formatCurrency(b.value)}</div>
      </div>
    `).join('');
  }

  // ═══ SUPPORT RENDERS ═══
  function renderSupportDashboard() {
    const d = MOCK_DATA.supportDashboard;
    const kpi = document.getElementById("support-kpi-container");
    if (!kpi) return;

    kpi.innerHTML = `
      <div class="kpi-card"><div class="kpi-card-left"><div class="kpi-icon-box" style="background:rgba(239,68,68,0.1);color:#EF4444;"><span class="material-icons">confirmation_number</span></div><div class="kpi-info"><span class="kpi-label">Chamados Abertos</span><span class="kpi-value">${d.openTickets}</span></div></div><span class="kpi-period">Hoje</span></div>
      <div class="kpi-card"><div class="kpi-card-left"><div class="kpi-icon-box" style="background:rgba(0,255,102,0.1);color:#00FF66;"><span class="material-icons">check_circle</span></div><div class="kpi-info"><span class="kpi-label">Resolvidos Hoje</span><span class="kpi-value">${d.resolvedToday}</span></div></div><span class="kpi-badge-green">✓</span></div>
      <div class="kpi-card"><div class="kpi-card-left"><div class="kpi-icon-box" style="background:rgba(0,191,255,0.1);color:#00BFFF;"><span class="material-icons">speed</span></div><div class="kpi-info"><span class="kpi-label">Tempo Médio</span><span class="kpi-value">${d.avgResponseTime}</span></div></div><span class="kpi-period">resposta</span></div>
      <div class="kpi-card"><div class="kpi-card-left"><div class="kpi-icon-box" style="background:rgba(255,184,0,0.1);color:#FFB800;"><span class="material-icons">sentiment_satisfied</span></div><div class="kpi-info"><span class="kpi-label">Satisfação</span><span class="kpi-value">${d.satisfactionRate}%</span></div></div><span class="kpi-badge-green">↑</span></div>
    `;

    // Ticket type bars
    const bars = document.getElementById("support-ticket-type-bars");
    if (bars) {
      bars.innerHTML = d.ticketsByType.map(t => `
        <div class="ticket-type-row">
          <span class="ticket-type-label">${t.type}</span>
          <div class="ticket-type-bar"><div class="ticket-type-bar-fill" style="width:${(t.count / 47) * 100}%;background:${t.color};"></div></div>
          <span class="ticket-type-count">${t.count}</span>
        </div>
      `).join('');
    }

    // Urgent tickets
    const urgent = document.getElementById("support-urgent-tickets");
    if (urgent) {
      const urgentTickets = MOCK_DATA.supportTickets.filter(t => t.priority === "Alta");
      urgent.innerHTML = urgentTickets.map(t => `
        <div class="merchant-order-row">
          <div class="chat-avatar" style="background:rgba(239,68,68,0.15);color:#EF4444;font-size:11px;">${t.avatar}</div>
          <div class="merchant-order-info"><h4>${t.subject}</h4><p>${t.customer} • ${t.time}</p></div>
          <span class="priority-badge alta">${t.priority}</span>
        </div>
      `).join('');
    }
  }

  function renderSupportTickets() {
    const list = document.getElementById("support-tickets-list");
    if (!list) return;
    list.innerHTML = MOCK_DATA.supportTickets.map(t => `
      <div class="ticket-item">
        <div class="ticket-item-header">
          <h4>${t.subject}</h4>
          <span class="priority-badge ${t.priority.toLowerCase()}">${t.priority}</span>
        </div>
        <div class="ticket-item-meta">
          <span>${t.customer}</span>
          <span class="ticket-type-badge">${t.type}</span>
          <span>${t.time}</span>
          <span class="status-badge ${t.status === 'Aberto' ? 'pending' : 'transit'}" style="margin-left:auto;">${t.status}</span>
        </div>
      </div>
    `).join('');
  }

  function renderSupportServiceTickets() {
    const renderFilteredTickets = (containerId, type) => {
      const container = document.getElementById(containerId);
      if (!container) return;
      const tickets = MOCK_DATA.supportTickets.filter(t => t.type === type);
      container.innerHTML = tickets.map(t => `
        <div class="ticket-item">
          <div class="ticket-item-header"><h4>${t.subject}</h4><span class="priority-badge ${t.priority.toLowerCase()}">${t.priority}</span></div>
          <div class="ticket-item-meta"><span>${t.customer}</span><span>${t.time}</span><span class="status-badge ${t.status === 'Aberto' ? 'pending' : 'transit'}" style="margin-left:auto;">${t.status}</span></div>
        </div>
      `).join('');
    };
    renderFilteredTickets("support-customer-tickets", "Cliente");
    renderFilteredTickets("support-merchant-tickets", "Comerciante");
    renderFilteredTickets("support-driver-tickets", "Entregador");
  }

  function renderSupportHistory() {
    const list = document.getElementById("support-history-list");
    if (!list) return;
    list.innerHTML = MOCK_DATA.supportHistory.map(h => `
      <div class="support-history-item">
        <h4>${h.subject}</h4>
        <p>${h.customer} (${h.type})</p>
        <div class="support-history-meta">
          <span>Resolvido por ${h.resolvedBy} em ${h.duration}</span>
          <span>${'⭐'.repeat(h.satisfaction)} • ${h.date}</span>
        </div>
      </div>
    `).join('');
  }

  function renderSupportTeamChat() {
    const list = document.getElementById("support-team-chat-list");
    if (!list) return;
    list.innerHTML = MOCK_DATA.meljadTeam.map(m => `
      <div class="chat-contact-item">
        <div class="chat-avatar" style="background:${m.color}22;color:${m.color};">${m.avatar}</div>
        <div class="chat-contact-info">
          <h4>${m.name}</h4>
          <p>${m.role} da MELJAD</p>
        </div>
        <span class="status-dot ${m.online ? 'online' : 'offline'}"></span>
      </div>
    `).join('');
  }

  // ═══ ADMIN RENDERS ═══
  function renderAdminDashboard() {
    const d = MOCK_DATA.adminDashboard;
    const stats = document.getElementById("admin-platform-stats");
    if (!stats) return;
    stats.innerHTML = d.platformStats.map(s => `
      <div class="admin-stat-card">
        <span class="material-icons">${s.icon}</span>
        <div class="admin-stat-value">${s.value}</div>
        <div class="admin-stat-label">${s.label}</div>
        <div class="admin-stat-trend">${s.trend}</div>
      </div>
    `).join('');

    renderBarChart("admin-users-chart", d.userGrowth, d.growthMonths);
  }

  function renderAdminUsers() {
    const list = document.getElementById("admin-users-list");
    if (!list) return;
    list.innerHTML = MOCK_DATA.adminUsers.map(u => `
      <div class="admin-table-item">
        <div class="admin-table-item-header">
          <h4>${u.name}</h4>
          <span class="status-badge ${u.status === 'Ativo' ? 'delivered' : 'cancelled'}">${u.status}</span>
        </div>
        <p>${u.email}</p>
        <div class="admin-table-item-meta">
          <span>${u.type}</span><span>${u.orders} pedidos</span><span>Desde ${u.joined}</span>
        </div>
      </div>
    `).join('');
  }

  function renderAdminMerchants() {
    const list = document.getElementById("admin-merchants-list");
    if (!list) return;
    list.innerHTML = MOCK_DATA.adminMerchants.map(m => `
      <div class="admin-table-item">
        <div class="admin-table-item-header">
          <h4>${m.name}</h4>
          <span class="status-badge ${m.status === 'Verificado' ? 'delivered' : 'pending'}">${m.status}</span>
        </div>
        <p>Proprietário: ${m.owner}</p>
        <div class="admin-table-item-meta">
          <span>${m.products} produtos</span><span>Vendas: ${m.sales}</span>${m.rating > 0 ? `<span>⭐ ${m.rating}</span>` : ''}
        </div>
      </div>
    `).join('');
  }

  function renderAdminDrivers() {
    const list = document.getElementById("admin-drivers-list");
    if (!list) return;
    list.innerHTML = MOCK_DATA.adminDrivers.map(d => `
      <div class="admin-table-item">
        <div class="admin-table-item-header">
          <h4>${d.name}</h4>
          <span class="status-badge ${d.status === 'Online' ? 'delivered' : d.status === 'Pendente' ? 'pending' : 'cancelled'}">${d.status}</span>
        </div>
        <p>Veículo: ${d.vehicle}</p>
        <div class="admin-table-item-meta">
          <span>${d.deliveries} entregas</span>${d.rating > 0 ? `<span>⭐ ${d.rating}</span>` : ''}<span>${d.earnings}</span>
        </div>
      </div>
    `).join('');
  }

  function renderAdminApprovals() {
    const list = document.getElementById("admin-approvals-list");
    if (!list) return;
    list.innerHTML = MOCK_DATA.adminApprovals.map(a => `
      <div class="approval-card">
        <div class="approval-header">
          <span class="approval-type-badge ${a.type === 'Comerciante' ? 'merchant' : 'driver'}">${a.type}</span>
          <span style="font-size:10px;color:var(--text-muted);">${a.date}</span>
        </div>
        <h4>${a.name}</h4>
        <p>${a.type === 'Comerciante' ? 'Proprietário: ' + a.owner : 'Veículo: ' + a.vehicle}</p>
        <p>Docs: ${a.docs}</p>
        <div class="approval-actions">
          <button class="btn-deny">Recusar</button>
          <button class="btn-approve">Aprovar</button>
        </div>
      </div>
    `).join('');
  }

  function renderAdminProducts() {
    const list = document.getElementById("admin-products-list");
    if (!list) return;
    list.innerHTML = MOCK_DATA.merchantProducts.map(p => {
      const statusClass = p.stock === 0 ? 'out' : p.stock < 15 ? 'low' : 'active';
      return `
        <div class="merchant-product-item">
          <img src="${p.image}" alt="${p.name}" loading="lazy">
          <div class="merchant-product-info"><h4>${p.name}</h4><p>${p.category} • Estoque: ${p.stock}</p><div class="product-price-small">${formatCurrency(p.price)}</div></div>
          <span class="product-stock-badge ${statusClass}">${p.status}</span>
        </div>
      `;
    }).join('');
  }

  function renderAdminFinance() {
    const f = MOCK_DATA.adminFinance;
    renderBarChart("admin-finance-chart", f.monthlyData, f.months);
  }

  function renderAdminChat() {
    // Team grid
    const teamGrid = document.getElementById("meljad-team-grid");
    if (teamGrid) {
      teamGrid.innerHTML = MOCK_DATA.meljadTeam.map(m => `
        <div class="team-member-card">
          <span class="team-online-dot ${m.online ? 'online' : 'offline'}"></span>
          <div class="team-member-avatar" style="background:${m.color}22;color:${m.color};">${m.avatar}</div>
          <div class="team-member-name">${m.name}</div>
          <div class="team-member-role">${m.role}</div>
        </div>
      `).join('');
    }

    // Chat channels
    const channels = document.getElementById("admin-chat-channels");
    if (channels) {
      channels.innerHTML = MOCK_DATA.adminChatChannels.map(c => `
        <div class="chat-contact-item">
          <div class="chat-avatar meljad-avatar">${c.name.charAt(0)}</div>
          <div class="chat-contact-info">
            <h4>${c.name}</h4>
            <p>${c.lastMsg}</p>
          </div>
          <div class="chat-contact-meta">
            <span class="chat-contact-time">${c.time}</span>
            ${c.unread > 0 ? `<span class="chat-unread-badge">${c.unread}</span>` : ''}
          </div>
        </div>
      `).join('');
    }
  }

  function renderAdminMessages() {
    const channels = document.getElementById("admin-message-channels");
    if (!channels) return;
    channels.innerHTML = MOCK_DATA.adminChatChannels.map(c => `
      <div class="chat-contact-item" onclick="navigateTo('admin-chat')">
        <div class="chat-avatar" style="background:rgba(0,255,102,0.15);color:#00FF66;">${c.name.charAt(0)}</div>
        <div class="chat-contact-info">
          <h4>${c.name}</h4>
          <p>${c.lastMsg}</p>
        </div>
        <div class="chat-contact-meta">
          <span class="chat-contact-time">${c.time}</span>
          ${c.unread > 0 ? `<span class="chat-unread-badge">${c.unread}</span>` : ''}
        </div>
      </div>
    `).join('');
  }

  // ═══ HEADER NOTIFICATIONS / CART BUTTONS ═══
  if (headerNotifBtn) {
    headerNotifBtn.addEventListener("click", () => {
      const role = state.currentRole;
      if (role === "consumer") navigateTo("consumer-notifications");
    });
  }
  if (headerCartBtn) {
    headerCartBtn.addEventListener("click", () => navigateTo("consumer-cart"));
  }

  // ═══ START ═══
  init();

  // Hide header and nav on login
  document.getElementById("app-header").style.display = "none";
  bottomNav.style.display = "none";
});
