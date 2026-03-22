/**
 * POWER BLOOM ORNAMENTS — Main JavaScript
 * Handles: cart, quantity controls, toasts, mobile nav, view toggles, and dynamic product loading
 */

// =========================================
// PRODUCT DATA
// =========================================
const ProductData = {
  "soil-cactus-succulent": {
    name: "Cultured Soil for Cactus and Succulent",
    price: 73.00,
    currency: "₱",
    description: "Do you struggle with growing cacti and succulents in the Philippines lowland climate? Our Cultured Soil for Cactus and Succulent was formulated specifically to address common challenges and help your plants thrive. Unlike conventional garden center soils, our pre-mixed, nutrient-packed soil is fast-draining to prevent overwatering and encourage optimal development.",
    category: "Ready to Use Soil Mixes",
    categoryLink: "soil-ready-mixes.html",
    sku: "CSS-001",
    image: "images-soil/Cultured Soil for Cactus and Succulent.webp",
    delivery: "2–4 business days"
  },
  "soil-organic-loam": {
    name: "Organic Loam Soil 8Kg",
    price: 199.00,
    currency: "₱",
    description: "Ideal Use for: Growing Veggies and Fruits, Ornamental Plants, Home Gardens, Indoor Plants, Home Landscaping.",
    category: "Ready to Use Soil Mixes",
    categoryLink: "soil-ready-mixes.html",
    sku: "OLS-001",
    image: "images-soil/Organic Loam Soil 8Kg.webp",
    delivery: "2–4 business days"
  },
  "soil-gymnocalycium": {
    name: "Cultured Soil for Gymnocalycium Cactus",
    price: 50.00,
    currency: "₱",
    description: "Cultured Soil for Gymnocalycium Cactus is the perfect solution for cactus enthusiasts looking to grow healthy and vibrant Gymnocalycium cacti. Our specially formulated soil provides numerous features, advantages, benefits, and is easy to use.",
    category: "Ready to Use Soil Mixes",
    categoryLink: "soil-ready-mixes.html",
    sku: "CGS-001",
    image: "images-soil/Cultured Soil for Gymnocalycium Cactus.webp",
    delivery: "2–4 business days"
  },
  "soil-soilless-potting": {
    name: "Cultured Soilless Potting Mix for Potted Plants",
    price: 73.00,
    currency: "₱",
    description: "Achieve healthy, lush plants with ease using our Cultured Soilless Potting Mix. Formulated to address common problems faced by plant owners such as pest infestations, overwatering, and nutrient deficiencies in traditional soil, our quality potting mix is a must-have for any gardener.",
    category: "Ready to Use Soil Mixes",
    categoryLink: "soil-ready-mixes.html",
    sku: "SPM-001",
    image: "images-soil/Cultured Soilless Potting Mix for Potted Plants.webp",
    delivery: "2–4 business days"
  },
  "soil-premium-loam": {
    name: "Premium Loam Soil - 8kg (Landscaping, Veggies, Fruits)",
    price: 199.00,
    currency: "₱",
    description: "Introducing Plant Culture Premium Loam Soil, the ultimate choice for landscaping projects, as well as cultivating vibrant vegetable and fruit-bearing plants. Our pack provides you with a premium soil solution that excels in various applications, ensuring stunning landscapes and thriving gardens.",
    category: "Ready to Use Soil Mixes",
    categoryLink: "soil-ready-mixes.html",
    sku: "PLS-001",
    image: "images-soil/Premium Loam Soil Best for Landscaping, Vegetable, and Fruit-Bearing Plants - 8kg.webp",
    delivery: "2–4 business days"
  },
  "soil-cactus-plus": {
    name: "Cultured Soil Plus for Cactus and Succulents (with Akadama, Kanuma)",
    price: 189.00,
    currency: "₱",
    description: "Composed of Premium ingredients such as Akadama, Kanuma, etc. with organic matter and other essential nutrients to deliver the optimal growth.",
    category: "Ready to Use Soil Mixes",
    categoryLink: "soil-ready-mixes.html",
    sku: "CSP-001",
    image: "images-soil/Cultured Soil Plus for Cactus and Succulents.webp",
    delivery: "2–4 business days"
  },
  "soil-vermicast": {
    name: "Vermicast Worm Casting Fertilizer 5Kg",
    price: 205.00,
    currency: "₱",
    description: "Vermicast is the end-product of the breakdown of organic matter by earthworms. These castings contain higher saturation of nutrients than organic materials before vermicomposting. It insulates plant roots from extreme temperatures and reduces the need for chemical fertilizers.",
    category: "Soil Mix Components",
    categoryLink: "soil-components.html",
    sku: "VMC-005",
    image: "images-soil/Vermicast Fertilizer.webp",
    delivery: "2–4 business days"
  },
  "soil-cocopeat": {
    name: "Cocopeat Soil Amendment 1L",
    price: 32.00,
    currency: "₱",
    description: "A versatile soil amendment that improves texture, aeration, and moisture capacity. pH-neutral and packed with beneficial micronutrients like potassium, zinc, and iron.",
    category: "Soil Mix Components",
    categoryLink: "soil-components.html",
    sku: "CPT-001",
    image: "images-soil/Cocopeat.webp",
    delivery: "2–4 business days"
  },
  "soil-rice-hull": {
    name: "Fresh Rice Hull (Ipa)",
    price: 139.00,
    currency: "₱",
    description: "Hard protecting coverings of grains of rice. Perfect for cacti and succulents to allow drainage and aeration while retaining less water than stones.",
    category: "Soil Mix Components",
    categoryLink: "soil-components.html",
    sku: "FRH-001",
    image: "images-soil/Rice Hull.webp",
    delivery: "2–4 business days"
  },
  "soil-perlite-5l": {
    name: "Perlite 5L",
    price: 294.00,
    currency: "₱",
    description: "Derived from naturally occurring volcanic glass, our Perlite is a premium-grade soil additive sourced globally for exceptional aeration and drainage quality.",
    category: "Soil Mix Components",
    categoryLink: "soil-components.html",
    sku: "PRL-005",
    image: "images-soil/Perlite.webp",
    delivery: "2–4 business days"
  },
  "soil-lava-rocks": {
    name: "Scoria Red Lava Rocks",
    price: 250.00,
    currency: "₱",
    description: "Porous volcanic rock with high water holding capacity and excellent drainage. Formed by volcanic action, it contains natural air pockets that benefit root health.",
    category: "Soil Mix Components",
    categoryLink: "soil-components.html",
    sku: "SLR-001",
    image: "images-soil/5_kg_Red_lava.webp",
    delivery: "2–4 business days"
  },
  "soil-coco-chunks": {
    name: "Coco Chunks",
    price: 40.00,
    currency: "₱",
    description: "One of the most effective growing media for water retention. Can absorb up to 10x its weight in water, preventing root dehydration.",
    category: "Soil Mix Components",
    categoryLink: "soil-components.html",
    sku: "CCH-001",
    image: "images-soil/Coco Chunks.webp",
    delivery: "2–4 business days"
  },
  "topping-white-marble": {
    name: "White Marble Chips",
    price: 59.00,
    currency: "₱",
    description: "Used as top dresser for plants and its decorative color and characteristics make the plants more attractive and beautiful.",
    category: "Soil Toppings",
    categoryLink: "soil-toppings.html",
    sku: "WMC-001",
    image: "images-soil/White Marble Chips.webp",
    delivery: "2–4 business days"
  },
  "topping-mindoro-pebbles": {
    name: "Mindoro Pebbles 5Kg",
    price: 263.00,
    currency: "₱",
    description: "Premium natural pebbles from Mindoro. Ideal for plant toppings in Cactus and Succulent arrangements to provide a clean, professional look.",
    category: "Soil Toppings",
    categoryLink: "soil-toppings.html",
    sku: "MNP-005",
    image: "images-soil/Mindoro Pebbles.webp",
    delivery: "2–4 business days"
  },
  "topping-black-sand": {
    name: "Black Sand",
    price: 168.00,
    currency: "₱",
    description: "Derived from natural sources, our black sand topping enriches soil structure while promoting proper drainage. Its finely graded particles create an optimal environment for healthy root development.",
    category: "Soil Toppings",
    categoryLink: "soil-toppings.html",
    sku: "BKS-001",
    image: "images-soil/black_sand.webp",
    delivery: "2–4 business days"
  },
  "topping-black-lava": {
    name: "Black Lava Rocks",
    price: 50.00,
    currency: "₱",
    description: "Volcanic rock with high water holding capacity and excellent drainage. The porous, air-filled structure allows moisture to stick while preventing waterlogging.",
    category: "Soil Toppings",
    categoryLink: "soil-toppings.html",
    sku: "BLR-001",
    image: "images-soil/Black Lava Rocks.webp",
    delivery: "2–4 business days"
  },
  "topping-orange-marble": {
    name: "Orange Marble Chips",
    price: 44.00,
    currency: "₱",
    description: "Decorative orange marble chips used as a top dresser to make your potted plants more attractive and vibrant.",
    category: "Soil Toppings",
    categoryLink: "soil-toppings.html",
    sku: "OMC-001",
    image: "images-soil/Orange marble chips.webp",
    delivery: "2–4 business days"
  },
  "topping-aqua-soil": {
    name: "Aqua Soil",
    price: 60.00,
    currency: "₱",
    description: "Innovative solution for aquatic landscapes. A high-quality substrate designed to mimic natural underwater ecosystems for optimal plant growth.",
    category: "Soil Toppings",
    categoryLink: "soil-toppings.html",
    sku: "AQS-001",
    image: "images-soil/Aqua Soil.webp",
    delivery: "2–4 business days"
  },
  "orchid-douglas-fir": {
    name: "Premium Douglas Fir Orchid Bark (Coarse Grade)",
    price: 800.00,
    currency: "₱",
    description: "Professional-grade bark specifically sourced for orchid growing. The natural chunky texture provides the perfect balance of air pockets and moisture retention that orchid roots crave.",
    category: "Orchid Bark & Speciality Mixes",
    categoryLink: "soil-orchid-bark.html",
    sku: "DFB-001",
    image: "images-soil/Orchid Bark.webp",
    delivery: "2–4 business days"
  },
  "orchid-fermented-pine": {
    name: "Organic Orchid Bark Horticultural Fermented Pine Bark",
    price: 256.00,
    currency: "₱",
    description: "Made from 100% pine bark, these premium nuggets are perfect for gardens, landscaping, and potted plants. Add a natural, decorative finish that enhances any green space.",
    category: "Orchid Bark & Speciality Mixes",
    categoryLink: "soil-orchid-bark.html",
    sku: "FPB-025",
    image: "images-soil/Fermented bark.png",
    delivery: "2–4 business days"
  },
  "orchid-imperial-mix": {
    name: "Premium Phalaenopsis Imperial Orchid Potting Mix",
    price: 700.00,
    currency: "₱",
    description: "Made with the Finest Ingredients from All Over the World: New Zealand Bark, Sphagnum Moss, Clay Pebbles, Sponge rock, and Cork Bark. Optimized for Phalaenopsis health.",
    category: "Orchid Bark & Speciality Mixes",
    categoryLink: "soil-orchid-bark.html",
    sku: "IMP-MIX",
    image: "images-soil/phalaenopsis orchid.jpg",
    delivery: "2–4 business days"
  },
  "orchid-cymbidium-mix": {
    name: "Ready-to-Use Premium Orchid Mix for Cymbidiums",
    price: 800.00,
    currency: "₱",
    description: "A slightly more moisture-retentive blend. It mixes high-quality bark with peat or coco coir, specifically designed for terrestrial orchids like Cymbidiums that prefer not to dry out completely.",
    category: "Orchid Bark & Speciality Mixes",
    categoryLink: "soil-orchid-bark.html",
    sku: "CYM-008",
    image: "images-soil/orchidmix.jpg",
    delivery: "2–4 business days"
  },
  "orchid-coco-chips": {
    name: "Coconut Husk Chips",
    price: 1600.00,
    currency: "₱",
    description: "Derived from the outer layer of coconuts, our chips offer a natural and organic medium for your plants. Excellent for moisture retention and aeration.",
    category: "Orchid Bark & Speciality Mixes",
    categoryLink: "soil-orchid-bark.html",
    sku: "CHC-SMALL",
    image: "images-soil/Coconut Husk Chips.webp",
    delivery: "2–4 business days"
  },
  "orchid-sphagnum-moss": {
    name: "Premium New Zealand Sphagnum Moss",
    price: 600.00,
    currency: "₱",
    description: "Besgrow Spagmoss is a natural, renewable product harvested sustainably from New Zealand wetlands. Extensively used for orchids and other moisture-loving plants.",
    category: "Orchid Bark & Speciality Mixes",
    categoryLink: "soil-orchid-bark.html",
    sku: "NZS-150",
    image: "images-soil/Spagmoss.jpg",
    delivery: "2–4 business days"
  },
  "amendment-gb-organics": {
    name: "G&B Organics Soil Building Conditioner",
    price: 700.00,
    currency: "₱",
    description: "Natural and organic all-purpose compost blend. Conditions hard clay soils and helps to improve drainage. Also contains mycorrhizae to promote root development.",
    category: "Compost & Soil Amendments",
    categoryLink: "soil-compost.html",
    sku: "GBC-001",
    image: "images-soil/organics_soil_building_conditioner.webp",
    delivery: "2–4 business days"
  },
  "amendment-hyr-brix": {
    name: "HyR Brix Soil Alive",
    price: 2500.00,
    currency: "₱",
    description: "A unique soil amendment that replaces critical elements depleted over time. It releases nutrients, aerates soil, relieves compaction, and enhances microbial activity to boost photosynthesis.",
    category: "Compost & Soil Amendments",
    categoryLink: "soil-compost.html",
    sku: "HYR-SA1",
    image: "images-soil/brix soil alive.jpeg",
    delivery: "2–4 business days"
  },
  "amendment-all-soil-types": {
    name: "Amend Mix For All Soil Types",
    price: 2000.00,
    currency: "₱",
    description: "Softens hard clay soil, reduces soil compaction, and improves water penetration and drainage. Perfect for flowers, vegetables, ground cover, and bedding plants.",
    category: "Compost & Soil Amendments",
    categoryLink: "soil-compost.html",
    sku: "AMX-001",
    image: "images-soil/amend mix.avif",
    delivery: "2–4 business days"
  },
  "amendment-buildasoil-castings": {
    name: "BuildASoil Worm Castings",
    price: 1899.00,
    currency: "₱",
    description: "Pure worm castings perfect for home gardeners and small-scale growers. A premium biological amendment looking to drastically improve soil health and plant vitality.",
    category: "Compost & Soil Amendments",
    categoryLink: "soil-compost.html",
    sku: "BAS-WORM",
    image: "images-soil/worm castings.webp",
    delivery: "2–4 business days"
  },
  "amendment-uncle-jims-castings": {
    name: "Uncle Jim’s Farm Earthworm Castings",
    price: 899.00,
    currency: "₱",
    description: "Manufactured by the World’s #1 Champion Composters. Pure worm castings that improve soil structure and provide essential nutrients without the hassle of homemade composting.",
    category: "Compost & Soil Amendments",
    categoryLink: "soil-compost.html",
    sku: "UJF-WORM",
    image: "images-soil/uncle jims work castings.webp",
    delivery: "2–4 business days"
  },
  "amendment-dte-bone-meal": {
    name: "Down To Earth Organic Bone Meal",
    price: 599.00,
    currency: "₱",
    description: "A wonderful source of readily available phosphorous and calcium. Ideal organic fertilizer for flowering plants, trees, ornamentals, and especially when planting bulbs.",
    category: "Compost & Soil Amendments",
    categoryLink: "soil-compost.html",
    sku: "DTE-BONE",
    image: "images-soil/bonemeal.jpg",
    delivery: "2–4 business days"
  }
};

// =========================================
// CART STATE
// =========================================
const Cart = (() => {
  let items = [];

  const updateBadge = () => {
    const total = items.reduce((sum, i) => sum + i.qty, 0);
    document.querySelectorAll('.cart-badge').forEach(b => {
      b.textContent = total;
      b.classList.toggle('active', total > 0);
    });
  };

  const add = (id, name, price, qty = 1) => {
    const existing = items.find(i => i.id === id);
    if (existing) {
      existing.qty += qty;
    } else {
      items.push({ id, name, price, qty });
    }
    updateBadge();
    Toast.show(`"${name}" added to cart`);
  };

  const remove = (id) => {
    items = items.filter(i => i.id !== id);
    updateBadge();
  };

  const getItems  = () => items;
  const getTotal  = () => items.reduce((s, i) => s + i.price * i.qty, 0);
  const getCount  = () => items.reduce((s, i) => s + i.qty, 0);

  return { add, remove, getItems, getTotal, getCount, updateBadge };
})();

// =========================================
// QUANTITY CONTROL HELPERS
// =========================================
function initQtyControls() {
  document.querySelectorAll('.qty-btn').forEach(btn => {
    btn.addEventListener('click', e => {
      e.stopPropagation();
      const control = btn.closest('.qty-control') || btn.closest('.card-qty');
      const display = control.querySelector('.qty-value');
      let val = parseInt(display.textContent, 10) || 0;

      if (btn.dataset.action === 'plus')  val = Math.min(val + 1, 99);
      if (btn.dataset.action === 'minus') val = Math.max(val - 1, 0);

      display.textContent = val;
    });
  });
}

function createQtyWidget(containerId, initialValue = 0) {
  const el = document.getElementById(containerId);
  if (!el) return { getValue: () => 0, setValue: () => {} };

  const display = el.querySelector('.qty-value');
  const minusBtn = el.querySelector('[data-action="minus"]');
  const plusBtn  = el.querySelector('[data-action="plus"]');

  let value = initialValue;
  display.textContent = value;

  minusBtn.addEventListener('click', () => {
    value = Math.max(0, value - 1);
    display.textContent = value;
  });

  plusBtn.addEventListener('click', () => {
    value = Math.min(99, value + 1);
    display.textContent = value;
  });

  return { getValue: () => value, setValue: v => { value = v; display.textContent = v; } };
}

// =========================================
// TOAST NOTIFICATIONS
// =========================================
const Toast = (() => {
  let container;

  const init = () => {
    container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
  };

  const show = (message, duration = 3000) => {
    if (!container) init();
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    container.appendChild(toast);

    setTimeout(() => {
      toast.classList.add('toast-out');
      toast.addEventListener('animationend', () => toast.remove(), { once: true });
    }, duration);
  };

  return { show, init };
})();

// =========================================
// MOBILE NAV TOGGLE
// =========================================
function initMobileNav() {
  const btn   = document.querySelector('.nav-hamburger');
  const links = document.querySelector('.nav-links');
  if (!btn || !links) return;

  btn.addEventListener('click', () => {
    const open = links.style.display === 'flex';
    links.style.display = open ? '' : 'flex';
    links.style.flexDirection = open ? '' : 'column';
    links.style.position = open ? '' : 'absolute';
    links.style.top = open ? '' : '80px';
    links.style.left = open ? '' : '0';
    links.style.right = open ? '' : '0';
    links.style.background = open ? '' : 'var(--cream)';
    links.style.padding = open ? '' : '12px 24px 20px';
    links.style.boxShadow = open ? '' : '0 8px 24px rgba(60,80,40,0.12)';
    links.style.zIndex = open ? '' : '200';
    btn.setAttribute('aria-expanded', String(!open));
  });
}

// =========================================
// FILTER CHIPS
// =========================================
function initFilterChips() {
  document.querySelectorAll('.filter-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      document.querySelectorAll('.filter-chip').forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
    });
  });
}

// =========================================
// VIEW TOGGLE (grid / list)
// =========================================
function initViewToggle() {
  const btns = document.querySelectorAll('.view-btn');
  const grid = document.querySelector('.product-grid');
  if (!btns.length || !grid) return;

  btns.forEach(btn => {
    btn.addEventListener('click', () => {
      btns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      if (btn.dataset.view === 'list') {
        grid.style.gridTemplateColumns = '1fr';
      } else {
        grid.style.gridTemplateColumns = '';
      }
    });
  });
}

// =========================================
// PRODUCT CARD — click navigates to detail
// =========================================
function initProductCards() {
  document.querySelectorAll('.product-card[data-id]').forEach(card => {
    card.addEventListener('click', (e) => {
      if (e.target.closest('.qty-btn')) return; 
      const id = card.dataset.id;
      window.location.href = `product.html?id=${id}`;
    });
  });
}

// =========================================
// DETAIL PAGE — Dynamic Loading & Cart Logic
// =========================================
function initDetailPage() {
  const addBtn = document.getElementById('add-to-cart-btn');
  if (!addBtn) return;

  // 1. Load Product Content from URL
  const urlParams = new URLSearchParams(window.location.search);
  const productId = urlParams.get('id');
  
  if (productId && ProductData[productId]) {
    const product = ProductData[productId];
    
    // Update basic text
    document.body.dataset.productId = productId;
    document.title = `${product.name} — Power Bloom Ornaments`;
    if (document.getElementById('detail-name')) document.getElementById('detail-name').textContent = product.name;
    if (document.getElementById('detail-desc')) document.getElementById('detail-desc').textContent = product.description;
    if (document.getElementById('breadcrumb-name')) document.getElementById('breadcrumb-name').textContent = product.name;
    
    // Update Image (Crucial fix for the placeholder issue)
    const imgEl = document.getElementById('detail-img');
    if (imgEl) imgEl.src = product.image;

    // Update Price
    const priceEl = document.getElementById('detail-price');
    if (priceEl) {
      priceEl.textContent = `${product.currency}${product.price.toFixed(2)}`;
      priceEl.dataset.price = product.price;
    }
    
    // Update Meta Info using IDs (much safer)
    if (document.getElementById('meta-sku')) document.getElementById('meta-sku').textContent = product.sku;
    if (document.getElementById('meta-category')) {
      const catLink = document.getElementById('meta-category');
      catLink.textContent = product.category;
      catLink.href = product.categoryLink;
    }
    if (document.getElementById('meta-delivery')) document.getElementById('meta-delivery').textContent = product.delivery;
  }

  // 2. Setup Quantity Widget
  const qtyWidget = createQtyWidget('detail-qty');

  // 3. Add to Cart Listener
  addBtn.addEventListener('click', () => {
    const qty = qtyWidget.getValue();
    if (qty === 0) {
      Toast.show('Please select a quantity first.');
      return;
    }

    const id = document.body.dataset.productId || 'product-1';
    const name = document.getElementById('detail-name')?.textContent || '[Product Name]';
    const price = parseFloat(document.getElementById('detail-price')?.dataset.price || '0');

    Cart.add(id, name, price, qty);
    qtyWidget.setValue(0);
  });
}

// =========================================
// INIT
// =========================================
document.addEventListener('DOMContentLoaded', () => {
  Toast.init();
  initMobileNav();
  initQtyControls();
  initFilterChips();
  initViewToggle();
  initProductCards();
  initDetailPage();
  Cart.updateBadge();
});