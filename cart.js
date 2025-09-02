
let cart = JSON.parse(localStorage.getItem("cart")) || [];
let cartDiv = document.getElementById("cart");

// ✅ Update count in header
function updateCartCount() {
  let totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
  let countEl = document.getElementById("cart-count");
  if (countEl) countEl.textContent = totalItems;
}

// ✅ Render cart products
function renderCart() {
  cartDiv.innerHTML = "";

  if (cart.length === 0) {
    cartDiv.innerHTML = "<p style='text-align:center;'>Your cart is empty.</p>";
    updateCartCount();
    return;
  }

  // Show total number of items
  let totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
  let header = document.createElement("h2");
  header.textContent = `You have ${totalItems} item${totalItems > 1 ? "s" : ""} in your cart`;
  header.style.textAlign = "center";
  header.style.marginBottom = "20px";
  cartDiv.appendChild(header);

  // Each product
  cart.forEach((item, index) => {
    let div = document.createElement("div");
    div.classList.add("prod");
    div.innerHTML = `
      <img src="${item.image}" alt="${item.title}">
      <div class="prod-details">
        <h3>${item.title}</h3>
        <p>Price: $${item.price}</p>
        <p>Quantity: ${item.qty}</p>
        <button onclick="removeItem(${index})">Remove</button>
        <button onclick="changeQty(${index}, 1)">+</button>
        <button onclick="changeQty(${index}, -1)">-</button>
      </div>
    `;
    cartDiv.appendChild(div);
  });

  // Cart total at bottom
  let total = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
  let summaryDiv = document.createElement("div");
  summaryDiv.classList.add("cart-summary");
  summaryDiv.innerHTML = `
    <p>Total: $${total.toFixed(2)}</p>
    <button onclick="checkout()">Checkout</button>
  `;
  cartDiv.appendChild(summaryDiv);

  updateCartCount();
}

// ✅ Remove item
function removeItem(index) {
  cart.splice(index, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  renderCart();
}

// ✅ Change quantity
function changeQty(index, change) {
  cart[index].qty += change;
  if (cart[index].qty <= 0) {
    removeItem(index);
    return;
  }
  localStorage.setItem("cart", JSON.stringify(cart));
  renderCart();
}

// ✅ Checkout button
function checkout() {
  alert("Checkout functionality to be implemented!");
}

// ✅ Run on page load
renderCart();