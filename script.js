
const DATA = {
  suits: [
    { id: 101, n: "Classic Black Boski", p: 2250, c: "Black / Navy", t: "BESTSELLER", i: "https://www.kamaliakhaddar.info/cdn/shop/files/Untitleddesign_6.jpg?v=1761832812&width=500", d: "Timeless black Boski styling with a clean, refined silhouette." },
    { id: 102, n: "Royal Blue Boski", p: 2999, c: "Royal Blue", t: "LIMITED", i: "https://yousaffabric.com/wp-content/uploads/2026/07/royal-blue-wash-wear-summer-collection-for-men-819x1024.png", d: "A rich royal-blue statement piece for weddings and formal evenings." },
    { id: 103, n: "Navy Executive Suit", p: 3499, c: "Deep Navy", t: "NEW", i: "https://www.kamaliakhaddar.info/cdn/shop/files/Untitleddesign_2.jpg?v=1761832813&width=3840", d: "Sharp modern tailoring with a premium winter-ready finish." },
    { id: 104, n: "Pure White Classic", p: 3299, c: "Pure White", t: "SIGNATURE", i: "https://shahdeentextile.com/wp-content/uploads/2024/11/Double-Ghora-Boski-1.jpg", d: "Crisp and minimal, designed for celebrations and special occasions." },
    { id: 105, n: "Brown Heritage Suit", p: 3199, c: "Classic Brown", t: "POPULAR", i: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQCtQ556tVsHgwTR24avlRUXDquKAvk45S5grfIarZUCzJE787_qRyfCo8&s=10", d: "Warm heritage tones paired with an understated luxury aesthetic." },
    { id: 106, n: "Sky Blue Formal", p: 2799, c: "Sky Blue", t: "NEW", i: "https://ranafabrics.com/cdn/shop/files/Sky_Blue_Boski_1.png?v=1785453597&width=1200", d: "A softer daytime look for smart gatherings and festive occasions." },
    { id: 107, n: "Grey Premium Edit", p: 3999, c: "Charcoal Grey", t: "PREMIUM", i: "https://www.ksfashions.pk/cdn/shop/files/1_3275a62c-a1b4-4b46-b88c-a7cde66c956d.png?v=1770977537&width=990", d: "A sophisticated grey edit with a polished formal presence." },
    { id: 108, n: "Winter Black Luxe", p: 4299, c: "Jet Black", t: "LUXE", i: "https://www.ksfashions.pk/cdn/shop/files/90.png?v=1767091423&width=990", d: "Our elevated winter option for a deeper, more luxurious finish." }
  ],
  watches: [
    { id: 201, n: "Aurelius Steel Chronograph", p: 8999, c: "Silver / Black", t: "PREMIUM", i: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=900&q=85", d: "A polished steel chronograph with a confident executive profile." },
    { id: 202, n: "Midnight Executive", p: 7499, c: "Black / Silver", t: "BESTSELLER", i: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=85", d: "A clean black dial designed for office-to-evening versatility." },
    { id: 203, n: "Classic Gold Heritage", p: 10999, c: "Gold / Black", t: "SIGNATURE", i: "https://images.unsplash.com/photo-1539874754764-5a96559165b0?auto=format&fit=crop&w=900&q=85", d: "A statement gold-tone watch inspired by classic luxury." },
    { id: 204, n: "Ocean Blue Automatic", p: 12499, c: "Blue / Steel", t: "NEW", i: "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&w=900&q=85", d: "Deep ocean-blue dial with a sophisticated steel bracelet." },
    { id: 205, n: "Minimal Black Dial", p: 5999, c: "Black", t: "MINIMAL", i: "https://images.unsplash.com/photo-1495857000853-fe46c8aefc30?auto=format&fit=crop&w=900&q=85", d: "Minimal lines and a timeless black dial for everyday wear." },
    { id: 206, n: "Silver Dress Watch", p: 6999, c: "Silver / White", t: "POPULAR", i: "https://images.unsplash.com/photo-1434056886845-dac89ffe9b56?auto=format&fit=crop&w=900&q=85", d: "Elegant silver styling made for formal events and refined outfits." }
  ],
  accessories: [
    { id: 301, n: "Executive Black Frames", p: 2499, c: "Black", t: "BESTSELLER", i: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=900&q=85", d: "A clean frame profile designed to complement modern menswear." },
    { id: 302, n: "Classic Tortoise Frames", p: 2799, c: "Tortoise", t: "NEW", i: "https://images.unsplash.com/photo-1508296695146-257a814070b4?auto=format&fit=crop&w=900&q=85", d: "Warm tortoise texture with a polished premium appearance." },
    { id: 303, n: "Aviator Gold Glasses", p: 2999, c: "Gold / Smoke", t: "SIGNATURE", i: "https://images.unsplash.com/photo-1577803645773-f96470509666?auto=format&fit=crop&w=900&q=85", d: "Classic aviator lines with a sophisticated gold finish." },
    { id: 304, n: "Leather Comfort Sandal", p: 3499, c: "Dark Brown", t: "PREMIUM", i: "https://images.unsplash.com/photo-1603487742131-4160ec999306?auto=format&fit=crop&w=900&q=85", d: "Comfort-focused leather sandal with a refined everyday profile." },
    { id: 305, n: "Classic Tan Sandal", p: 2999, c: "Tan", t: "POPULAR", i: "https://starlet.pk/cdn/shop/files/24_d1467b86-9d42-4392-852f-3ad4dc4b9ab2.jpg?v=1781763747", d: "A warm tan colourway for relaxed summer and festive styling." },
    { id: 306, n: "Brown Formal Sandal", p: 3799, c: "Jet Brown", t: "NEW", i: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRoHZ5lUbVxctBol3qftGN5bFaPoELR6okRJRU9midQqKMBTDfktFd-UOY&s=10", d: "A sleek brown sandal designed for traditional and formal outfits." }
  ]
};

const pageType = document.body.dataset.page || "suits";
let products = DATA[pageType] || DATA.suits;
let cart = JSON.parse(localStorage.getItem("ehsaasCart") || "[]");
let wish = JSON.parse(localStorage.getItem("ehsaasWish") || "[]");
let category = "all";

const $ = s => document.querySelector(s), $$ = s => document.querySelectorAll(s);
const money = n => "Rs " + n.toLocaleString("en-PK");
function save() { localStorage.setItem("ehsaasCart", JSON.stringify(cart)); localStorage.setItem("ehsaasWish", JSON.stringify(wish)) }
function toast(x) { let t = $("#toast"); t.textContent = x; t.classList.add("show"); clearTimeout(window.tt); window.tt = setTimeout(() => t.classList.remove("show"), 2200) }
function updateCounts() { $("#cartCount").textContent = cart.reduce((s, x) => s + x.q, 0); $("#wishCount").textContent = wish.length }
function render() {
  let q = ($("#searchInput")?.value || "").toLowerCase(), list = products.filter(p => (category === "all" || p.c.toLowerCase().includes(category)) && (!q || `${p.n} ${p.c}`.toLowerCase().includes(q)));
  let sort = $("#sort")?.value; if (sort === "low") list.sort((a, b) => a.p - b.p); if (sort === "high") list.sort((a, b) => b.p - a.p); if (sort === "name") list.sort((a, b) => a.n.localeCompare(b.n));
  $("#grid").innerHTML = list.map(p => `<article class="card"><div class="media"><img src="${p.i}" alt="${p.n}" loading="lazy"><span class="tag">${p.t}</span><button class="heart ${wish.includes(p.id) ? "on" : ""}" onclick="toggleWish(${p.id})">${wish.includes(p.id) ? "♥" : "♡"}</button></div><div class="info"><h3>${p.n}</h3><div class="meta"><span class="color">${p.c}</span><span class="price">${money(p.p)}</span></div><div class="card-actions"><button class="add" onclick="add(${p.id})">Add to bag</button><button class="view" onclick="quick(${p.id})">View</button></div></div></article>`).join("");
}
function add(id) { let x = cart.find(a => a.id === id); x ? x.q++ : cart.push({ id, q: 1 }); save(); updateCounts(); toast(products.find(p => p.id === id).n + " added to bag") }
function toggleWish(id) { wish.includes(id) ? wish = wish.filter(x => x !== id) : wish.push(id); save(); updateCounts(); render() }
function total() { return cart.reduce((s, x) => { let p = [...DATA.suits, ...DATA.watches, ...DATA.accessories].find(p => p.id === x.id); return s + (p ? p.p * x.q : 0) }, 0) }
function allProduct(id) { return [...DATA.suits, ...DATA.watches, ...DATA.accessories].find(p => p.id === id) }
function cartRender() { let b = $("#cartItems"); if (!cart.length) { b.innerHTML = '<div class="empty"><div style="font-size:40px">🛒</div><h4>Your bag is empty.</h4><p>Add a piece you love.</p></div>' } else b.innerHTML = cart.map(x => { let p = allProduct(x.id); return `<div class="row"><img src="${p.i}" alt="${p.n}"><div class="row-info"><strong>${p.n}</strong><small>${p.c}</small><div class="qty"><button onclick="qty(${p.id},-1)">−</button><span>${x.q}</span><button onclick="qty(${p.id},1)">+</button></div></div><div><b>${money(p.p * x.q)}</b><br><button class="remove" onclick="removeItem(${p.id})">Remove</button></div></div>` }).join(""); $("#cartTotal").textContent = money(total()) }
function qty(id, d) { let x = cart.find(a => a.id === id); if (!x) return; x.q += d; if (x.q <= 0) removeItem(id); else { save(); updateCounts(); cartRender() } }
function removeItem(id) { cart = cart.filter(x => x.id !== id); save(); updateCounts(); cartRender() }
function openDrawer(id) { closeAll(); $("#overlay").classList.add("show"); $(id).classList.add("open"); if (id === "#cartDrawer") cartRender(); if (id === "#wishDrawer") wishRender() }
function closeAll() { $$(".drawer").forEach(x => x.classList.remove("open")); $("#overlay").classList.remove("show"); $("#modalWrap").classList.remove("open") }
function wishRender() { let b = $("#wishItems"), items = wish.map(allProduct).filter(Boolean); b.innerHTML = items.length ? items.map(p => `<div class="row"><img src="${p.i}" alt="${p.n}"><div class="row-info"><strong>${p.n}</strong><small>${money(p.p)} • ${p.c}</small><button class="remove" onclick="add(${p.id})">Add to bag</button></div><button class="close" onclick="toggleWish(${p.id})">×</button></div>`).join("") : '<div class="empty"><div style="font-size:40px">♡</div><h4>No saved items.</h4><p>Save products using the heart icon.</p></div>' }
function quick(id) { let p = allProduct(id); $("#modalContent").innerHTML = `<div class="quick"><img src="${p.i}" alt="${p.n}"><div><span class="eyebrow">${p.t}</span><h2>${p.n}</h2><p>${p.d}</p><div class="quick-price">${money(p.p)}</div><p><b>Details:</b> ${p.c}</p><p><b>Delivery:</b> Cash on delivery available across Pakistan.</p><button class="primary" onclick="add(${p.id});closeAll()">Add to bag <span>→</span></button></div></div>`; $("#modalWrap").classList.add("open") }
function contact() { info("Contact Us", "For orders and support, email <b>ehsaascollection3@gmail.com</b>. Include your product name, colour/size and delivery address.") }
function info(title, text) { $("#modalContent").innerHTML = `<div class="checkout"><span class="eyebrow">EHSAAS COLLECTION</span><h2>${title}</h2><p>${text}</p><button class="primary" onclick="closeAll()">Close <span>×</span></button></div>`; $("#modalWrap").classList.add("open") }
function checkout() { if (!cart.length) return toast("Your bag is empty"); $("#modalContent").innerHTML = `<div class="checkout"><span class="eyebrow">ORDER REQUEST</span><h2>Complete your order</h2><form id="orderForm"><div class="formgrid"><div class="field"><label>FULL NAME</label><input name="name" required></div><div class="field"><label>PHONE</label><input name="phone" required></div><div class="field fullfield"><label>ADDRESS</label><textarea name="address" required></textarea></div><div class="field"><label>CITY</label><input name="city" required></div><div class="field"><label>PAYMENT</label><select><option>Cash on Delivery</option></select></div></div><div class="summary"><b>Order total: ${money(total())}</b><br>${cart.map(x => { let p = allProduct(x.id); return `${p.n} × ${x.q}` }).join("<br>")}</div><button class="primary" type="submit">Place order request <span>→</span></button></form></div>`; $("#modalWrap").classList.add("open"); $("#orderForm").onsubmit = e => { e.preventDefault(); let f = new FormData(e.target), body = `New Ehsaas Collection Order%0AName: ${f.get("name")}%0APhone: ${f.get("phone")}%0AAddress: ${f.get("address")}, ${f.get("city")}%0A%0A${cart.map(x => { let p = allProduct(x.id); return `${p.n} x ${x.q} — ${money(p.p * x.q)}` }).join("%0A")}%0A%0ATotal: ${money(total())}`; cart = []; save(); updateCounts(); closeAll(); toast("Order prepared successfully"); setTimeout(() => { if (confirm("Open email to send this order?")) location.href = `mailto:ehsaascollection3@gmail.com?subject=Ehsaas Collection Order&body=${body}` }, 350) } }
$("#cartBtn").onclick = () => openDrawer("#cartDrawer"); $("#wishBtn").onclick = () => openDrawer("#wishDrawer"); $("#overlay").onclick = closeAll; $$("[data-close]").forEach(x => x.onclick = closeAll); $("#checkout").onclick = checkout;
$("#contactBtn").onclick = contact; $("#footerContact").onclick = contact; $("#shipping").onclick = () => info("Shipping & Delivery", "Nationwide delivery is available. Delivery timing varies by city and availability."); $("#returns").onclick = () => info("Returns & Exchanges", "Please contact the store before returning an item so the support team can guide you.");
$("#searchBtn").onclick = () => { document.querySelector("#catalog").scrollIntoView({ behavior: "smooth" }); setTimeout(() => $("#searchInput").focus(), 400) }
const mobileLinks = $("#mobileLinks");
if (mobileLinks) {
  const currentPage = document.body.dataset.page || "suits";
  mobileLinks.innerHTML = `
    <a class="${currentPage === "suits" ? "active" : ""}" href="index.html">Gents Suits</a>
    <a class="${currentPage === "watches" ? "active" : ""}" href="watches.html">Gents Watches</a>
    <a class="${currentPage === "accessories" ? "active" : ""}" href="accessories.html">Glasses & Sandals</a>
    <a href="#about">About</a>
    <a href="#contact">Contact</a>`;
}
const menuBtn = $("#menu");
if (menuBtn && mobileLinks) {
  menuBtn.onclick = (e) => {
    e.stopPropagation();
    mobileLinks.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", mobileLinks.classList.contains("open"));
  };
  mobileLinks.addEventListener("click", e => {
    if (e.target.matches("a")) mobileLinks.classList.remove("open");
  });
  document.addEventListener("click", e => {
    if (mobileLinks.classList.contains("open") && !mobileLinks.contains(e.target) && e.target !== menuBtn) {
      mobileLinks.classList.remove("open");
    }
  });
}
if ($("#categoryChips")) $("#categoryChips").onclick = e => { let b = e.target.closest(".chip"); if (!b) return; $$(".chip").forEach(x => x.classList.remove("active")); b.classList.add("active"); category = b.dataset.cat; render() }
if ($("#searchInput")) $("#searchInput").oninput = render; if ($("#sort")) $("#sort").onchange = render;
if ($("#newsletter")) $("#newsletter").onsubmit = e => { e.preventDefault(); e.target.reset(); toast("Thank you — you're on the list!") }
updateCounts(); render();

/* ================================
   EHSAAS IMAGE LOADER
================================ */

window.addEventListener("load", function () {

  const loader = document.getElementById("pageLoader");

  if (!loader) return;

  setTimeout(function () {

    loader.classList.add("hide");

  }, 1000);

});

/* =========================================
   DESKTOP NAVBAR — STAY ON TOP AFTER SCROLL
========================================= */

document.addEventListener("DOMContentLoaded", function () {

  const header = document.querySelector(".header");

  if (!header) return;

  function updateNavbar() {

    if (window.innerWidth >= 801) {

      if (window.scrollY > 35) {
        header.classList.add("scrolled");
      } else {
        header.classList.remove("scrolled");
      }

    } else {

      header.classList.remove("scrolled");

    }
  }

  window.addEventListener("scroll", updateNavbar, {
    passive: true
  });

  window.addEventListener("resize", updateNavbar);

  updateNavbar();

});