document.addEventListener("DOMContentLoaded", () => {
  const grid = document.getElementById("productGrid");
  if (!grid) return;

  grid.innerHTML = "";

  CC.PRODUCTS.forEach((p) => {
    const card = document.createElement("article");
    card.className = "card product";
    card.setAttribute("role", "button");
    card.setAttribute("tabindex", "0");

    // onclick to open/close details
    card.onclick = () => toggle(card);
    card.onkeydown = (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        toggle(card);
      }
    };

    const sizeOptionsHtml = p.sizes.map((s, idx) =>
      `<option value="${idx}">${s.label} — ${CC.money(s.price)}</option>`
    ).join("");

    card.innerHTML = `
      <img class="cover" src="${p.image}" alt="${p.name}">
      <div class="info">
        <div class="top">
          <h4>${p.name}</h4>
          <span class="price" data-price>${CC.money(p.sizes[0].price)}</span>
        </div>
        <p>${p.description}</p>

        <div class="details" aria-expanded="false">
          <label>
            Choose a size
            <select class="sizeSelect">
              ${sizeOptionsHtml}
            </select>
          </label>

          <p class="muted small" style="margin-top:10px;">
            Selected price: <strong class="selectedPrice">${CC.money(p.sizes[0].price)}</strong>
          </p>

          <button class="btn btn-primary addBtn" type="button" style="margin-top:12px;">
            Add to Cart
          </button>
        </div>
      </div>
    `;

    // Stop clicks inside controls from closing the dropdown
    card.querySelector(".details").addEventListener("click", (e) => e.stopPropagation());

    const sizeSelect = card.querySelector(".sizeSelect");
    const selectedPriceEl = card.querySelector(".selectedPrice");
    const topPriceEl = card.querySelector("[data-price]");
    const addBtn = card.querySelector(".addBtn");

    // Update displayed price when size changes
    sizeSelect.addEventListener("change", () => {
      const choice = p.sizes[Number(sizeSelect.value)];
      selectedPriceEl.textContent = CC.money(choice.price);
      topPriceEl.textContent = CC.money(choice.price);
    });

    // Add to cart
    addBtn.addEventListener("click", (e) => {
      e.stopPropagation();

      const choice = p.sizes[Number(sizeSelect.value)];
      const cart = CC.getCart();

      cart.push({
        productId: p.id,
        name: p.name,
        sizeLabel: choice.label,
        unitPrice: choice.price,
        qty: 1
      });

      CC.setCart(cart);
      CC.updateCartBadges();
      alert(`Added ✅ ${p.name} (${choice.label})`);
    });

    grid.appendChild(card);
  });

  function toggle(card) {
    document.querySelectorAll(".product.open").forEach((el) => {
      if (el !== card) el.classList.remove("open");
    });
    card.classList.toggle("open");

    const details = card.querySelector(".details");
    details?.setAttribute("aria-expanded", card.classList.contains("open") ? "true" : "false");
  }
});

