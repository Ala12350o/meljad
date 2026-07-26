// MELJAD Platform — Mock Data for All 5 Profiles
const MOCK_DATA = {
  // ============ SHARED ============
  meljadTeam: [
    { id: "maycon", name: "Maycon", role: "CEO", avatar: "M", color: "#00FF66", online: true },
    { id: "estefany", name: "Estefany", role: "COO", avatar: "E", color: "#FF6B9D", online: true },
    { id: "maria", name: "Maria", role: "CTO", avatar: "MA", color: "#9D6BFF", online: false },
    { id: "alan", name: "Alan", role: "CFO", avatar: "A", color: "#FFB800", online: true },
    { id: "lincon", name: "Lincon", role: "CMO", avatar: "L", color: "#00BFFF", online: false }
  ],

  // ============ CONSUMER ============
  categories: [
    { id: "eletronicos", name: "Eletrônicos", icon: "devices", count: 2340 },
    { id: "moda", name: "Moda", icon: "checkroom", count: 5120 },
    { id: "casa", name: "Casa & Jardim", icon: "home", count: 1890 },
    { id: "brinquedos", name: "Brinquedos", icon: "sports_esports", count: 760 },
    { id: "beleza", name: "Beleza", icon: "face", count: 3200 },
    { id: "esportes", name: "Esportes", icon: "fitness_center", count: 1450 },
    { id: "livros", name: "Livros", icon: "menu_book", count: 8900 },
    { id: "automotivo", name: "Automotivo", icon: "directions_car", count: 980 }
  ],

  dailyOffers: [
    {
      id: "elitesound-pro",
      name: "EliteSound Pro Wireless Fones com Cancelamento de Ruído",
      image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&auto=format&fit=crop&q=60",
      discount: "20% OFF", rating: 4.8, reviews: 1240,
      price: 749.99, originalPrice: 930.00, freeShipping: true
    },
    {
      id: "brewmaster-cafe",
      name: "BrewMaster Cafeteira Automática Espresso e Cappuccino",
      image: "https://images.unsplash.com/photo-1517256064527-09c53b2d0ec6?w=500&auto=format&fit=crop&q=60",
      discount: "15% OFF", rating: 4.6, reviews: 810,
      price: 422.50, originalPrice: 499.00, freeShipping: true
    },
    {
      id: "activetrack-v2",
      name: "ActiveTrack V2 Relógio Fitness Monitor Oxigênio GPS",
      image: "https://images.unsplash.com/photo-1542496658-e33a6d0d50f6?w=500&auto=format&fit=crop&q=60",
      discount: "40% OFF", rating: 4.5, reviews: 2110,
      price: 299.99, originalPrice: 499.00, freeShipping: true
    }
  ],

  searchProducts: [
    {
      id: "nova-x-pro", name: "Nova X Pro 5G - 256GB - Titanium",
      image: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=500&auto=format&fit=crop&q=60",
      price: 4495.00, rating: 4.8, reviews: 1240, badge: "NOVO",
      shippingType: "FRETE GRÁTIS", shippingClass: "free"
    },
    {
      id: "zenith-alpha", name: "Zenith Alpha Dobrável - Azul 512GB",
      image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500&auto=format&fit=crop&q=60",
      price: 6245.00, rating: 4.5, reviews: 856, badge: null,
      shippingType: "Entrega Rápida", shippingClass: "fast", favorite: true
    },
    {
      id: "ecostream-s23", name: "EcoStream S23 - Biodegradável & Solar",
      image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=500&auto=format&fit=crop&q=60",
      price: 2749.95, rating: 4.8, reviews: 2102, badge: "NOVO",
      shippingType: "FRETE GRÁTIS", shippingClass: "free"
    },
    {
      id: "gamer-vortex", name: "Gamer Vortex - 16GB RAM - Resfriamento Líquido",
      image: "https://images.unsplash.com/photo-1565630916779-e303be97b6f5?w=500&auto=format&fit=crop&q=60",
      price: 3995.00, rating: 4.7, reviews: 430, badge: null,
      shippingType: "EM ESTOQUE", shippingClass: "instock"
    },
    {
      id: "aura-12-lite", name: "Aura 12 Lite - Branco - Ultra Fino",
      image: "https://images.unsplash.com/photo-1573148195900-7845dcb9b127?w=500&auto=format&fit=crop&q=60",
      price: 1995.00, rating: 4.4, reviews: 150, badge: "NOVO",
      shippingType: "FRETE GRÁTIS", shippingClass: "free"
    },
    {
      id: "peak-pro-max", name: "Peak Pro Max - 1TB Grafite Edição Limitada",
      image: "https://images.unsplash.com/photo-1580910051074-3eb694886505?w=500&auto=format&fit=crop&q=60",
      price: 7495.00, rating: 5.0, reviews: 92, badge: null,
      shippingType: "FRETE GRÁTIS", shippingClass: "free"
    }
  ],

  productDetails: {
    id: "flagship-x1",
    name: "Smartphone Flagship X1 - 512GB Obsidian Black",
    badge: "MAIS VENDIDO", rating: 4.8, reviewsCount: 3249,
    price: 4499.99, originalPrice: 5490.00,
    discount: "Economize R$ 990,01 (18% de desconto)",
    description: "Experimente o futuro da tecnologia móvel com nosso processador mais rápido, sistema avançado de câmera tripla e bateria para o dia todo.",
    images: [
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800&auto=format&fit=crop&q=60",
      "https://images.unsplash.com/photo-1580910051074-3eb694886505?w=500&auto=format&fit=crop&q=60",
      "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=500&auto=format&fit=crop&q=60",
      "https://images.unsplash.com/photo-1565630916779-e303be97b6f5?w=500&auto=format&fit=crop&q=60"
    ],
    delivery: { estimate: "Entrega estimada para amanhã", cutoff: "Hoje dentro de 3h 45m", location: "Entregar em São Paulo, 01001-000" },
    seller: { name: "TechStore", badge: "Vendedor Platinum", url: "#" },
    highlights: ["Chip Super-Rápido A16 Bionic", "Câmera Pro-grade 108MP", "Bateria até 22 horas"],
    reviews: [
      { author: "João S.", rating: 5, title: "Absolutamente incrível!", content: "A qualidade da tela é diferente de tudo que já vi. A bateria realmente dura dois dias.", purchaseVerified: true, avatar: "JS" },
      { author: "Ana L.", rating: 4, title: "Ótima câmera, um pouco caro", content: "O sistema de câmera é de nível profissional. O único ponto negativo é o preço.", purchaseVerified: true, avatar: "AL" },
      { author: "Miguel C.", rating: 5, title: "Entrega mais rápida", content: "Pedi às 22h e chegou na manhã seguinte às 8h. Serviço excepcional.", purchaseVerified: true, avatar: "MC" }
    ],
    related: [
      { id: "capa-couro", name: "Capa de Couro Premium", price: 249.50, image: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=500&auto=format&fit=crop&q=60" },
      { id: "elitesound-pro", name: "Fones Sem Fio EliteSound", price: 749.99, image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&auto=format&fit=crop&q=60" }
    ],
    comparePrices: [
      { store: "TechStore", price: 4499.99, shipping: "Grátis", delivery: "1 dia", badge: "Melhor Preço" },
      { store: "MegaShop", price: 4650.00, shipping: "R$ 29,90", delivery: "2-3 dias", badge: null },
      { store: "EletroMax", price: 4789.00, shipping: "Grátis", delivery: "3-5 dias", badge: null },
      { store: "DigiMart", price: 4899.99, shipping: "R$ 19,90", delivery: "1-2 dias", badge: null }
    ]
  },

  initialCart: [
    { id: "teclado-mecanico", name: "Teclado Mecânico Pro", subtitle: "Cinza / Cherry MX Red", badge: "FRETE GRÁTIS", badgeClass: "free", image: "https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?w=500&auto=format&fit=crop&q=60", price: 649.95, quantity: 1 },
    { id: "sonicwave-gen4", name: "SonicWave Gen 4", subtitle: "Azul Marinho", badge: "MAIS VENDIDO", badgeClass: "hot", image: "https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=500&auto=format&fit=crop&q=60", price: 1245.00, quantity: 1 },
    { id: "luminaria-mesa", name: "Luminária de Mesa LED", subtitle: "Ouro Escovado / LED", badge: null, badgeClass: null, image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=500&auto=format&fit=crop&q=60", price: 425.00, quantity: 2 }
  ],

  consumerOrders: [
    { id: "#MJ-94012", product: "Smartphone Flagship X1", image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=200&auto=format&fit=crop&q=60", status: "Em Trânsito", statusClass: "transit", date: "22 Jul 2026", price: 4499.99, tracking: "BR123456789" },
    { id: "#MJ-94008", product: "Teclado Mecânico Pro", image: "https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?w=200&auto=format&fit=crop&q=60", status: "Entregue", statusClass: "delivered", date: "18 Jul 2026", price: 649.95, tracking: "BR987654321" },
    { id: "#MJ-93995", product: "Fones EliteSound Pro", image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=200&auto=format&fit=crop&q=60", status: "Entregue", statusClass: "delivered", date: "10 Jul 2026", price: 749.99, tracking: "BR456789123" },
    { id: "#MJ-93980", product: "ActiveTrack V2 Relógio", image: "https://images.unsplash.com/photo-1542496658-e33a6d0d50f6?w=200&auto=format&fit=crop&q=60", status: "Cancelado", statusClass: "cancelled", date: "05 Jul 2026", price: 299.99, tracking: null }
  ],

  consumerFavorites: [
    { id: "zenith-alpha", name: "Zenith Alpha Dobrável 512GB", price: 6245.00, rating: 4.5, image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500&auto=format&fit=crop&q=60" },
    { id: "elitesound-pro", name: "EliteSound Pro Wireless", price: 749.99, rating: 4.8, image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&auto=format&fit=crop&q=60" },
    { id: "peak-pro-max", name: "Peak Pro Max 1TB Grafite", price: 7495.00, rating: 5.0, image: "https://images.unsplash.com/photo-1580910051074-3eb694886505?w=500&auto=format&fit=crop&q=60" }
  ],

  notifications: [
    { id: 1, type: "order", icon: "local_shipping", title: "Pedido a caminho!", desc: "Seu pedido #MJ-94012 saiu para entrega", time: "2 min", read: false },
    { id: 2, type: "promo", icon: "local_offer", title: "Promoção Relâmpago!", desc: "Até 50% OFF em eletrônicos por 24h", time: "1h", read: false },
    { id: 3, type: "review", icon: "rate_review", title: "Avalie sua compra", desc: "Como foi sua experiência com o Teclado Mecânico Pro?", time: "3h", read: true },
    { id: 4, type: "system", icon: "verified", title: "Conta verificada", desc: "Seu e-mail foi verificado com sucesso!", time: "1 dia", read: true },
    { id: 5, type: "promo", icon: "card_giftcard", title: "Cupom exclusivo!", desc: "MELJAD15 — 15% OFF na próxima compra", time: "2 dias", read: true }
  ],

  sponsoredProducts: [
    { id: "spon-drone", name: "Drone Pro 4K Quadcopter", image: "https://images.unsplash.com/photo-1507582020474-9a35b7d455d9?w=500&auto=format&fit=crop&q=60", price: 3150.00, rating: 4.9, reviews: 320, badge: "PATROCINADO", shippingType: "Entrega Rápida", shippingClass: "fast" },
    { id: "spon-watch", name: "Relógio Chronograph Luxo", image: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=500&auto=format&fit=crop&q=60", price: 890.00, rating: 4.6, reviews: 115, badge: "PATROCINADO", shippingType: "FRETE GRÁTIS", shippingClass: "free" },
    { id: "spon-vr", name: "Óculos VR Imersivo 360", image: "https://images.unsplash.com/photo-1622979135225-d2ba269cf1ac?w=500&auto=format&fit=crop&q=60", price: 1499.99, rating: 4.7, reviews: 450, badge: "PATROCINADO", shippingType: "FRETE GRÁTIS", shippingClass: "free" }
  ],

  chatMessages: [
    { id: 1, from: "store", name: "TechStore", avatar: "TS", text: "Olá! Como posso ajudá-lo?", time: "10:30" },
    { id: 2, from: "user", text: "Queria saber sobre o prazo de entrega do Flagship X1", time: "10:31" },
    { id: 3, from: "store", name: "TechStore", avatar: "TS", text: "O prazo é de 1 dia útil para São Paulo. Posso confirmar seu endereço?", time: "10:32" },
    { id: 4, from: "user", text: "Sim, é em São Paulo, CEP 01001-000", time: "10:33" },
    { id: 5, from: "store", name: "TechStore", avatar: "TS", text: "Perfeito! A entrega será amanhã até as 18h. Algo mais?", time: "10:34" }
  ],

  // ============ MERCHANT ============
  merchantDashboard: {
    totalSales: 14290.40, salesGrowth: "+12.5%",
    pendingOrders: 24, activeProducts: 1052,
    totalCustomers: 3842, customerGrowth: "+8.3%",
    conversionRate: 3.2,
    recentOrders: [
      { id: "#94012", product: "Smartphone X1", client: "Sarah M.", status: "Pendente", statusClass: "pending", price: 4499.99, image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=100&auto=format&fit=crop&q=60" },
      { id: "#94011", product: "Cadeira Gamer", client: "Roberto L.", status: "Enviado", statusClass: "shipped", price: 1890.00, image: "https://images.unsplash.com/photo-1505797149-43b0069ec26b?w=100&auto=format&fit=crop&q=60" },
      { id: "#94010", product: "Bolsa Premium", client: "Emily F.", status: "Entregue", statusClass: "delivered", price: 459.90, image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=100&auto=format&fit=crop&q=60" },
      { id: "#94009", product: "Fone Bluetooth", client: "Pedro A.", status: "Pendente", statusClass: "pending", price: 349.99, image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=100&auto=format&fit=crop&q=60" }
    ],
    insights: [
      { category: "Eletrônicos", percentage: 75 },
      { category: "Vestuário", percentage: 45 },
      { category: "Decoração", percentage: 30 }
    ]
  },

  merchantProducts: [
    { id: "mp1", name: "Smartphone Flagship X1", category: "Eletrônicos", price: 4499.99, stock: 48, status: "Ativo", image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=200&auto=format&fit=crop&q=60" },
    { id: "mp2", name: "Fone EliteSound Pro", category: "Eletrônicos", price: 749.99, stock: 124, status: "Ativo", image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=200&auto=format&fit=crop&q=60" },
    { id: "mp3", name: "Cadeira Gamer Vortex", category: "Móveis", price: 1890.00, stock: 12, status: "Baixo Estoque", image: "https://images.unsplash.com/photo-1505797149-43b0069ec26b?w=200&auto=format&fit=crop&q=60" },
    { id: "mp4", name: "Teclado Mecânico Pro", category: "Eletrônicos", price: 649.95, stock: 0, status: "Sem Estoque", image: "https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?w=200&auto=format&fit=crop&q=60" },
    { id: "mp5", name: "Relógio ActiveTrack V2", category: "Acessórios", price: 299.99, stock: 67, status: "Ativo", image: "https://images.unsplash.com/photo-1542496658-e33a6d0d50f6?w=200&auto=format&fit=crop&q=60" }
  ],

  merchantFinance: {
    balance: 28450.80, pending: 3200.00, withdrawn: 45000.00,
    monthlyRevenue: [12400, 15600, 14290, 18900, 16700, 21300],
    months: ["Fev", "Mar", "Abr", "Mai", "Jun", "Jul"],
    transactions: [
      { id: "TXN-001", type: "Venda", desc: "Smartphone Flagship X1", amount: 4499.99, date: "22 Jul", status: "Concluída" },
      { id: "TXN-002", type: "Saque", desc: "Transferência Bancária", amount: -5000.00, date: "20 Jul", status: "Concluída" },
      { id: "TXN-003", type: "Venda", desc: "Fone EliteSound Pro", amount: 749.99, date: "19 Jul", status: "Pendente" },
      { id: "TXN-004", type: "Reembolso", desc: "Devolução #94005", amount: -299.99, date: "18 Jul", status: "Concluída" }
    ]
  },

  merchantPromos: [
    { id: "promo1", name: "Mega Promoção de Verão", discount: "30% OFF", start: "01 Jul", end: "31 Jul", status: "Ativa", products: 15, views: 4200 },
    { id: "promo2", name: "Black Friday Antecipada", discount: "50% OFF", start: "01 Ago", end: "15 Ago", status: "Agendada", products: 30, views: 0 },
    { id: "promo3", name: "Frete Grátis Eletrônicos", discount: "Frete Grátis", start: "15 Jun", end: "30 Jun", status: "Encerrada", products: 20, views: 8900 }
  ],

  merchantCustomerChats: [
    { id: "chat1", customer: "Sarah M.", avatar: "SM", lastMsg: "Quando meu pedido será enviado?", time: "10:45", unread: 2, online: true },
    { id: "chat2", customer: "Roberto L.", avatar: "RL", lastMsg: "Obrigado pela ajuda!", time: "09:30", unread: 0, online: false },
    { id: "chat3", customer: "Emily F.", avatar: "EF", lastMsg: "O produto chegou com defeito", time: "Ontem", unread: 1, online: true }
  ],

  // ============ DRIVER ============
  driverDashboard: {
    todayDeliveries: 8, completed: 5, pending: 3,
    todayEarnings: 186.50, weekEarnings: 945.20,
    monthEarnings: 3820.40, rating: 4.9,
    totalDeliveries: 342
  },

  driverDeliveries: [
    { id: "DEL-001", customer: "Maria Santos", address: "Rua Augusta, 1200 - SP", distance: "3.2 km", estimatedTime: "15 min", payment: 22.50, items: 2, status: "Disponível", priority: "normal" },
    { id: "DEL-002", customer: "João Pereira", address: "Av. Paulista, 900 - SP", distance: "5.8 km", estimatedTime: "25 min", payment: 35.00, items: 1, status: "Disponível", priority: "urgent" },
    { id: "DEL-003", customer: "Ana Clara", address: "Rua Oscar Freire, 450 - SP", distance: "2.1 km", estimatedTime: "10 min", payment: 18.00, items: 3, status: "Disponível", priority: "normal" },
    { id: "DEL-004", customer: "Carlos Silva", address: "Rua da Consolação, 2000 - SP", distance: "4.5 km", estimatedTime: "20 min", payment: 28.00, items: 1, status: "Em Andamento", priority: "normal" }
  ],

  driverSchedule: [
    { day: "Seg", date: "21", slots: [{ time: "08:00-12:00", active: true }, { time: "14:00-18:00", active: true }, { time: "19:00-23:00", active: false }] },
    { day: "Ter", date: "22", slots: [{ time: "08:00-12:00", active: true }, { time: "14:00-18:00", active: false }, { time: "19:00-23:00", active: true }] },
    { day: "Qua", date: "23", slots: [{ time: "08:00-12:00", active: true }, { time: "14:00-18:00", active: true }, { time: "19:00-23:00", active: true }] },
    { day: "Qui", date: "24", slots: [{ time: "08:00-12:00", active: false }, { time: "14:00-18:00", active: true }, { time: "19:00-23:00", active: false }] },
    { day: "Sex", date: "25", slots: [{ time: "08:00-12:00", active: true }, { time: "14:00-18:00", active: true }, { time: "19:00-23:00", active: true }] }
  ],

  driverHistory: [
    { id: "DEL-098", customer: "Pedro Alves", date: "22 Jul", time: "14:30", earnings: 28.00, rating: 5, status: "Concluída" },
    { id: "DEL-097", customer: "Lucia Mendes", date: "22 Jul", time: "11:45", earnings: 22.50, rating: 5, status: "Concluída" },
    { id: "DEL-096", customer: "Fernando Costa", date: "21 Jul", time: "16:20", earnings: 35.00, rating: 4, status: "Concluída" },
    { id: "DEL-095", customer: "Mariana Souza", date: "21 Jul", time: "10:00", earnings: 18.00, rating: 5, status: "Concluída" },
    { id: "DEL-094", customer: "Rafael Lima", date: "20 Jul", time: "19:15", earnings: 42.00, rating: 5, status: "Concluída" }
  ],

  driverEarnings: {
    today: 186.50, week: 945.20, month: 3820.40,
    weeklyChart: [120, 165, 142, 186, 155, 178, 0],
    weekDays: ["Seg", "Ter", "Qua", "Qui", "Sex", "Sáb", "Dom"],
    bonuses: [
      { name: "Bônus de Pico", value: 15.00, desc: "Entregas entre 11h-14h" },
      { name: "Bônus Distância", value: 8.00, desc: "Entregas acima de 5km" },
      { name: "Bônus Avaliação", value: 25.00, desc: "Média acima de 4.8 ⭐" }
    ]
  },

  // ============ SUPPORT ============
  supportDashboard: {
    openTickets: 47, resolvedToday: 23,
    avgResponseTime: "4 min", satisfactionRate: 94.5,
    ticketsByType: [
      { type: "Clientes", count: 28, color: "#00FF66" },
      { type: "Comerciantes", count: 12, color: "#FFB800" },
      { type: "Entregadores", count: 7, color: "#00BFFF" }
    ]
  },

  supportTickets: [
    { id: "TK-2401", subject: "Pedido não entregue", customer: "Maria Santos", type: "Cliente", priority: "Alta", status: "Aberto", time: "5 min", avatar: "MS" },
    { id: "TK-2400", subject: "Problema com pagamento", customer: "TechStore", type: "Comerciante", priority: "Média", status: "Aberto", time: "15 min", avatar: "TS" },
    { id: "TK-2399", subject: "App travando na rota", customer: "Carlos E.", type: "Entregador", priority: "Baixa", status: "Em Andamento", time: "30 min", avatar: "CE" },
    { id: "TK-2398", subject: "Produto com defeito", customer: "Ana Paula", type: "Cliente", priority: "Alta", status: "Aberto", time: "45 min", avatar: "AP" },
    { id: "TK-2397", subject: "Cadastro de loja travado", customer: "Loja Fashion", type: "Comerciante", priority: "Média", status: "Em Andamento", time: "1h", avatar: "LF" },
    { id: "TK-2396", subject: "Reembolso pendente", customer: "João Carlos", type: "Cliente", priority: "Alta", status: "Aberto", time: "2h", avatar: "JC" }
  ],

  supportHistory: [
    { id: "TK-2390", subject: "Dúvida sobre frete", customer: "Pedro A.", type: "Cliente", resolvedBy: "Estefany", duration: "8 min", satisfaction: 5, date: "22 Jul" },
    { id: "TK-2385", subject: "Alterar dados bancários", customer: "MegaShop", type: "Comerciante", resolvedBy: "Alan", duration: "12 min", satisfaction: 4, date: "22 Jul" },
    { id: "TK-2380", subject: "Problema no GPS", customer: "Marcos D.", type: "Entregador", resolvedBy: "Maria", duration: "5 min", satisfaction: 5, date: "21 Jul" },
    { id: "TK-2375", subject: "Cancelar pedido", customer: "Lucia M.", type: "Cliente", resolvedBy: "Estefany", duration: "3 min", satisfaction: 5, date: "21 Jul" }
  ],

  // ============ ADMIN ============
  adminDashboard: {
    totalUsers: 125840, totalMerchants: 2450, totalDrivers: 890,
    totalRevenue: 2450000, revenueGrowth: "+18.5%",
    pendingApprovals: 34, activeOrders: 1250,
    userGrowth: [85000, 92000, 101000, 112000, 118000, 125840],
    growthMonths: ["Fev", "Mar", "Abr", "Mai", "Jun", "Jul"],
    platformStats: [
      { label: "Pedidos Hoje", value: "3.2K", icon: "shopping_bag", trend: "+15%" },
      { label: "GMV Mensal", value: "R$ 2.4M", icon: "payments", trend: "+18.5%" },
      { label: "Novos Usuários", value: "1.2K", icon: "person_add", trend: "+22%" },
      { label: "Tx. Conversão", value: "3.8%", icon: "trending_up", trend: "+0.5%" }
    ]
  },

  adminUsers: [
    { id: "USR-001", name: "Maria Santos", email: "maria@email.com", type: "Consumidor", status: "Ativo", orders: 45, joined: "Jan 2025" },
    { id: "USR-002", name: "João Pereira", email: "joao@email.com", type: "Consumidor", status: "Ativo", orders: 23, joined: "Mar 2025" },
    { id: "USR-003", name: "Ana Clara", email: "ana@email.com", type: "Consumidor", status: "Suspenso", orders: 8, joined: "Jun 2025" },
    { id: "USR-004", name: "Pedro Alves", email: "pedro@email.com", type: "Consumidor", status: "Ativo", orders: 67, joined: "Dez 2024" }
  ],

  adminMerchants: [
    { id: "MRC-001", name: "TechStore", owner: "Ricardo Silva", status: "Verificado", products: 1052, sales: "R$ 145K", rating: 4.8 },
    { id: "MRC-002", name: "MegaShop", owner: "Carla Mendes", status: "Verificado", products: 890, sales: "R$ 98K", rating: 4.5 },
    { id: "MRC-003", name: "Loja Fashion", owner: "Juliana Costa", status: "Pendente", products: 0, sales: "R$ 0", rating: 0 },
    { id: "MRC-004", name: "EletroMax", owner: "Fernando Lima", status: "Verificado", products: 2340, sales: "R$ 320K", rating: 4.9 }
  ],

  adminDrivers: [
    { id: "DRV-001", name: "Carlos Eduardo", vehicle: "Moto", status: "Online", deliveries: 342, rating: 4.9, earnings: "R$ 12.4K" },
    { id: "DRV-002", name: "Marcos Santos", vehicle: "Bicicleta", status: "Offline", deliveries: 198, rating: 4.7, earnings: "R$ 6.8K" },
    { id: "DRV-003", name: "Lucas Oliveira", vehicle: "Carro", status: "Online", deliveries: 567, rating: 4.8, earnings: "R$ 22.1K" },
    { id: "DRV-004", name: "Rafael Costa", vehicle: "Moto", status: "Pendente", deliveries: 0, rating: 0, earnings: "R$ 0" }
  ],

  adminApprovals: [
    { id: "APR-001", type: "Comerciante", name: "Loja Fashion", owner: "Juliana Costa", date: "22 Jul", docs: "CNPJ, Alvará", status: "Pendente" },
    { id: "APR-002", type: "Entregador", name: "Rafael Costa", vehicle: "Moto", date: "21 Jul", docs: "CNH, CRLV", status: "Pendente" },
    { id: "APR-003", type: "Comerciante", name: "Organic Life", owner: "Patricia Souza", date: "20 Jul", docs: "CNPJ", status: "Pendente" },
    { id: "APR-004", type: "Entregador", name: "Amanda Lima", vehicle: "Bicicleta", date: "20 Jul", docs: "RG, CPF", status: "Pendente" }
  ],

  adminFinance: {
    totalRevenue: 2450000, commissions: 245000, payouts: 1800000,
    profit: 405000, profitMargin: "16.5%",
    monthlyData: [180000, 210000, 245000, 290000, 320000, 405000],
    months: ["Fev", "Mar", "Abr", "Mai", "Jun", "Jul"]
  },

  adminChatChannels: [
    { id: "ch-team", name: "Equipe MELJAD", type: "team", members: 5, lastMsg: "Maycon: Reunião às 15h", time: "10:30", unread: 3 },
    { id: "ch-merchants", name: "Comerciantes", type: "merchants", members: 2450, lastMsg: "TechStore: Dúvida sobre comissão", time: "09:45", unread: 12 },
    { id: "ch-drivers", name: "Entregadores", type: "drivers", members: 890, lastMsg: "Carlos E.: Problema na rota", time: "08:20", unread: 5 },
    { id: "ch-support", name: "Suporte", type: "support", members: 15, lastMsg: "Estefany: Ticket resolvido", time: "Ontem", unread: 0 }
  ]
};
