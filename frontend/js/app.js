const PRODUCTS = [
  { id: 1, name: "Trà Sữa Trân Châu Đường Đen", category: "Tra Sua", base_price: 28000 },
  { id: 2, name: "Hồng Trà Sữa", category: "Tra Sua", base_price: 25000 },
  { id: 3, name: "Trà Đào Cam Sả", category: "Tra Trai Cay", base_price: 30000 }
];

const TOPPINGS = [
  { id: 1, name: "Trân Châu Đen", price: 5000 },
  { id: 2, name: "Pudding Trứng", price: 7000 },
  { id: 3, name: "Thạch Phô Mai", price: 8000 }
];

let cart = [];
let selectedProduct = null;

function formatVND(amount) {
  return amount.toLocaleString("vi-VN") + "đ";
}

function renderProducts(category = "all") {
  const list = document.getElementById("product-list");
  const filtered = category === "all" ? PRODUCTS : PRODUCTS.filter(p => p.category === category);
  list.innerHTML = filtered.map(p => `
    <div class="card">
      <div>
        <h4>${p.name}</h4>
        <small>${p.category}</small>
        <div class="price">${formatVND(p.base_price)}</div>
      </div>
      <button class="btn-primary" onclick="openModal(${p.id})">+ Chọn món</button>
    </div>
  `).join("");
}

function openModal(productId) {
  selectedProduct = PRODUCTS.find(p => p.id === productId);
  document.getElementById("modal-product-name").innerText = selectedProduct.name;
  document.getElementById("modal-base-price").innerText = formatVND(selectedProduct.base_price);
  document.getElementById("topping-options").innerHTML = TOPPINGS.map(t => `
    <label><input type="checkbox" value="${t.id}" data-price="${t.price}" data-name="${t.name}"> ${t.name} (+${formatVND(t.price)})</label>
  `).join("");
  document.getElementById("custom-modal").classList.remove("hidden");
}

document.getElementById("btn-cancel-modal").onclick = () => {
  document.getElementById("custom-modal").classList.add("hidden");
};

document.getElementById("btn-add-cart").onclick = () => {
  const size = document.getElementById("opt-size").value;
  const sugar = document.getElementById("opt-sugar").value;
  const ice = document.getElementById("opt-ice").value;
  const checkedToppings = Array.from(document.querySelectorAll("#topping-options input:checked"));

  const sizeExtra = size === "L" ? 5000 : 0;
  const toppingTotal = checkedToppings.reduce((sum, el) => sum + Number(el.dataset.price), 0);
  const toppingNames = checkedToppings.map(el => el.dataset.name).join(", ");
  const itemPrice = selectedProduct.base_price + sizeExtra + toppingTotal;

  cart.push({
    product_id: selectedProduct.id,
    name: selectedProduct.name,
    size,
    sugar_level: sugar,
    ice_level: ice,
    toppings: toppingNames,
    subtotal: itemPrice
  });

  document.getElementById("custom-modal").classList.add("hidden");
  renderCart();
};

function renderCart() {
  const cartEl = document.getElementById("cart-items");
  document.getElementById("cart-count").innerText = cart.length;
  if (cart.length === 0) {
    cartEl.innerHTML = "Chưa có món nào trong giỏ.";
    document.getElementById("total-price").innerText = "0đ";
    return;
  }
  let total = 0;
  cartEl.innerHTML = cart.map((item, idx) => {
    total += item.subtotal;
    return `
      <div class="cart-item">
        <div>
          <strong>${item.name} (${item.size})</strong><br/>
          <small>Đường: ${item.sugar_level}, Đá: ${item.ice_level}${item.toppings ? " | " + item.toppings : ""}</small>
        </div>
        <div>
          <span>${formatVND(item.subtotal)}</span>
          <button onclick="removeItem(${idx})">✕</button>
        </div>
      </div>
    `;
  }).join("");
  document.getElementById("total-price").innerText = formatVND(total);
}

function removeItem(index) {
  cart.splice(index, 1);
  renderCart();
}

document.getElementById("category-filter").onchange = (e) => renderProducts(e.target.value);

document.getElementById("order-form").onsubmit = (e) => {
  e.preventDefault();
  if (cart.length === 0) return alert("Vui lòng chọn ít nhất 1 món!");
  alert("Đặt hàng thành công cho khách: " + document.getElementById("customer-name").value);
  cart = [];
  e.target.reset();
  renderCart();
};

renderProducts();
