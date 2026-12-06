/* ==========================================================================
   PizzaHouse – skripty
   1. Data o pizzách
   2. Košík (ukládání do localStorage)
   3. Nabídka – filtrování
   4. Detail pizzy – výpočet ceny, přidání do košíku
   5. Košík – výpis položek, souhrn, slevový kód
   6. Objednávka – validace formuláře a potvrzení
   ========================================================================== */

"use strict";

/* ---------- 1. Data o pizzách ---------- */
const PIZZAS = {
  margherita: {
    name: "Margherita",
    price: 169,
    weight: "650 g",
    kcal: "1 720 kcal",
    desc: "Královna všech pizz. Rajčatová omáčka z rajčat San Marzano, krémová mozzarella fior di latte, čerstvá bazalka a kapka extra panenského olivového oleje.",
    base: ["Rajčatová omáčka", "Mozzarella", "Bazalka", "Olivový olej"],
    tags: [["Bestseller", ""], ["Vegetariánská", "badge--green"]],
    allergens: "1 – lepek (pšenice), 7 – mléko."
  },
  salame: {
    name: "Salame",
    price: 199,
    weight: "700 g",
    kcal: "1 950 kcal",
    desc: "Klasika s italským salámem Milano. Jemně pikantní, voňavá a s oreganem z jižní Itálie.",
    base: ["Rajčatová omáčka", "Mozzarella", "Salám Milano", "Oregano"],
    tags: [["Masová", "badge--red"]],
    allergens: "1 – lepek (pšenice), 7 – mléko."
  },
  prosciutto: {
    name: "Prosciutto e funghi",
    price: 209,
    weight: "720 g",
    kcal: "1 880 kcal",
    desc: "Dušená šunka a žampiony na rajčatovém základu s mozzarellou. Pizza, která chutná všem.",
    base: ["Rajčatová omáčka", "Mozzarella", "Dušená šunka", "Žampiony"],
    tags: [["Masová", "badge--red"]],
    allergens: "1 – lepek (pšenice), 7 – mléko."
  },
  "quattro-formaggi": {
    name: "Quattro formaggi",
    price: 219,
    weight: "680 g",
    kcal: "2 100 kcal",
    desc: "Pro milovníky sýrů. Smetanový základ a čtyři druhy sýra – mozzarella, gorgonzola, parmazán a eidam.",
    base: ["Smetanový základ", "Mozzarella", "Gorgonzola", "Parmazán", "Eidam"],
    tags: [["Vegetariánská", "badge--green"]],
    allergens: "1 – lepek (pšenice), 7 – mléko."
  },
  hawai: {
    name: "Hawai",
    price: 199,
    weight: "720 g",
    kcal: "1 820 kcal",
    desc: "Sladkokyselá kombinace šťavnatého ananasu a dušené šunky. Někdo ji miluje, někdo nesnáší.",
    base: ["Rajčatová omáčka", "Mozzarella", "Dušená šunka", "Ananas"],
    tags: [["Masová", "badge--red"]],
    allergens: "1 – lepek (pšenice), 7 – mléko."
  },
  funghi: {
    name: "Funghi",
    price: 185,
    weight: "670 g",
    kcal: "1 690 kcal",
    desc: "Žampiony, mozzarella a česnekový olej. Jednoduchá pizza s výraznou vůní.",
    base: ["Rajčatová omáčka", "Mozzarella", "Žampiony", "Bazalka", "Česnekový olej"],
    tags: [["Vegetariánská", "badge--green"]],
    allergens: "1 – lepek (pšenice), 7 – mléko."
  },
  diavola: {
    name: "Diavola",
    price: 215,
    weight: "700 g",
    kcal: "1 980 kcal",
    desc: "Pikantní salám spianata a čerstvé chilli. Pro ty, kdo to mají rádi pořádně ostré.",
    base: ["Rajčatová omáčka", "Mozzarella", "Salám spianata", "Čerstvé chilli"],
    tags: [["Pálivá", "badge--red"], ["Masová", ""]],
    allergens: "1 – lepek (pšenice), 7 – mléko."
  },
  vegetariana: {
    name: "Vegetariana",
    price: 195,
    weight: "740 g",
    kcal: "1 640 kcal",
    desc: "Plná zeleniny: paprika, rajčata, červená cibule a černé olivy na rajčatovém základu.",
    base: ["Rajčatová omáčka", "Mozzarella", "Paprika", "Rajčata", "Červená cibule", "Olivy"],
    tags: [["Vegetariánská", "badge--green"]],
    allergens: "1 – lepek (pšenice), 7 – mléko."
  }
};

/* příplatek podle velikosti (cena 32 cm je základ) */
const SIZE_DIFF = { 26: -30, 32: 0, 40: 60 };
const FREE_DELIVERY_FROM = 300;
const DELIVERY_PRICE = 49;
const PROMO_CODE = "PIZZA20";
const PROMO_RATE = 0.2;

const formatPrice = (n) => n.toLocaleString("cs-CZ") + " Kč";

/* ---------- 2. Košík ---------- */
const CART_KEY = "pizzahouse-cart";

function loadCart() {
  try {
    return JSON.parse(localStorage.getItem(CART_KEY)) || [];
  } catch (e) {
    return [];
  }
}

function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  updateCartCount();
}

function updateCartCount() {
  const count = loadCart().reduce((sum, item) => sum + item.qty, 0);
  document.querySelectorAll("[data-cart-count]").forEach((el) => {
    el.textContent = count;
  });
}

function addToCart(newItem) {
  const cart = loadCart();
  /* stejná pizza se stejnými úpravami se jen přičte */
  const same = cart.find((item) => item.key === newItem.key);
  if (same) {
    same.qty = Math.min(same.qty + newItem.qty, 20);
  } else {
    cart.push(newItem);
  }
  saveCart(cart);
}

/* ---------- 3. Nabídka – filtrování ---------- */
function initFilter() {
  const buttons = document.querySelectorAll("[data-filter]");
  const items = document.querySelectorAll(".pizza-grid > li");
  const empty = document.querySelector(".filter-empty");
  if (!buttons.length) return;

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;
      let visible = 0;

      buttons.forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
      items.forEach((li) => {
        const show = filter === "vse" || li.dataset.category.split(" ").includes(filter);
        li.hidden = !show;
        if (show) visible++;
      });
      if (empty) empty.hidden = visible > 0;
    });
  });
}

/* ---------- 4. Detail pizzy ---------- */
function initDetail() {
  const form = document.getElementById("order-form");
  if (!form) return;

  const params = new URLSearchParams(window.location.search);
  const id = PIZZAS[params.get("pizza")] ? params.get("pizza") : "margherita";
  const pizza = PIZZAS[id];

  /* vyplnění stránky podle zvolené pizzy */
  document.title = "Pizza " + pizza.name + " | PizzaHouse";
  document.querySelectorAll("[data-pizza-name]").forEach((el) => {
    el.textContent = pizza.name;
  });
  const img = document.getElementById("pizza-img");
  img.src = "img/pizza-" + id + ".svg";
  img.alt = "Pizza " + pizza.name;
  document.getElementById("pizza-id").value = id;
  document.getElementById("pizza-desc").textContent = pizza.desc;
  document.getElementById("pizza-weight").textContent = pizza.weight;
  document.getElementById("pizza-kcal").textContent = pizza.kcal;
  document.getElementById("pizza-allergens").textContent = pizza.allergens;

  document.getElementById("pizza-tags").innerHTML = pizza.tags
    .map(([text, cls]) => `<li><span class="badge ${cls}">${text}</span></li>`)
    .join("");

  document.getElementById("base-list").innerHTML = pizza.base
    .map((ing, i) => `
      <div class="choice">
        <input type="checkbox" id="ing-${i}" name="zaklad" value="${ing}" checked>
        <label for="ing-${i}">${ing}</label>
      </div>`)
    .join("");

  document.querySelectorAll("[data-size-price]").forEach((el) => {
    el.textContent = formatPrice(pizza.price + SIZE_DIFF[el.dataset.sizePrice]);
  });

  const qtyInput = document.getElementById("mnozstvi");
  const totalEl = document.getElementById("total-price");
  const toast = document.getElementById("toast");

  function getQty() {
    const q = parseInt(qtyInput.value, 10);
    return Number.isNaN(q) ? 1 : Math.min(Math.max(q, 1), 20);
  }

  function unitPrice() {
    const size = form.querySelector('[name="velikost"]:checked').value;
    const extras = [...form.querySelectorAll('[name="navic"]:checked')]
      .reduce((sum, el) => sum + Number(el.dataset.price), 0);
    return pizza.price + SIZE_DIFF[size] + extras;
  }

  function updatePrice() {
    totalEl.textContent = formatPrice(unitPrice() * getQty());
  }

  form.addEventListener("change", updatePrice);
  qtyInput.addEventListener("input", updatePrice);
  qtyInput.addEventListener("blur", () => {
    qtyInput.value = getQty();
    updatePrice();
  });
  updatePrice();

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const size = form.querySelector('[name="velikost"]:checked').value;
    const removed = [...form.querySelectorAll('[name="zaklad"]:not(:checked)')].map((el) => el.value);
    const extras = [...form.querySelectorAll('[name="navic"]:checked')].map((el) => el.value);
    const note = form.poznamka.value.trim();

    addToCart({
      key: [id, size, removed.join(","), extras.join(","), note].join("|"),
      id,
      name: pizza.name,
      size,
      removed,
      extras,
      note,
      unit: unitPrice(),
      qty: getQty()
    });

    toast.hidden = false;
    clearTimeout(toast.timer);
    toast.timer = setTimeout(() => { toast.hidden = true; }, 6000);
  });
}

/* ---------- 5. Košík – výpis ---------- */
let promoActive = false;

function describeItem(item) {
  const parts = [item.size + " cm"];
  if (item.extras.length) parts.push("navíc: " + item.extras.join(", ").toLowerCase());
  if (item.removed.length) parts.push("bez: " + item.removed.join(", ").toLowerCase());
  if (item.note) parts.push("„" + item.note + "“");
  return parts.join(" · ");
}

function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}

function getTotals() {
  const cart = loadCart();
  const subtotal = cart.reduce((sum, item) => sum + item.unit * item.qty, 0);
  const discount = promoActive ? Math.round(subtotal * PROMO_RATE) : 0;
  const afterDiscount = subtotal - discount;
  const pickup = document.getElementById("dor-osobne").checked;
  const delivery = pickup || afterDiscount >= FREE_DELIVERY_FROM || subtotal === 0 ? 0 : DELIVERY_PRICE;
  return { subtotal, discount, delivery, total: afterDiscount + delivery };
}

function renderSummary() {
  const t = getTotals();
  document.getElementById("sum-subtotal").textContent = formatPrice(t.subtotal);
  document.getElementById("sum-discount-row").hidden = !promoActive;
  document.getElementById("sum-discount").textContent = "−" + formatPrice(t.discount);
  document.getElementById("sum-delivery").textContent = t.delivery ? formatPrice(t.delivery) : "Zdarma";
  document.getElementById("sum-total").textContent = formatPrice(t.total);
  document.getElementById("submit-total").textContent = formatPrice(t.total);
}

function renderCart() {
  const cart = loadCart();
  const body = document.getElementById("cart-body");
  const isEmpty = cart.length === 0;

  document.getElementById("cart-empty").hidden = !isEmpty;
  document.getElementById("cart-layout").hidden = isEmpty;

  body.innerHTML = cart.map((item, i) => `
    <tr>
      <td class="cart-item__img"><img src="img/pizza-${item.id}.svg" alt="" width="80" height="80"></td>
      <td>
        <span class="cart-item__name"><a href="detail.html?pizza=${item.id}">${escapeHtml(item.name)}</a></span>
        <span class="cart-item__extras">${escapeHtml(describeItem(item))}</span>
      </td>
      <td data-label="Cena/ks">${formatPrice(item.unit)}</td>
      <td data-label="Počet">
        <label class="visually-hidden" for="qty-${i}">Počet kusů – ${escapeHtml(item.name)}</label>
        <input class="qty" type="number" id="qty-${i}" data-index="${i}" value="${item.qty}" min="1" max="20">
      </td>
      <td data-label="Celkem"><strong>${formatPrice(item.unit * item.qty)}</strong></td>
      <td><button type="button" class="link-remove" data-remove="${i}">Odebrat<span class="visually-hidden"> ${escapeHtml(item.name)}</span></button></td>
    </tr>`).join("");

  renderSummary();
}

function initCart() {
  const body = document.getElementById("cart-body");
  if (!body) return;

  renderCart();

  body.addEventListener("change", (e) => {
    if (!e.target.matches(".qty")) return;
    const cart = loadCart();
    const q = Math.min(Math.max(parseInt(e.target.value, 10) || 1, 1), 20);
    cart[e.target.dataset.index].qty = q;
    saveCart(cart);
    renderCart();
  });

  body.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-remove]");
    if (!btn) return;
    const cart = loadCart();
    cart.splice(Number(btn.dataset.remove), 1);
    saveCart(cart);
    renderCart();
  });

  /* slevový kód */
  const promoForm = document.getElementById("promo-form");
  const promoMsg = document.getElementById("promo-msg");
  promoForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const code = promoForm.kupon.value.trim().toUpperCase();
    promoActive = code === PROMO_CODE;
    promoMsg.className = "promo-msg " + (promoActive ? "is-ok" : "is-error");
    promoMsg.textContent = promoActive
      ? "Sleva 20 % byla uplatněna."
      : code ? "Tento slevový kód neplatí." : "Zadejte slevový kód.";
    renderSummary();
  });

  initCheckout();
}

/* ---------- 6. Objednávka – validace a odeslání ---------- */
const MESSAGES = {
  jmeno: "Vyplňte jméno a příjmení (alespoň 3 znaky).",
  telefon: "Zadejte telefon ve tvaru +420 777 123 456.",
  email: "Zadejte platný e-mail, např. jan.novak@email.cz.",
  ulice: "Vyplňte ulici včetně čísla popisného.",
  mesto: "Vyplňte město.",
  psc: "PSČ musí mít 5 číslic, např. 530 02.",
  souhlas: "Bez souhlasu s podmínkami nelze objednávku odeslat."
};

function validateField(input) {
  const errorEl = document.getElementById(input.id + "-err");
  const valid = input.disabled || input.checkValidity();
  input.setAttribute("aria-invalid", String(!valid));
  if (errorEl) errorEl.textContent = valid ? "" : MESSAGES[input.id];
  return valid;
}

function initCheckout() {
  const form = document.getElementById("checkout");
  const address = document.getElementById("adresa");
  const formMsg = document.getElementById("form-msg");
  const fields = form.querySelectorAll("input[required]");

  /* při osobním odběru není adresa potřeba */
  form.querySelectorAll('[name="doruceni"]').forEach((radio) => {
    radio.addEventListener("change", () => {
      const pickup = document.getElementById("dor-osobne").checked;
      address.hidden = pickup;
      address.disabled = pickup;
      renderSummary();
    });
  });

  /* kontrola pole po opuštění, opravená chyba zmizí hned při psaní */
  fields.forEach((input) => {
    input.addEventListener("blur", () => validateField(input));
    input.addEventListener("input", () => {
      if (input.getAttribute("aria-invalid") === "true") validateField(input);
    });
    input.addEventListener("change", () => {
      if (input.type === "checkbox") validateField(input);
    });
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (loadCart().length === 0) {
      formMsg.textContent = "Košík je prázdný.";
      return;
    }

    let firstInvalid = null;
    fields.forEach((input) => {
      if (!validateField(input) && !firstInvalid) firstInvalid = input;
    });

    if (firstInvalid) {
      formMsg.textContent = "Objednávku nelze odeslat, opravte prosím zvýrazněná pole.";
      firstInvalid.focus();
      return;
    }
    formMsg.textContent = "";

    /* „odeslání“ – statický web nemá server, objednávku jen potvrdíme */
    const totals = getTotals();
    const pickup = document.getElementById("dor-osobne").checked;
    const orderNumber = "PH-" + Date.now().toString().slice(-6);

    document.getElementById("conf-number").textContent = orderNumber;
    document.getElementById("conf-name").textContent = form.jmeno.value.trim();
    document.getElementById("conf-email").textContent = form.email.value.trim();
    document.getElementById("conf-delivery").textContent = pickup
      ? "Osobní odběr, Třída Míru 123"
      : "Rozvoz: " + form.ulice.value.trim() + ", " + form.mesto.value.trim() + " (" + form.cas.value + ")";
    document.getElementById("conf-payment").textContent = form.platba.value;
    document.getElementById("conf-total").textContent = formatPrice(totals.total);

    saveCart([]);
    document.getElementById("cart-layout").hidden = true;
    document.getElementById("cart-empty").hidden = true;
    const steps = document.querySelectorAll(".steps li");
    steps[0].removeAttribute("aria-current");
    steps[1].setAttribute("aria-current", "step");

    const confirmation = document.getElementById("confirmation");
    confirmation.hidden = false;
    confirmation.scrollIntoView({ block: "start" });
  });
}

/* ---------- Spuštění ---------- */
document.addEventListener("DOMContentLoaded", () => {
  updateCartCount();
  initFilter();
  initDetail();
  initCart();
});
