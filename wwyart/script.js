// ==========================================================
// PRODUCTS
// ==========================================================
const products = [
  {
    id: "geekbar-pulse-x",
    name: "Geekbar Pulse X",
    sub: "25,000 Puffs",
    price: 30,
    badge: "new",
    rating: 4.98,
    reviews: 84,
    category: "disposable-nicotine",
    img: "Geekbar%20Pulse%20X.png",
    flavors: [
      { name: "Blue Razz Ice",          sub: "", status: "low" },
      { name: "Miami Mint",             sub: "", status: "low" },
      { name: "Sour Mango Pineapple",   sub: "" },
      { name: "Orange Fcuking FAB",     sub: "" },
      { name: "Strawberry Watermelon",  sub: "" },
      { name: "Watermelon Ice",         sub: "", status: "low" },
      { name: "Sour Apple Ice",         sub: "" },
      { name: "Banana Taffy Freeze",    sub: "" },
      { name: "Blackberry B-Pop",       sub: "" },
      { name: "Grapefruit Refresher",   sub: "", status: "out" },
      { name: "Raspberry Peach Lime",   sub: "" },
      { name: "White Peach Raspberry",  sub: "" },
      { name: "Cool Mint",              sub: "" },
      { name: "Blue Rancher",           sub: "" },
      { name: "Sour Straws",            sub: "", status: "out" },
      { name: "Strawberry B-Pop",       sub: "" },
      { name: "Strawberry Colada",      sub: "" },
      { name: "Strawberry Kiwi Ice",    sub: "" }
    ]
  },
  {
    id: "raz-ryl",
    name: "Raz Ryl",
    sub: "25,000 Puffs",
    price: 25,
    badge: "new",
    rating: 4.97,
    reviews: 62,
    category: "disposable-nicotine",
    img: "Raz%20Ryl.png",
    flavors: [
      { name: "Sour Strawberry",     sub: "" },
      { name: "Rainbow",             sub: "", status: "low" },
      { name: "Raspberry Watermelon",sub: "" },
      { name: "Triple Berry",        sub: "" },
      { name: "Peach Passionfruit",  sub: "" },
      { name: "Watermelon Ice",      sub: "" },
      { name: "Blue Raz Ice",        sub: "", status: "low" },
      { name: "White Yummy Ice",     sub: "" },
      { name: "Orange Mango",        sub: "" },
      { name: "Sour Apple Ice",      sub: "" },
      { name: "Miami Mint",          sub: "" },
      { name: "Banana Ice",          sub: "", status: "out" },
      { name: "Bitch Please",        sub: "", status: "out" },
      { name: "Blue Razz Bliss",     sub: "" }
    ]
  },
  {
    id: "fasta",
    name: "Fasta",
    sub: "40,000 Puffs",
    price: 30,
    badge: "new",
    rating: 4.95,
    reviews: 41,
    category: "disposable-nicotine",
    img: "Fasta.png",
    flavors: [
      { name: "Blue Razz",     sub: "" },
      { name: "Bluemelon",     sub: "" },
      { name: "Cool Mint",     sub: "" },
      { name: "Fcuking Fab",   sub: "", status: "out" },
      { name: "Miami Mint",    sub: "" },
      { name: "Perfect Peach", sub: "", status: "out" },
      { name: "Sour Apple",    sub: "" },
      { name: "Straw Shot",    sub: "" },
      { name: "Watermelon",    sub: "", status: "out" },
      { name: "White Grape",   sub: "" }
    ]
  },
  {
    id: "ut-bar",
    name: "UT Bar",
    sub: "50,000 Puffs",
    price: 25,
    badge: "new",
    rating: 4.96,
    reviews: 53,
    category: "disposable-nicotine",
    img: "UT%20Bar.png",
    flavors: [
      { name: "Aloe Grape",                     sub: "" },
      { name: "Blue Razz Ice",                  sub: "" },
      { name: "Miami Mint",                     sub: "" },
      { name: "Blue Razz Ice / Triple Berry",   sub: "" },
      { name: "Mango / Strawberry",             sub: "" },
      { name: "Sour Fab / Citrus Ice",          sub: "" },
      { name: "Miami Mint / Mint Slushy",       sub: "" },
      { name: "Aloe Grape / Aloe Watermelon",   sub: "" },
      { name: "Strawberry / Watermelon Icy",    sub: "" },
      { name: "Raspberry Grape / Guava",        sub: "" },
      { name: "Strawnana / Gelato",             sub: "" },
      { name: "Strawberry Swirl",               sub: "" },
      { name: "Slushy / Lemon",                 sub: "" },
      { name: "Root Soda / Vanilla",            sub: "" }
    ]
  },
  {
    id: "hitz",
    name: "Hitz",
    sub: "2 Grams",
    price: 25,
    badge: null,
    rating: 4.92,
    reviews: 48,
    category: "disposable-thc",
    img: "Hitz.png",
    flavors: [
      { name: "Cherry Berry",           sub: "Indica" },
      { name: "White Peach",            sub: "Hybrid" },
      { name: "Blue Paradise",          sub: "Hybrid" },
      { name: "Mango Lemonade",         sub: "Sativa" },
      { name: "ALV Punch",              sub: "Sativa",   status: "out" },
      { name: "Pink Champagne",         sub: "Hybrid" },
      { name: "Skywalker OG",           sub: "Hybrid",   status: "low" },
      { name: "Tropical Blast",         sub: "Sativa" },
      { name: "Acapulco Cherry",        sub: "Sativa" },
      { name: "Blue Dream",             sub: "Hybrid" },
      { name: "Red Velvet",             sub: "Hybrid" },
      { name: "Wedding Cake",           sub: "Hybrid" },
      { name: "Tropical Passion Fruit", sub: "Sativa" },
      { name: "Blue Gummy Worm",        sub: "Hybrid",   status: "out" }
    ]
  },
  {
    id: "muha-meds",
    name: "Muha Meds",
    sub: "2 Grams",
    price: 30,
    badge: "low",
    rating: 4.96,
    reviews: 96,
    category: "disposable-thc",
    img: "Muha%20Meds.png",
    flavors: [
      { name: "Wedding Cake",       sub: "Hybrid",  status: "low" },
      { name: "Strawberry Splash",  sub: "Hybrid" },
      { name: "Blue Dream",         sub: "Sativa",  status: "low" },
      { name: "Lemon Cherry Gelato",sub: "Hybrid" },
      { name: "Mango Madness",      sub: "Hybrid" },
      { name: "Watermelon OG",      sub: "Indica" },
      { name: "Apple Gelato Ice",   sub: "Hybrid" },
      { name: "Blueberry Haze",     sub: "Hybrid" },
      { name: "Cali Gas OG",        sub: "Hybrid" },
      { name: "Strawberry Runtz",   sub: "Hybrid" },
      { name: "Cherry Grapefruit",  sub: "Sativa" },
      { name: "Jack Herer",         sub: "Sativa" },
      { name: "Super Sour Diesel",  sub: "Sativa",  status: "out" },
      { name: "Purple Punch",       sub: "Indica" }
    ]
  },
  {
    id: "raw-garden-sprout",
    name: "Raw Garden Sprout",
    sub: "1 Gram",
    price: 30,
    badge: null,
    rating: 4.99,
    reviews: 78,
    category: "disposable-thc",
    img: "Raw%20Garden.png",
    flavors: [
      { name: "Tropicana Cherry",    sub: "Sativa",  status: "low" },
      { name: "Green Crack",         sub: "Sativa" },
      { name: "Strawberry Jack #13", sub: "Sativa" },
      { name: "Yuzu Viper",          sub: "Sativa" },
      { name: "Ze Chem",             sub: "Sativa",  status: "out" },
      { name: "Strawberry Gas",      sub: "Hybrid" },
      { name: "Clementine Kush",     sub: "Hybrid" },
      { name: "Hella Blueberry",     sub: "Hybrid" },
      { name: "Sour Peach",          sub: "Hybrid" }
    ]
  },
  {
    id: "big-chief",
    name: "Big Chief",
    sub: "2 Grams",
    price: 30,
    badge: null,
    rating: 4.95,
    reviews: 71,
    category: "disposable-thc",
    img: "Big%20Chief.png",
    flavors: [
      { name: "Blue Dream × Wedding Cake",      sub: "Sativa × Hybrid" },
      { name: "Gelato × Zkittlez",              sub: "Hybrid × Indica",  status: "low" },
      { name: "Sour Diesel × Purple Punch",     sub: "Sativa × Indica" },
      { name: "Strawberry Cough × OG Kush",     sub: "Sativa × Hybrid" },
      { name: "Rainbow Belts × Zoap",           sub: "Hybrid × Hybrid" },
      { name: "Cereal Milk × Berry Crunch",     sub: "Hybrid × Indica" },
      { name: "Candy Paint × OG Gasoline",      sub: "Hybrid × Indica" },
      { name: "Texas Tea × Lemonade",           sub: "Hybrid × Hybrid",  status: "out" },
      { name: "Crazy Glue × Super Glue",        sub: "Hybrid × Hybrid" }
    ]
  },
  {
    id: "boutiq-v5",
    name: "Boutiq V5",
    sub: "2 Grams",
    price: 25,
    badge: "new",
    rating: 4.98,
    reviews: 57,
    category: "disposable-thc",
    img: "Boutiq%20V5.png",
    flavors: [
      { name: "Arctic Frost × Rocket Pop × Tropic Haze",   sub: "Hybrid × Hybrid × Sativa" },
      { name: "Pink-Z × Dragon Fruit × Tropicana",         sub: "Indica × Hybrid × Sativa" },
      { name: "Peach Kush × Mango Berry × Yellow Diesel",  sub: "Hybrid × Indica × Sativa" },
      { name: "Italian Ice × Lemon Cherry × Z Runtz",      sub: "Hybrid × Hybrid × Indica" },
      { name: "Maui Wowie × Gelato 41 × Mango Melon",      sub: "Sativa × Hybrid × Indica" },
      { name: "Sour Tangie × NYC Sour × Passion Fruit",    sub: "Sativa × Sativa × Sativa" },
      { name: "Blue Matcha × Acai Berry × Sour Slush",     sub: "Sativa × Sativa × Sativa" },
      { name: "Lime Haze × Slimeade × Starfruit",          sub: "Sativa × Indica × Hybrid",  status: "out" },
      { name: "Cherry Lime × Crunch Berry × Orange Mochi", sub: "Indica × Indica × Hybrid" }
    ]
  },
  {
    id: "push",
    name: "Push",
    sub: "2 Grams",
    price: 25,
    badge: null,
    rating: 4.9,
    reviews: 44,
    category: "disposable-thc",
    img: "Push%202G.png",
    flavors: [
      { name: "Blueberry Gelato",      sub: "Hybrid" },
      { name: "Strawnana",             sub: "Indica",  status: "out" },
      { name: "Pink Guava",            sub: "Hybrid" },
      { name: "Peach Mango Cocktail",  sub: "Hybrid" },
      { name: "Strawguava",            sub: "Hybrid" },
      { name: "Mango Sunrise",         sub: "Hybrid" },
      { name: "LA Cake",               sub: "Hybrid" },
      { name: "Caramel Apple",         sub: "Hybrid",  status: "out" }
    ]
  },
  {
    id: "grab-n-dabs",
    name: "Grab N Dabs",
    sub: "2 Grams",
    price: 25,
    badge: "low",
    rating: 4.94,
    reviews: 36,
    category: "disposable-thc",
    img: "Grab%20N%20Dab.png",
    flavors: [
      { name: "Rainbow Runtz",         sub: "Hybrid" },
      { name: "Electric Lemonade",     sub: "Sativa" },
      { name: "Strawberry Champagne",  sub: "Hybrid" },
      { name: "Orange Creamsicle",     sub: "Hybrid" },
      { name: "Watermelon Sangria",    sub: "Hybrid" },
      { name: "Lemon Lagoon",          sub: "Hybrid" },
      { name: "Bubblegum Gelato",      sub: "Hybrid" },
      { name: "Grape Ape Soda",        sub: "Indica" },
      { name: "Berry Blow Pop",        sub: "Hybrid",  status: "out" },
      { name: "Apple Slushie",         sub: "Hybrid",  status: "out" }
    ]
  },
  {
    id: "clean-carts",
    name: "Clean Carts",
    sub: "2 Grams",
    price: 30,
    badge: null,
    rating: 4.88,
    reviews: 89,
    category: "disposable-thc",
    img: "Clean%20Carts.png",
    flavors: [
      { name: "Gelato 41",           sub: "Hybrid" },
      { name: "Zkittlez",            sub: "Indica" },
      { name: "Lemon Cherry Gelato", sub: "Hybrid",  status: "low" },
      { name: "White Runtz",         sub: "Hybrid",  status: "low" },
      { name: "Blue Dream",          sub: "Hybrid" },
      { name: "Berry Zkittlez",      sub: "Hybrid",  status: "out" }
    ]
  },
  {
    id: "dope-dough",
    name: "Dope Dough",
    sub: "200 MG",
    price: 25,
    badge: "new",
    rating: 4.96,
    reviews: 86,
    category: "edible-thc",
    img: "Chocolate%20Dough%20Bites.png",
    flavors: [
      { name: "Chocolate Chip",   sub: "" },
      { name: "Fudge Brownie",    sub: "" },
      { name: "Birthday Cake",    sub: "" },
      { name: "Cookies & Cream",  sub: "" },
      { name: "Red Velvet",       sub: "" }
    ]
  },
  {
    id: "coned",
    name: "Coned",
    sub: "150 MG",
    price: 25,
    badge: "new",
    rating: 4.95,
    reviews: 52,
    category: "edible-thc",
    img: "Coned.png",
    flavors: [
      { name: "Milk Chocolate",       sub: "" },
      { name: "Strawberry Shortcake", sub: "" },
      { name: "Mint Chip",            sub: "" },
      { name: "Cookies & Cream",      sub: "" },
      { name: "Birthday Cake",        sub: "" },
      { name: "Peppermint",           sub: "" }
    ]
  },
  {
    id: "fryd-donuts",
    name: "Fryd Donuts",
    sub: "2 Grams",
    price: 30,
    badge: "new",
    rating: 4.93,
    reviews: 64,
    category: "disposable-thc",
    img: "Fryd%20Donuts.png",
    flavors: [
      { name: "Apple Fritter",      sub: "Hybrid" },
      { name: "Blueberry Frosting", sub: "Indica" },
      { name: "Churro",             sub: "Hybrid" },
      { name: "Fruity Pebbles",     sub: "Sativa" },
      { name: "Funfetti",           sub: "Hybrid" },
      { name: "Grape Jelly",        sub: "Indica" },
      { name: "Key Lime Pie",       sub: "Sativa" },
      { name: "Oops! All Berries",  sub: "Hybrid" },
      { name: "Peach Cobbler",      sub: "Sativa" },
      { name: "Strawberry Glaze",   sub: "Hybrid" }
    ]
  },
  {
    id: "ace",
    name: "Ace",
    sub: "2 Grams",
    price: 30,
    badge: "new",
    rating: 4.94,
    reviews: 47,
    category: "disposable-thc",
    img: "Ace.png",
    flavors: [
      { name: "True Mango Bliss",     sub: "Hybrid" },
      { name: "Ultra Berry",          sub: "Sativa" },
      { name: "Ultra Fruitloops",     sub: "Indica" },
      { name: "Ultra Peach Paradise", sub: "Hybrid" },
      { name: "Watermelon Frost",     sub: "Indica" }
    ]
  }
];

// ==========================================================
// PLUG DISCOUNTS — bulk-only products (rendered in their own section)
// ==========================================================
const BULK_PRICE_TIP = {
  perPiece: "$16",   //  $160 / 10 pcs
  sellAt:   "$30",   //  retail per piece
  profit:   "$140"   //  ($30 × 10) − $160
};
const bulkProducts = [
  {
    id: "geek-bulk",
    name: "Geek Bulk",
    sub: "10PC / MIX",
    price: 160,
    badge: "new",
    rating: 4.97,
    reviews: 28,
    img: "Geek%20bulk.png",
    priceTip: BULK_PRICE_TIP,
    flavors: [
      { name: "Mix Pack", sub: "10× assorted Geekbar Pulse X" }
    ]
  },
  {
    id: "muha-bulk",
    name: "Muha Bulk",
    sub: "10PC / MIX",
    price: 160,
    badge: "new",
    rating: 4.96,
    reviews: 22,
    img: "Muha%20Bulk.png",
    priceTip: BULK_PRICE_TIP,
    flavors: [
      { name: "Mix Pack", sub: "10× assorted Muha Meds 2G" }
    ]
  }
];

// ==========================================================
// STATE + PERSISTENCE
// ==========================================================
const STORAGE_KEY   = "haze-cart-v1";
const VIEWED_KEY    = "haze-viewed-v1";
const COUNTRY_KEY   = "haze-country-v1";
const PACKAGING_KEY = "puffed-packaging-v1";
const UPSELL_PRICE  = 15;

// Packaging options (discreet shipping wrapper).
// An order is always packed inside one of these — customer picks which.
const PACKAGING_OPTIONS = [
  { id: "skittles",       name: "Skittles",        img: "Skittles.png"        },
  { id: "cookies",        name: "Cookies",         img: "Cookies.png"         },
  { id: "jolly-ranchers", name: "Jolly Ranchers",  img: "Jolly%20Ranchers.png" }
];

let cart = loadCart();
let viewed = loadViewed();
let country = localStorage.getItem(COUNTRY_KEY) || "";
let packaging = loadPackaging();
let activeCategory = "disposable-thc";
let activeSort = "featured";
let searchTerm = "";

// ---------- Country list (ISO) ----------
const COUNTRIES = [
  "Afghanistan","Albania","Algeria","Andorra","Angola","Antigua and Barbuda","Argentina","Armenia","Australia","Austria",
  "Azerbaijan","Bahamas","Bahrain","Bangladesh","Barbados","Belarus","Belgium","Belize","Benin","Bhutan",
  "Bolivia","Bosnia and Herzegovina","Botswana","Brazil","Brunei","Bulgaria","Burkina Faso","Burundi","Cambodia","Cameroon",
  "Canada","Cape Verde","Central African Republic","Chad","Chile","China","Colombia","Comoros","Congo","Costa Rica",
  "Croatia","Cuba","Cyprus","Czech Republic","Denmark","Djibouti","Dominica","Dominican Republic","East Timor","Ecuador",
  "Egypt","El Salvador","Equatorial Guinea","Eritrea","Estonia","Eswatini","Ethiopia","Fiji","Finland","France",
  "Gabon","Gambia","Georgia","Germany","Ghana","Greece","Grenada","Guatemala","Guinea","Guinea-Bissau",
  "Guyana","Haiti","Honduras","Hungary","Iceland","India","Indonesia","Iran","Iraq","Ireland",
  "Israel","Italy","Ivory Coast","Jamaica","Japan","Jordan","Kazakhstan","Kenya","Kiribati","Kuwait",
  "Kyrgyzstan","Laos","Latvia","Lebanon","Lesotho","Liberia","Libya","Liechtenstein","Lithuania","Luxembourg",
  "Madagascar","Malawi","Malaysia","Maldives","Mali","Malta","Marshall Islands","Mauritania","Mauritius","Mexico",
  "Micronesia","Moldova","Monaco","Mongolia","Montenegro","Morocco","Mozambique","Myanmar","Namibia","Nauru",
  "Nepal","Netherlands","New Zealand","Nicaragua","Niger","Nigeria","North Korea","North Macedonia","Norway","Oman",
  "Pakistan","Palau","Palestine","Panama","Papua New Guinea","Paraguay","Peru","Philippines","Poland","Portugal",
  "Qatar","Romania","Russia","Rwanda","Saint Kitts and Nevis","Saint Lucia","Saint Vincent and the Grenadines","Samoa","San Marino","Sao Tome and Principe",
  "Saudi Arabia","Senegal","Serbia","Seychelles","Sierra Leone","Singapore","Slovakia","Slovenia","Solomon Islands","Somalia",
  "South Africa","South Korea","South Sudan","Spain","Sri Lanka","Sudan","Suriname","Sweden","Switzerland","Syria",
  "Taiwan","Tajikistan","Tanzania","Thailand","Togo","Tonga","Trinidad and Tobago","Tunisia","Turkey","Turkmenistan",
  "Tuvalu","Uganda","Ukraine","United Arab Emirates","United Kingdom","United States","Uruguay","Uzbekistan","Vanuatu","Vatican City",
  "Venezuela","Vietnam","Yemen","Zambia","Zimbabwe"
];

function loadCart() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch { return []; }
}
function saveCart() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
}
function loadViewed() {
  try {
    return JSON.parse(localStorage.getItem(VIEWED_KEY)) || [];
  } catch { return []; }
}
function saveViewed() {
  localStorage.setItem(VIEWED_KEY, JSON.stringify(viewed));
}
function loadPackaging() {
  const saved = localStorage.getItem(PACKAGING_KEY);
  const found = PACKAGING_OPTIONS.find(o => o.id === saved);
  return found || PACKAGING_OPTIONS[0];
}
function savePackaging() {
  localStorage.setItem(PACKAGING_KEY, packaging.id);
}
function markViewed(productId) {
  // Move to front, cap at 6
  viewed = [productId, ...viewed.filter(id => id !== productId)].slice(0, 6);
  saveViewed();
}

// ==========================================================
// DOM helpers
// ==========================================================
const $  = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

// ==========================================================
// TOAST
// ==========================================================
function toast(msg) {
  const el = document.createElement("div");
  el.className = "toast";
  el.textContent = msg;
  $("#toasts").appendChild(el);
  setTimeout(() => {
    el.classList.add("out");
    el.addEventListener("animationend", () => el.remove(), { once: true });
  }, 1800);
}

// ==========================================================
// GRID RENDER
// ==========================================================
const grid = $("#grid");
const emptyState = $("#emptyState");

function badgeHTML(b) {
  if (!b) return "";
  const label = { new: "New", low: "Low Stock", sold: "Sold Out" }[b] || "";
  return `<span class="badge ${b}">${label}</span>`;
}

function filteredProducts() {
  const q = searchTerm.trim().toLowerCase();
  const list = products.filter(p => {
    if (activeCategory !== "all" && p.category !== activeCategory) return false;
    if (!q) return true;
    return (
      p.name.toLowerCase().includes(q) ||
      p.sub.toLowerCase().includes(q) ||
      p.flavors.some(f => f.name.toLowerCase().includes(q) || f.sub.toLowerCase().includes(q))
    );
  });

  const sorted = [...list];
  switch (activeSort) {
    case "bestsellers": sorted.sort((a, b) => b.reviews - a.reviews); break;
    case "newest":      sorted.sort((a, b) => (b.badge === "new") - (a.badge === "new")); break;
    case "price-asc":   sorted.sort((a, b) => a.price - b.price); break;
    case "price-desc":  sorted.sort((a, b) => b.price - a.price); break;
    case "az":          sorted.sort((a, b) => a.name.localeCompare(b.name)); break;
  }
  return sorted;
}

function cardHTML(p) {
  const priceTipHtml = p.priceTip ? `
    <button class="price-info" type="button" aria-label="Resale breakdown">
      <svg viewBox="0 0 24 24" width="11" height="11" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v5"/><circle cx="12" cy="8" r="0.9" fill="currentColor"/></svg>
      <span class="price-tip" role="tooltip">
        <span class="price-tip-title">Resale Breakdown</span>
        <span class="price-tip-row">
          <span class="price-tip-icon price-tip-icon-cost">
            <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 1v22M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
          </span>
          <span class="price-tip-label">Cost / piece</span>
          <span class="price-tip-value">${p.priceTip.perPiece}</span>
        </span>
        <span class="price-tip-row">
          <span class="price-tip-icon price-tip-icon-sell">
            <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8Z"/><circle cx="7.5" cy="7.5" r="1.2" fill="currentColor"/></svg>
          </span>
          <span class="price-tip-label">Sell each at</span>
          <span class="price-tip-value">${p.priceTip.sellAt}</span>
        </span>
        <span class="price-tip-row price-tip-profit">
          <span class="price-tip-icon price-tip-icon-profit">
            <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 17l6-6 4 4 8-9"/><path d="M14 6h7v7"/></svg>
          </span>
          <span class="price-tip-label">You make</span>
          <span class="price-tip-value">${p.priceTip.profit}+</span>
        </span>
      </span>
    </button>
  ` : "";
  return `
    <article class="card" data-id="${p.id}">
      <div class="card-media" data-action="details">
        <img src="${p.img}" alt="${p.name}" loading="lazy" />
        ${badgeHTML(p.badge)}
      </div>
      <div class="card-body">
        <div class="card-sub">${p.sub}</div>
        <div class="card-meta">
          <span class="card-title">${p.name}</span>
          <span class="card-price-wrap">
            <span class="card-price">$${p.price}</span>
            ${priceTipHtml}
          </span>
        </div>
        <a class="card-rating" href="https://t.me/dhdhdiebfbwid" target="_blank" rel="noopener" aria-label="See ${p.reviews} customer reviews on Telegram">
          <span class="stars" role="img" aria-label="${p.rating.toFixed(2)} out of 5">
            <span class="stars-back">★★★★★</span>
            <span class="stars-front" style="width:${Math.max(0, Math.min(100, (p.rating / 5) * 100)).toFixed(2)}%">★★★★★</span>
          </span>
          <span>${p.rating.toFixed(2)} (${p.reviews})</span>
        </a>
        <div class="card-actions">
          <button class="btn primary" data-action="flavors">View Flavors</button>
          <button class="btn" data-action="details">View Details</button>
        </div>
      </div>
    </article>
  `;
}

function renderGrid() {
  const list = filteredProducts();
  emptyState.hidden = list.length > 0;
  grid.innerHTML = list.map(cardHTML).join("");
}

function renderPlugGrid() {
  const el = $("#plugGrid");
  if (!el) return;
  el.innerHTML = bulkProducts.map(cardHTML).join("");
}

// Look up either a regular product or a bulk product by id.
function findProductById(id) {
  return products.find(p => p.id === id) || bulkProducts.find(p => p.id === id) || null;
}

// Shared click delegation — used for both the main grid and the plug grid.
function handleCardClick(e) {
  // Price-info "i" tooltip toggle (don't bubble into details/flavors)
  const priceInfoBtn = e.target.closest(".price-info");
  if (priceInfoBtn) {
    e.preventDefault();
    e.stopPropagation();
    const wasOpen = priceInfoBtn.classList.contains("open");
    document.querySelectorAll(".price-info.open").forEach(b => b.classList.remove("open"));
    if (!wasOpen) priceInfoBtn.classList.add("open");
    return;
  }
  const card = e.target.closest(".card");
  if (!card) return;
  const action = e.target.closest("[data-action]")?.dataset.action;
  if (!action) return;
  const product = findProductById(card.dataset.id);
  if (!product) return;
  if (action === "flavors") openFlavors(product);
  if (action === "details") openDetails(product);
}
// Close any open price-info tooltip when tapping elsewhere
document.addEventListener("click", (e) => {
  if (!e.target.closest(".price-info")) {
    document.querySelectorAll(".price-info.open").forEach(b => b.classList.remove("open"));
  }
});
grid.addEventListener("click", handleCardClick);
const plugGridEl = $("#plugGrid");
if (plugGridEl) plugGridEl.addEventListener("click", handleCardClick);

// Toggle the Plug Discounts announcement open/closed.
const plugSection = $("#plug");
const plugToggle  = $("#plugToggle");
const plugBody    = $("#plugBody");
if (plugSection && plugToggle && plugBody) {
  plugToggle.addEventListener("click", () => {
    const willOpen = !plugSection.classList.contains("open");
    plugSection.classList.toggle("open", willOpen);
    plugToggle.setAttribute("aria-expanded", String(willOpen));
    plugBody.setAttribute("aria-hidden", String(!willOpen));
  });
}

// ==========================================================
// SORT + SEARCH
// ==========================================================
$("#chips").addEventListener("click", (e) => {
  const chip = e.target.closest(".chip");
  if (!chip) return;
  $$(".chip").forEach(c => c.classList.remove("active"));
  chip.classList.add("active");
  activeCategory = chip.dataset.category;
  renderGrid();
});

// Sort menu (popover anchored to the sort button)
const sortWrap = $("#sortWrap");
const sortBtn  = $("#sortBtn");
const sortMenu = $("#sortMenu");
if (sortWrap && sortBtn && sortMenu) {
  const closeSort = () => {
    sortWrap.classList.remove("open");
    sortBtn.setAttribute("aria-expanded", "false");
    sortMenu.hidden = true;
  };
  sortBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    const willOpen = !sortWrap.classList.contains("open");
    if (willOpen) {
      sortMenu.hidden = false;
      requestAnimationFrame(() => sortWrap.classList.add("open"));
      sortBtn.setAttribute("aria-expanded", "true");
    } else {
      closeSort();
    }
  });
  sortMenu.addEventListener("click", (e) => {
    const opt = e.target.closest(".sort-option");
    if (!opt) return;
    sortMenu.querySelectorAll(".sort-option").forEach(o => o.classList.remove("active"));
    opt.classList.add("active");
    activeSort = opt.dataset.sort;
    closeSort();
    renderGrid();
  });
  document.addEventListener("click", (e) => {
    if (!sortWrap.contains(e.target)) closeSort();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeSort();
  });
}

let searchTimer;
$("#searchInput").addEventListener("input", (e) => {
  clearTimeout(searchTimer);
  searchTimer = setTimeout(() => {
    searchTerm = e.target.value;
    renderGrid();
  }, 120);
});

// ==========================================================
// DRAWERS + OVERLAY
// ==========================================================
const overlay = $("#overlay");

function syncOverlay() {
  const hasModal  = !!$(".modal.show");
  const hasDrawer = !!$(".drawer.show");
  if (hasModal || hasDrawer) {
    overlay.hidden = false;
    requestAnimationFrame(() => {
      overlay.classList.add("show");
      overlay.classList.toggle("above-drawer", hasModal);
    });
    document.body.classList.add("lock");
  } else {
    overlay.classList.remove("show", "above-drawer");
    setTimeout(() => { overlay.hidden = true; }, 220);
    document.body.classList.remove("lock");
  }
}

function openDrawer(drawer) {
  drawer.hidden = false;
  requestAnimationFrame(() => drawer.classList.add("show"));
  syncOverlay();
}

function closeTopModal() {
  const openModals = $$(".modal.show");
  const top = openModals[openModals.length - 1];
  if (!top) return false;
  top.classList.remove("show");
  setTimeout(() => { top.hidden = true; syncOverlay(); }, 250);
  // Update overlay z-index immediately if no more modals remain
  if (openModals.length === 1) overlay.classList.remove("above-drawer");
  return true;
}

function closeAllModals() {
  $$(".modal.show").forEach(m => {
    m.classList.remove("show");
    setTimeout(() => { m.hidden = true; syncOverlay(); }, 250);
  });
  overlay.classList.remove("above-drawer");
}

function closeDrawers() {
  // Closing the drawer also dismisses any modals stacked on top
  closeAllModals();
  $$(".drawer.show").forEach(d => {
    d.classList.remove("show");
    setTimeout(() => { d.hidden = true; syncOverlay(); }, 280);
  });
}

// Clicking the backdrop closes the topmost layer only
overlay.addEventListener("click", () => {
  if (!closeTopModal()) closeDrawers();
});

// Escape closes the topmost layer only
document.addEventListener("keydown", (e) => {
  if (e.key !== "Escape") return;
  if (!closeTopModal()) closeDrawers();
});

// A close button inside a modal dismisses just that modal
// A close button inside a drawer dismisses the whole drawer (+ any modal on top)
document.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-close]");
  if (!btn) return;
  const modal  = btn.closest(".modal");
  const drawer = btn.closest(".drawer");
  if (modal)  { closeTopModal(); return; }
  if (drawer) { closeDrawers(); return; }
  // Fallback (not inside either — treat like drawer close)
  closeDrawers();
});

$("#openMenu").addEventListener("click", () => openDrawer($("#menuDrawer")));
$("#openCart").addEventListener("click", () => { renderCart(); openDrawer($("#cartDrawer")); });

// ==========================================================
// CART
// ==========================================================
function cartKey(productId, flavorName) { return `${productId}::${flavorName}`; }

function hasUpsellActive() {
  return cart.some(i => i.isUpsell);
}
function nonUpsellItemCount() {
  return cart.reduce((n, i) => n + (i.isUpsell ? 0 : i.qty), 0);
}

function addToCart(product, flavor = null) {
  const chosen = flavor || product.flavors[0];
  // Once the $15 deal is active, every additional item is $5 off its normal price.
  const discounted = hasUpsellActive();
  const unitPrice  = discounted ? Math.max(1, product.price - 5) : product.price;
  const key = `${product.id}::${chosen.name}::${discounted ? "d5" : "reg"}`;
  const existing = cart.find(i => i.key === key);
  if (existing) existing.qty += 1;
  else cart.push({
    key,
    id: product.id,
    name: product.name,
    flavor: chosen.name,
    flavorSub: chosen.sub,
    price: unitPrice,
    img: product.img,
    qty: 1,
    discounted: discounted || undefined
  });
  saveCart();
  updateCartCount();
  toast(discounted
    ? `Added ${product.name} — $5 off ($${unitPrice})`
    : `Added ${product.name} — ${chosen.name}`);
}

// Never allow a cart of only $15 upsell items — if all full-price items are gone,
// the upsell is removed along with them.
function enforceNoUpsellOnlyCart() {
  const hasReg = cart.some(i => !i.isUpsell);
  if (!hasReg) {
    const removed = cart.some(i => i.isUpsell);
    cart = cart.filter(i => !i.isUpsell);
    if (removed) toast("Deal removed — needs another item in cart");
  }
}

function updateQty(key, delta) {
  const item = cart.find(i => i.key === key);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) cart = cart.filter(i => i.key !== key);
  enforceNoUpsellOnlyCart();
  saveCart();
  updateCartCount();
  renderCart();
}
function removeItem(key) {
  cart = cart.filter(i => i.key !== key);
  enforceNoUpsellOnlyCart();
  saveCart();
  updateCartCount();
  renderCart();
}

function cartSubtotal() {
  return cart.reduce((s, i) => s + i.price * i.qty, 0);
}
function cartCount() {
  return cart.reduce((s, i) => s + i.qty, 0);
}

function updateCartCount() {
  const el = $("#cartCount");
  const n = cartCount();
  el.textContent = n;
  el.classList.toggle("show", n > 0);
}

function renderCart() {
  const body = $("#cartBody");
  const items = cart.length === 0
    ? `<div class="cart-empty">Your cart is empty.</div>`
    : cart.map(i => `
      <div class="cart-item">
        <img src="${i.img}" alt="${i.name}" />
        <div class="ci-info">
          <div class="ci-name">${i.name}</div>
          <div class="ci-flavor">${i.flavorSub ? `${i.flavor} · ${i.flavorSub}` : i.flavor}</div>
          ${i.isUpsell ? `<span class="ci-deal-tag">Deal</span>` : (i.discounted ? `<span class="ci-deal-tag">-$5</span>` : "")}
          <div class="ci-qty">
            <button data-q="dec" data-key="${i.key}" aria-label="Decrease">−</button>
            <span>${i.qty}</span>
            <button data-q="inc" data-key="${i.key}" aria-label="Increase">+</button>
          </div>
        </div>
        <div class="ci-right">
          <div class="ci-price">$${(i.price * i.qty).toFixed(0)}</div>
          <button class="ci-remove" data-q="rm" data-key="${i.key}">Remove</button>
        </div>
      </div>
    `).join("");

  body.innerHTML = items + buildPackagingRowHTML() + buildUpsellHTML() + buildShipRowHTML();
  renderCartLines();
  renderCartNote();
  $("#checkoutBtn").disabled = cart.length === 0;
  const btn = $("#pickCountryBtn");
  if (btn) btn.addEventListener("click", openCountryPicker);

  const packSelect = $("#packagingSelect");
  if (packSelect) {
    packSelect.addEventListener("change", (e) => {
      const next = PACKAGING_OPTIONS.find(o => o.id === e.target.value);
      if (!next) return;
      packaging = next;
      savePackaging();
      renderCart();
    });
  }
}

function cartHasBulk() {
  const bulkIds = new Set(bulkProducts.map(p => p.id));
  return cart.some(i => bulkIds.has(i.id));
}

function buildPackagingRowHTML() {
  if (cart.length === 0) return "";
  // Bulk orders skip the disguised-packaging step — they ship in their own box.
  if (cartHasBulk()) return "";
  return `
    <div class="pack-row" aria-label="Packaging">
      <img class="pack-img" src="${packaging.img}" alt="${packaging.name}" />
      <div class="pack-info">
        <div class="pack-head">
          <span class="pack-name">Packaging</span>
          <span class="pack-price">Free</span>
        </div>
        <div class="pack-sub">Your order ships disguised inside</div>
        <div class="pack-select-wrap">
          <select class="pack-select" id="packagingSelect" aria-label="Choose packaging">
            ${PACKAGING_OPTIONS.map(o => `
              <option value="${o.id}" ${o.id === packaging.id ? "selected" : ""}>${o.name} [Filling Included]</option>
            `).join("")}
          </select>
          <svg class="pack-select-caret" viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 9l6 6 6-6"/></svg>
        </div>
      </div>
    </div>
  `;
}

function shippingCost() {
  if (cart.length === 0) return 0;
  // Bulk orders always ship free, regardless of qty.
  if (cartHasBulk()) return 0;
  const qty = cartCount();
  if (qty >= 2) return 0;
  return country === "United States" ? 5 : 10;
}
function qualifiesForFreeShipping() { return cartHasBulk() || cartCount() >= 2; }

function renderCartLines() {
  const lines = $("#cartLines");
  if (!lines) return;
  const subtotal = cartSubtotal();
  const ship = shippingCost();
  const total = subtotal + ship;
  const shipLabel = cart.length === 0
    ? "\u2014"
    : (!country
        ? "\u2014"
        : (ship === 0 ? "Free" : `$${ship}`));
  const shipCls = (ship === 0 && country && cart.length > 0) ? "free" : "";
  lines.innerHTML = `
    <div class="cart-line">
      <span>Subtotal</span>
      <span>$${subtotal.toFixed(0)}</span>
    </div>
    <div class="cart-line">
      <span>Shipping</span>
      <span class="${shipCls}">${shipLabel}</span>
    </div>
    <div class="cart-line cart-line-total">
      <span>Total</span>
      <span>$${total.toFixed(0)}</span>
    </div>
  `;
}

function renderCartNote() {
  const note = $("#cartNote");
  if (!note) return;
  const qty = cartCount();
  if (qty === 0) {
    note.textContent = "Free shipping on 2+ items";
    note.className = "cart-note";
  } else if (cartHasBulk()) {
    // Bulk orders qualify for free shipping on their own — no quantity nudge needed.
    note.textContent = "\u2713 Free shipping unlocked";
    note.className = "cart-note unlocked";
  } else if (qty === 1) {
    note.textContent = "Add 1 more item for free shipping";
    note.className = "cart-note nudge";
  } else {
    note.textContent = "\u2713 Free shipping unlocked";
    note.className = "cart-note unlocked";
  }
}

function getUpsellProduct() {
  const inCart = new Set(cart.map(i => i.id));
  // Most recently viewed that isn't already in the cart
  const fromViewed = viewed
    .map(id => products.find(p => p.id === id))
    .find(p => p && !inCart.has(p.id));
  if (fromViewed) return fromViewed;
  // Fallback: any product not in cart (so there's always an "any other" option)
  return products.find(p => !inCart.has(p.id)) || null;
}

function buildUpsellHTML() {
  if (cart.length === 0) return "";
  if (hasUpsellActive()) return ""; // Deal can only be used once per cart
  if (cartHasBulk()) return "";     // Bulk orders are excluded from the $15 add-on
  const p = getUpsellProduct();
  if (!p) return "";
  const savings = Math.round((1 - UPSELL_PRICE / p.price) * 100);
  const t = dealRemaining();
  return `
    <div class="upsell">
      <div class="upsell-head">
        <div class="upsell-head-left">
          <span class="upsell-title">Add to your order</span>
          <span class="upsell-timer" aria-label="Offer countdown">
            <span class="upsell-timer-dot"></span>
            Ends in
            <b id="uh">${pad2(t.h)}</b>h
            <b id="um">${pad2(t.m)}</b>m
            <b id="us">${pad2(t.s)}</b>s
          </span>
        </div>
        <span class="upsell-save">Save ${savings}%</span>
      </div>
      <div class="upsell-item">
        <img src="${p.img}" alt="${p.name}" />
        <div class="us-info">
          <div class="us-name">${p.name}</div>
          <div class="us-meta">
            <span class="us-strike">$${p.price}</span>
            <span class="us-price">$${UPSELL_PRICE}</span>
          </div>
          <div class="us-select-wrap">
            <select class="us-select" id="usFlavor" aria-label="Choose option">
              ${p.flavors.map(f => {
                const suffix = f.status === "out" ? " — Sold Out" : f.status === "low" ? " — Few Left" : "";
                const label  = f.sub ? `${f.name} — ${f.sub}` : f.name;
                return `<option value="${f.name}" ${f.status === "out" ? "disabled" : ""}>${label}${suffix}</option>`;
              }).join("")}
            </select>
            <svg class="us-select-caret" viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 9l6 6 6-6"/></svg>
          </div>
        </div>
        <button class="us-add" data-upsell="${p.id}" aria-label="Add ${p.name}">
          <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M12 5v14M5 12h14"/></svg>
          <span>Add</span>
        </button>
      </div>
    </div>
  `;
}

function addUpsell(productId) {
  // Deal is one-per-cart
  if (hasUpsellActive()) { toast("Deal already applied"); return; }
  // Must have at least one full-price item to stack the deal on
  if (nonUpsellItemCount() === 0) { toast("Add an item first"); return; }
  // Bulk orders are excluded from the $15 add-on
  if (cartHasBulk()) { toast("Deal not available with bulk orders"); return; }
  // The deal product must come from the regular catalog — never a bulk SKU.
  const product = products.find(p => p.id === productId);
  if (!product) return;
  const bulkIds = new Set(bulkProducts.map(b => b.id));
  if (bulkIds.has(productId)) return;
  const select = $("#usFlavor");
  const chosenName = select?.value || (product.flavors.find(f => f.status !== "out") || product.flavors[0]).name;
  const chosen = product.flavors.find(f => f.name === chosenName) || product.flavors[0];
  if (chosen.status === "out") { toast("Pick an available flavor"); return; }

  const key = `${product.id}::${chosen.name}::upsell`;
  cart.push({
    key,
    id: product.id,
    name: product.name,
    flavor: chosen.name,
    flavorSub: chosen.sub,
    price: UPSELL_PRICE,
    img: product.img,
    qty: 1,
    isUpsell: true
  });
  saveCart();
  updateCartCount();
  renderCart();
  toast(`Deal added: ${product.name} — ${chosen.name}`);
}

$("#cartBody").addEventListener("click", (e) => {
  const upsell = e.target.closest("[data-upsell]");
  if (upsell) { addUpsell(upsell.dataset.upsell); return; }
  const btn = e.target.closest("[data-q]");
  if (!btn) return;
  const key = btn.dataset.key;
  if (btn.dataset.q === "inc") updateQty(key, 1);
  if (btn.dataset.q === "dec") updateQty(key, -1);
  if (btn.dataset.q === "rm")  removeItem(key);
});

$("#checkoutBtn").addEventListener("click", () => {
  if (cart.length === 0) return;
  if (!country) { openCountryPicker(); return; }
  const summary = buildOrderSummary();
  copyToClipboard(summary);
  openOrderCopied(summary);
});

// ---------- Order ID + summary ----------
function generateOrderId() {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"; // no 0/O/1/I to keep it readable
  let id = "";
  for (let i = 0; i < 6; i++) id += chars[Math.floor(Math.random() * chars.length)];
  return `WWYART-${id}`;
}

function padRight(s, n) { s = String(s); return s.length >= n ? s : s + " ".repeat(n - s.length); }
function padLeft(s, n)  { s = String(s); return s.length >= n ? s : " ".repeat(n - s.length) + s; }

function buildOrderSummary() {
  const orderId = generateOrderId();
  const now = new Date();
  const date = now.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
  const time = now.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", hour12: false });
  const eta  = formatEta(country);
  const etaDays = etaLabel(country);

  const width = 38;
  const divider = "\u2500".repeat(width);
  const lines = [];

  lines.push("```");
  lines.push("WWYART \u2014 ORDER SUMMARY");
  lines.push(divider);
  lines.push(`Order ID  :  ${orderId}`);
  lines.push(`Date      :  ${date}, ${time}`);
  lines.push(`Ships to  :  ${country}`);
  lines.push(`ETA       :  ${eta}  \u00b7  ${etaDays}`);
  lines.push("");
  lines.push("ITEMS");
  lines.push(divider);

  for (const i of cart) {
    const qty = `${i.qty}\u00d7`;
    const tag = i.isUpsell ? "  \u00b7 DEAL" : (i.discounted ? "  \u00b7 -$5" : "");
    const titleLine = `${padRight(qty, 4)}${i.name}${tag}`;
    lines.push(titleLine);
    const flavor = i.flavorSub ? `${i.flavor}` : i.flavor;
    const priceStr = `$${(i.price * i.qty).toFixed(0)}`;
    const dots = Math.max(2, width - (4 + flavor.length + priceStr.length));
    lines.push(`    ${flavor}${" ".repeat(dots)}${priceStr}`);
  }

  // Packaging line — free, just for the packer to know what to disguise the order as.
  // Bulk orders ship as-is, so skip the packaging line entirely.
  if (!cartHasBulk()) {
    const packTitle = `${padRight("1\u00d7", 4)}Packaging`;
    lines.push(packTitle);
    const packLabel = packaging.name;
    const packPrice = "FREE";
    const packDots = Math.max(2, width - (4 + packLabel.length + packPrice.length));
    lines.push(`    ${packLabel}${" ".repeat(packDots)}${packPrice}`);
  }

  const sub = cartSubtotal();
  const ship = shippingCost();
  const total = sub + ship;
  const subStr   = `$${sub.toFixed(0)}`;
  const shipStr  = (ship === 0 && cart.length > 0) ? "FREE" : `$${ship}`;
  const totalStr = `$${total.toFixed(0)}`;

  lines.push(divider);
  const row = (label, value) => {
    const dots = Math.max(2, width - label.length - value.length);
    return `${label}${" ".repeat(dots)}${value}`;
  };
  lines.push(row("Subtotal", subStr));
  lines.push(row("Shipping", shipStr));
  lines.push(divider);
  lines.push(row("TOTAL", totalStr));
  lines.push("```");

  return lines.join("\n");
}

function copyToClipboard(text) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).catch(() => fallbackCopy(text));
  } else {
    fallbackCopy(text);
  }
}
function fallbackCopy(text) {
  const ta = document.createElement("textarea");
  ta.value = text;
  ta.style.position = "fixed";
  ta.style.opacity = "0";
  document.body.appendChild(ta);
  ta.select();
  try { document.execCommand("copy"); } catch {}
  document.body.removeChild(ta);
}

// ---------- Order copied modal ----------
// Major payment brands shown with mini icons. The rest are summarized with "+ more".
const PAYMENT_METHODS = [
  {
    name: "Visa",
    svg: `<svg viewBox="0 0 38 24" width="38" height="24" aria-label="Visa"><rect width="38" height="24" rx="4" fill="#fff"/><text x="19" y="16.5" text-anchor="middle" font-family="Inter, Arial, sans-serif" font-weight="800" font-size="11" fill="#1a1f71" letter-spacing=".5">VISA</text></svg>`
  },
  {
    name: "Mastercard",
    svg: `<svg viewBox="0 0 38 24" width="38" height="24" aria-label="Mastercard"><rect width="38" height="24" rx="4" fill="#fff"/><circle cx="15" cy="12" r="6.2" fill="#eb001b"/><circle cx="23" cy="12" r="6.2" fill="#f79e1b"/><path d="M19 7.6a6.2 6.2 0 0 0 0 8.8 6.2 6.2 0 0 0 0-8.8Z" fill="#ff5f00"/></svg>`
  },
  {
    name: "Apple Pay",
    svg: `<svg viewBox="0 0 38 24" width="38" height="24" aria-label="Apple Pay"><rect width="38" height="24" rx="4" fill="#000" stroke="#2a2a2a"/><path d="M11.5 9.4c.4-.5.6-1.1.5-1.7-.5 0-1.1.3-1.5.8-.4.4-.7 1-.6 1.6.6 0 1.2-.3 1.6-.7Zm.5.8c-.8 0-1.5.5-1.9.5s-1-.5-1.7-.5c-.9 0-1.7.5-2.1 1.3-.9 1.6-.2 3.9.7 5.2.4.6.9 1.3 1.6 1.3.6 0 .9-.4 1.7-.4s1 .4 1.7.4 1.2-.6 1.6-1.3c.5-.7.7-1.4.7-1.4 0 0-1.4-.5-1.4-2.1 0-1.3 1-1.9 1.1-2-.6-.9-1.6-1-2-1Z" fill="#fff"/><text x="24" y="15.7" text-anchor="middle" font-family="-apple-system, Inter, Arial, sans-serif" font-weight="600" font-size="8" fill="#fff">Pay</text></svg>`
  },
  {
    name: "Google Pay",
    svg: `<svg viewBox="0 0 38 24" width="38" height="24" aria-label="Google Pay"><rect width="38" height="24" rx="4" fill="#fff"/><path d="M11.6 12c0-.4 0-.7-.1-1H8.2v1.9h1.9c-.1.5-.4.9-.8 1.2v1h1.3c.7-.7 1-1.7 1-2.7Z" fill="#4285f4"/><path d="M8.2 15.4c.7 0 1.4-.2 1.8-.6l-1.3-1c-.2.2-.6.3-1 .3-.8 0-1.5-.5-1.7-1.2H4.7v.9c.5 1 1.4 1.6 2.5 1.6Z" fill="#34a853"/><path d="M5.6 12.9c-.1-.2-.1-.4-.1-.6s0-.4.1-.6V11H4.7c-.2.4-.3.8-.3 1.3s.1.9.3 1.3l1-.7Z" fill="#fbbc04"/><path d="M8.2 10.7c.4 0 .8.1 1.1.4l.9-.9c-.5-.5-1.2-.8-2-.8-1.1 0-2 .6-2.5 1.6l1 .8c.3-.7 1-1.1 1.5-1.1Z" fill="#ea4335"/><text x="23" y="15.7" text-anchor="middle" font-family="Inter, Arial, sans-serif" font-weight="500" font-size="7" fill="#3c4043">Pay</text></svg>`
  },
  {
    name: "PayPal",
    svg: `<svg viewBox="0 0 38 24" width="38" height="24" aria-label="PayPal"><rect width="38" height="24" rx="4" fill="#fff"/><text x="19" y="16.5" text-anchor="middle" font-family="Inter, Arial, sans-serif" font-weight="800" font-size="9.5" letter-spacing=".2"><tspan fill="#003087">Pay</tspan><tspan fill="#009cde">Pal</tspan></text></svg>`
  },
  {
    name: "Bitcoin",
    svg: `<svg viewBox="0 0 38 24" width="38" height="24" aria-label="Bitcoin"><rect width="38" height="24" rx="4" fill="#000" stroke="#2a2a2a"/><circle cx="19" cy="12" r="6.5" fill="#f7931a"/><text x="19" y="15.4" text-anchor="middle" font-family="Inter, Arial, sans-serif" font-weight="800" font-size="9" fill="#fff">₿</text></svg>`
  }
];

function openOrderCopied(summary) {
  const inner = $("#orderInner");
  inner.innerHTML = `
    <div class="modal-head">
      <span class="modal-title">Order Copied</span>
      <button class="icon-btn" data-close aria-label="Close">
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M5 5l14 14M19 5L5 19"/></svg>
      </button>
    </div>
    <div class="order-body">
      <div class="check-ring" aria-hidden="true">
        <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12l5 5L20 7"/></svg>
      </div>
      <h3 class="order-title">Your order is copied</h3>
      <p class="order-sub">Send it to us on Telegram and we’ll take it from here.</p>

      <ol class="order-rail" aria-label="Next steps">
        <li class="order-rail-step done">
          <span class="order-rail-bubble" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12l5 5L20 7"/></svg>
          </span>
          <span class="order-rail-label">Copied</span>
        </li>
        <li class="order-rail-step active">
          <span class="order-rail-bubble" aria-hidden="true">2</span>
          <span class="order-rail-label">Open Telegram</span>
        </li>
        <li class="order-rail-step">
          <span class="order-rail-bubble" aria-hidden="true">3</span>
          <span class="order-rail-label">Paste &amp; send</span>
        </li>
      </ol>

      <a class="tg-btn order-tg" href="https://t.me/dhdhdiebfbwid" target="_blank" rel="noopener">
        <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor"><path d="M9.78 16.37 9.6 20.1c.26 0 .38-.11.52-.24l2.5-2.38 5.18 3.79c.95.52 1.63.25 1.88-.88l3.41-15.96c.33-1.41-.5-1.96-1.43-1.62L1.94 9.53c-1.38.55-1.36 1.32-.24 1.67l5.08 1.58 11.8-7.43c.56-.34 1.06-.15.65.2L9.78 16.37Z"/></svg>
        <span>Open Telegram Chat</span>
      </a>

      <p class="order-hint">Once it’s open, just paste your order in the chat and hit send.</p>

      <details class="order-preview">
        <summary>Show order preview</summary>
        <pre class="order-pre" id="orderPre"></pre>
        <button class="btn order-recopy" id="orderRecopy"><span class="rainbow-text">Copy</span></button>
      </details>

      <div class="pay-section">
        <div class="pay-title">We accept</div>
        <div class="pay-grid">
          ${PAYMENT_METHODS.map(m => `<span class="pay-icon" title="${m.name}">${m.svg}</span>`).join("")}
          <span class="pay-more">+ more</span>
        </div>
        <div class="pay-foot">Crypto, gift cards, bank transfers, and other local methods accepted — just ask.</div>
      </div>
    </div>
  `;
  // Plain text preview (strip the ``` wrappers)
  const preview = summary.replace(/^```\n|\n```$/g, "");
  $("#orderPre").textContent = preview;
  $("#orderRecopy").addEventListener("click", () => {
    copyToClipboard(summary);
    toast("Copied again");
  });
  openModal($("#orderModal"));
}

// ---------- Shipping ETA ----------
function etaDaysForCountry(c) {
  return (c === "United States") ? [2, 4] : [5, 7];
}
function formatEta(c) {
  if (!c) return "";
  const [minD, maxD] = etaDaysForCountry(c);
  const now = new Date();
  const start = new Date(now); start.setDate(now.getDate() + minD);
  const end   = new Date(now); end.setDate(now.getDate() + maxD);
  const sameMonth = start.getMonth() === end.getMonth() && start.getFullYear() === end.getFullYear();
  const fmt = (d, opts) => d.toLocaleDateString("en-US", opts);
  if (sameMonth) {
    return `${fmt(start, { month: "short" })} ${start.getDate()}\u2013${end.getDate()}`;
  }
  return `${fmt(start, { month: "short", day: "numeric" })} \u2013 ${fmt(end, { month: "short", day: "numeric" })}`;
}
function etaLabel(c) {
  const [minD, maxD] = etaDaysForCountry(c);
  return `${minD}\u2013${maxD} days`;
}

// ---------- Cart ship row ----------
function buildShipRowHTML() {
  if (cart.length === 0) return "";
  if (!country) {
    return `
      <button class="ship-row ship-empty" id="pickCountryBtn">
        <div class="ship-main">
          <span class="ship-label">Shipping to</span>
          <span class="ship-value">Choose destination</span>
        </div>
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M9 6l6 6-6 6"/></svg>
      </button>
    `;
  }
  return `
    <div class="ship-row">
      <div class="ship-main">
        <span class="ship-label">Ships to</span>
        <span class="ship-value">${country}</span>
      </div>
      <button class="ship-change" id="pickCountryBtn">Change</button>
      <div class="ship-eta">
        <span class="ship-eta-date">Arrives ${formatEta(country)}</span>
        <span class="ship-eta-sub">${etaLabel(country)}</span>
      </div>
    </div>
  `;
}

// ==========================================================
// COUNTRY PICKER
// ==========================================================
function openCountryPicker() {
  renderCountryPickerStep("pick");
  openModal($("#countryModal"));
}

function renderCountryPickerStep(step, selectedCountry) {
  const inner = $("#countryInner");
  if (step === "pick") {
    inner.innerHTML = `
      <div class="modal-head">
        <span class="modal-title">Shipping</span>
        <button class="icon-btn" data-close aria-label="Close">
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M5 5l14 14M19 5L5 19"/></svg>
        </button>
      </div>
      <div class="country-body">
        <h3 class="country-title">Let's make sure we can ship to you</h3>
        <p class="country-sub">Pick your country to see delivery estimates.</p>
        <div class="country-search">
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>
          <input id="countryInput" type="text" placeholder="Search country" autocomplete="off" />
        </div>
        <ul class="country-list" id="countryList"></ul>
      </div>
    `;
    const input = $("#countryInput");
    const list  = $("#countryList");
    const renderList = (q) => {
      const needle = q.trim().toLowerCase();
      const results = needle
        ? COUNTRIES.filter(c => c.toLowerCase().includes(needle))
        : COUNTRIES;
      if (results.length === 0) {
        list.innerHTML = `<li class="country-empty">No country matches "${q}".</li>`;
        return;
      }
      list.innerHTML = results.map(c => `<li class="country-item" data-country="${c}">${c}</li>`).join("");
    };
    renderList("");
    setTimeout(() => input.focus(), 150);
    input.addEventListener("input", (e) => renderList(e.target.value));
    list.addEventListener("click", (e) => {
      const li = e.target.closest(".country-item");
      if (!li) return;
      const chosen = li.dataset.country;
      country = chosen;
      localStorage.setItem(COUNTRY_KEY, chosen);
      renderCountryPickerStep("confirm", chosen);
      renderCart(); // update ship row in background
    });
  } else if (step === "confirm") {
    const eta = formatEta(selectedCountry);
    const sub = etaLabel(selectedCountry);
    inner.innerHTML = `
      <div class="modal-head">
        <span class="modal-title">Shipping</span>
        <button class="icon-btn" data-close aria-label="Close">
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M5 5l14 14M19 5L5 19"/></svg>
        </button>
      </div>
      <div class="country-body country-confirm">
        <div class="check-ring" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12l5 5L20 7"/></svg>
        </div>
        <h3 class="country-title">You're good to shop</h3>
        <p class="country-sub">We ship to <strong>${selectedCountry}</strong>.</p>
        <div class="eta-card">
          <div class="eta-card-label">Estimated arrival</div>
          <div class="eta-card-date">${eta}</div>
          <div class="eta-card-sub">${sub}</div>
        </div>
        <button class="btn full primary" data-close>Continue Shopping</button>
      </div>
    `;
  }
}

// ==========================================================
// MODAL helpers
// ==========================================================
function openModal(modal) {
  modal.hidden = false;
  overlay.hidden = false;
  requestAnimationFrame(() => {
    modal.classList.add("show");
    overlay.classList.add("show");
  });
  document.body.classList.add("lock");
}

// ---------- DETAILS MODAL ----------
function openDetails(product) {
  markViewed(product.id);

  const inHandInfo = "Most sellers list product they don't actually have yet. You pay first, they order from a supplier, and you wait weeks (sometimes months) for it to show up — or it never does. Everything we sell is already physically in hand and ready. Pay and it's packed and out the door the next business day.";

  const badges = [
    {
      label: product.sub,
      svg: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 2.5c3 4 5 6.5 5 10a5 5 0 0 1-10 0c0-3.5 2-6 5-10Z"/></svg>`
    },
    {
      label: "Discreet packaging",
      svg: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 7l9-4 9 4v10l-9 4-9-4V7Z"/><path d="M3 7l9 4 9-4"/><path d="M12 11v10"/></svg>`
    },
    {
      label: "In hand — not a pre-order",
      svg: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M20 6 9 17l-5-5"/></svg>`,
      info: inHandInfo
    },
    {
      label: "Same-day shipping",
      svg: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 7h11v10H3zM14 10h4l3 3v4h-7z"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="18" r="2"/></svg>`
    }
  ];

  const infoBtn = (text) => `
    <button class="pd-badge-info" type="button" aria-label="More info" data-info="${text.replace(/"/g, "&quot;")}">
      <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M12 11v5"/><circle cx="12" cy="8" r="0.9" fill="currentColor"/></svg>
      <span class="pd-badge-tip" role="tooltip">${text}</span>
    </button>
  `;

  const badgesHtml = `
    <div class="pd-badges">
      ${badges.map(b => `
        <div class="pd-badge">
          <span class="pd-badge-icon">${b.svg}</span>
          <span class="pd-badge-label">${b.label}</span>
          ${b.info ? infoBtn(b.info) : ""}
        </div>
      `).join("")}
    </div>
  `;

  $("#detailsInner").innerHTML = `
    <div class="modal-head">
      <span class="modal-title">${product.name}</span>
      <button class="icon-btn" data-close aria-label="Close">
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M5 5l14 14M19 5L5 19"/></svg>
      </button>
    </div>
    <div class="pd-body">
      ${badgesHtml}

      <div class="pd-note">
        <div class="pd-note-row">
          <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M3 7h13l5 5v5h-2"/><path d="M3 7v10h2"/><circle cx="7" cy="17" r="2"/><circle cx="17" cy="17" r="2"/></svg>
          <span>Tracking number is provided once it ships out.</span>
        </div>
        <div class="pd-note-row">
          <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden="true"><path d="M9.78 16.37 9.6 20.1c.26 0 .38-.11.52-.24l2.5-2.38 5.18 3.79c.95.52 1.63.25 1.88-.88l3.41-15.96c.33-1.41-.5-1.96-1.43-1.62L1.94 9.53c-1.38.55-1.36 1.32-.24 1.67l5.08 1.58 11.8-7.43c.56-.34 1.06-.15.65.2L9.78 16.37Z"/></svg>
          <span>Need help? Message us on Telegram — <a class="pd-note-link" href="https://t.me/dhdhdiebfbwid" target="_blank" rel="noopener">t.me/v_xyx</a>. Always online, always ready to help.</span>
        </div>
      </div>
    </div>
  `;

  // Toggle tooltip on tap/click (hover handled by CSS)
  $("#detailsInner").querySelectorAll(".pd-badge-info").forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const wasOpen = btn.classList.contains("open");
      $("#detailsInner").querySelectorAll(".pd-badge-info.open").forEach(b => b.classList.remove("open"));
      if (!wasOpen) btn.classList.add("open");
    });
  });
  // Click anywhere else inside modal closes an open tooltip
  $("#detailsInner").addEventListener("click", (e) => {
    if (!e.target.closest(".pd-badge-info")) {
      $("#detailsInner").querySelectorAll(".pd-badge-info.open").forEach(b => b.classList.remove("open"));
    }
  });

  openModal($("#detailsModal"));
}

// ---------- FLAVORS MODAL ----------
function openFlavors(product) {
  markViewed(product.id);
  // Default to the first in-stock flavor
  let selected = product.flavors.find(f => f.status !== "out") || product.flavors[0];
  const render = () => {
    $("#flavorInner").innerHTML = `
      <div class="modal-head">
        <span class="modal-title">${product.name} — Flavors</span>
        <button class="icon-btn" data-close aria-label="Close">
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M5 5l14 14M19 5L5 19"/></svg>
        </button>
      </div>
      <div class="pd-body flavor-body">
        <div class="flavor-grid" id="fmFlavors">
          ${product.flavors.map(f => {
            const cls = [
              "flavor-chip",
              f.name === selected.name ? "selected" : "",
              f.status === "out" ? "sold-out" : "",
              f.status === "low" ? "low-stock" : ""
            ].filter(Boolean).join(" ");
            const pill = f.status === "out"
              ? `<span class="fc-pill out">Sold Out</span>`
              : f.status === "low"
                ? `<span class="fc-pill low">Few Left</span>`
                : "";
            return `
              <button class="${cls}" data-flavor="${f.name}" ${f.status === "out" ? "disabled" : ""}>
                <div class="fc-head">
                  <div class="fc-name">${f.name}</div>
                  ${pill}
                </div>
                ${f.sub ? `<div class="fc-sub">${f.sub}</div>` : ""}
              </button>
            `;
          }).join("")}
        </div>
      </div>
      <div class="flavor-actions">
        <button class="btn full primary" id="fmAdd" ${selected.status === "out" ? "disabled" : ""}>Add to Cart — $${product.price}</button>
      </div>
    `;
    $("#fmFlavors").addEventListener("click", (e) => {
      const chip = e.target.closest(".flavor-chip");
      if (!chip || chip.disabled) return;
      const next = product.flavors.find(f => f.name === chip.dataset.flavor);
      if (!next || next.status === "out") return;
      selected = next;
      render();
    });
    $("#fmAdd").addEventListener("click", () => {
      if (selected.status === "out") return;
      addToCart(product, selected);
      closeDrawers();
    });
  };
  render();
  openModal($("#flavorModal"));
}

// ==========================================================
// NEWSLETTER
// ==========================================================
$("#newsletterForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const val = $("#nlEmail").value.trim();
  const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
  if (!ok) { toast("Enter a valid email"); return; }
  $("#nlEmail").value = "";
  toast("You're on the list.");
});

// ==========================================================
// MARQUEE
// ==========================================================
const track = $("#marqueeTrack");

function buildMarquee(viewers) {
  const items = [
    `<span class="marquee-item"><span class="live-dot"></span>${viewers} live viewers</span>`,
    `<span class="marquee-item"><span class="dot"></span>1,000+ happy customers</span>`,
    `<span class="marquee-item"><span class="dot"></span>Rated 4.98/5 ★★★★★</span>`,
    `<span class="marquee-item"><span class="dot"></span>Tracking included on every order</span>`
  ];
  return items.join("") + items.join(""); // duplicate for seamless loop at -50%
}

let viewers = 34;
const MIN_V = 20, MAX_V = 59;

function updateMarquee() { track.innerHTML = buildMarquee(viewers.toLocaleString()); }

// Realistic irregular ticker — small changes (±1–2 usually), occasional bigger swing,
// scheduled at randomized intervals so it feels like real traffic coming and going.
function scheduleViewerTick() {
  // Most updates feel calm (3–10s), with occasional bursts (1–2s) and lulls (10–18s)
  const r = Math.random();
  let delay;
  if (r < 0.15)      delay = 1000 + Math.random() * 1200;   // burst
  else if (r < 0.75) delay = 3000 + Math.random() * 7000;   // normal
  else               delay = 10000 + Math.random() * 8000;  // lull

  setTimeout(() => {
    // Usually -2 to +2, sometimes slightly bigger
    let delta = Math.round((Math.random() - 0.5) * 4);
    if (Math.random() < 0.08) delta += Math.round((Math.random() - 0.5) * 6);
    // Occasionally stay flat
    if (Math.random() < 0.18) delta = 0;

    viewers += delta;
    if (viewers < MIN_V) viewers = MIN_V + Math.floor(Math.random() * 3);
    if (viewers > MAX_V) viewers = MAX_V - Math.floor(Math.random() * 4);
    updateMarquee();
    scheduleViewerTick();
  }, delay);
}

// ==========================================================
// DEAL TIMER — ~2-day countdown, seeded with a non-fresh offset and
// persisted per-device so the same end time follows the user across
// reloads, tab closes, and revisits (never resets to a clean number).
// ==========================================================
const DEAL_END_KEY      = "puffed-deal-end-v3";
const DEAL_DISMISS_KEY  = "puffed-deal-dismissed-v3";
const DEAL_MIN_MS       = 10 * 60 * 60 * 1000;       // floor: ~10 hours left when first seeded
const DEAL_MAX_MS       = 2 * 24 * 60 * 60 * 1000;   // ceiling: 2 days
const pad2 = (n) => String(n).padStart(2, "0");

let dealEndTime = 0;

function ensureDealEndTime() {
  dealEndTime = parseInt(localStorage.getItem(DEAL_END_KEY) || "0", 10);
  // Only set on first visit. Never reset after expiry — it just stops at 0,
  // so a user who comes back later sees the timer at 00d 00h 00m 00s rather
  // than a brand-new 2-day countdown.
  if (!dealEndTime) {
    // Random starting point inside the 2-day window so the timer looks
    // organic (e.g. "1d 17h 43m 09s" or "0d 21h 06m 38s") instead of an
    // obviously fresh "02d 00h 00m 00s".
    const span = DEAL_MAX_MS - DEAL_MIN_MS;
    const offset = DEAL_MIN_MS + Math.floor(Math.random() * span);
    // Add a few stray seconds so the seconds digit isn't suspiciously round.
    const jitterSec = Math.floor(Math.random() * 60) * 1000;
    dealEndTime = Date.now() + offset + jitterSec;
    localStorage.setItem(DEAL_END_KEY, String(dealEndTime));
  }
}

function dealRemaining() {
  const diff = Math.max(0, dealEndTime - Date.now());
  return {
    diff,
    d: Math.floor(diff / 86400000),
    h: Math.floor((diff % 86400000) / 3600000),
    m: Math.floor((diff % 3600000) / 60000),
    s: Math.floor((diff % 60000) / 1000)
  };
}

function updateAllDealTimers() {
  const t = dealRemaining();
  // Header boxes
  const dd = $("#dd"), dh = $("#dh"), dm = $("#dm"), ds = $("#ds");
  if (dd) dd.textContent = pad2(t.d);
  if (dh) dh.textContent = pad2(t.h);
  if (dm) dm.textContent = pad2(t.m);
  if (ds) ds.textContent = pad2(t.s);
  // Upsell timer (hours roll up to include days for that display)
  const uh = $("#uh"), um = $("#um"), us = $("#us");
  if (uh) uh.textContent = pad2(t.d * 24 + t.h);
  if (um) um.textContent = pad2(t.m);
  if (us) us.textContent = pad2(t.s);
}

function initDealBanner() {
  ensureDealEndTime();

  const banner = $("#dealBanner");
  // Even if banner is dismissed, the timer must still run for the upsell
  setInterval(updateAllDealTimers, 1000);
  updateAllDealTimers();

  if (!banner) return;

  const dismissedUntil = parseInt(localStorage.getItem(DEAL_DISMISS_KEY) || "0", 10);
  if (dismissedUntil && Date.now() < dismissedUntil) {
    banner.remove();
    return;
  }

  $("#dealClose").addEventListener("click", () => {
    banner.classList.add("out");
    localStorage.setItem(DEAL_DISMISS_KEY, String(dealEndTime));
    setTimeout(() => banner.remove(), 280);
  });
}

// ==========================================================
// TELEGRAM GATE (one-time per device)
// ==========================================================
const TG_KEY = "haze-tg-seen-v1";

function initTelegramGate() {
  if (localStorage.getItem(TG_KEY)) return;

  const gate    = $("#tgGate");
  const okBtn   = $("#tgOk");
  const label   = $("#tgLabel");
  const progress = $("#tgProgress");

  gate.hidden = false;
  document.body.classList.add("lock");
  requestAnimationFrame(() => gate.classList.add("show"));

  // Kick off progress bar animation
  requestAnimationFrame(() => okBtn.classList.add("counting"));

  let remaining = 5;
  label.textContent = `Continue in ${remaining}`;
  const tick = setInterval(() => {
    remaining -= 1;
    if (remaining > 0) {
      label.textContent = `Continue in ${remaining}`;
    } else {
      clearInterval(tick);
      label.textContent = "I Understand";
      okBtn.disabled = false;
    }
  }, 1000);

  okBtn.addEventListener("click", () => {
    if (okBtn.disabled) return;
    localStorage.setItem(TG_KEY, "1");
    gate.classList.remove("show");
    setTimeout(() => {
      gate.hidden = true;
      document.body.classList.remove("lock");
    }, 280);
  });
}

// ==========================================================
// PREVENT ZOOM (iOS Safari can ignore viewport restrictions)
// ==========================================================
["gesturestart", "gesturechange", "gestureend"].forEach(evt => {
  document.addEventListener(evt, (e) => e.preventDefault(), { passive: false });
});
let lastTouchEnd = 0;
document.addEventListener("touchend", (e) => {
  const now = Date.now();
  if (now - lastTouchEnd <= 350) e.preventDefault();
  lastTouchEnd = now;
}, { passive: false });
document.addEventListener("touchmove", (e) => {
  if ((e.touches && e.touches.length > 1) || (typeof e.scale === "number" && e.scale !== 1)) {
    e.preventDefault();
  }
}, { passive: false });

// ==========================================================
// INIT
// ==========================================================
renderGrid();
renderPlugGrid();
updateCartCount();
updateMarquee();
scheduleViewerTick();
initDealBanner();
initTelegramGate();
