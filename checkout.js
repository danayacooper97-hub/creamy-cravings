document.addEventListener("DOMContentLoaded", () => {
  const cartList = document.getElementById("cartList");
  const orderTypeEl = document.getElementById("orderType");
  const addressWrap = document.getElementById("addressWrap");
  const addressEl = document.getElementById("custAddress");

  function renderCart() {
    const cart = CC.getCart();
    cartList.innerHTML = "";

    if (!cart.length) {
      cartList.innerHTML = `<p class="muted">Your cart is empty. Go to the Menu page to add items.</p>`;
      return;
    }

    cart.forEach((item, idx) => {
      const div = document.createElement("div");
      div.className = "card";
      div.style.marginTop = "10px";

      div.innerHTML = `
        <div style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;">
          <strong>${CC.escapeHtml(item.name)}</strong>
          <strong>${CC.money(item.unitPrice * item.qty)}</strong>
        </div>

        <p class="muted small" style="margin:8px 0 0;">
          Size: ${CC.escapeHtml(item.sizeLabel || "—")} <br/>
          Unit price: ${CC.money(item.unitPrice)}
        </p>

        <div style="display:flex;gap:8px;align-items:center;margin-top:10px;flex-wrap:wrap;">
          <button class="btn" type="button" data-act="dec">−</button>
          <strong>${item.qty}</strong>
          <button class="btn" type="button" data-act="inc">+</button>
          <button class="btn" type="button" data-act="rm" style="margin-left:auto;">Remove</button>
        </div>
      `;

      div.querySelectorAll("button").forEach(btn => {
        btn.addEventListener("click", () => {
          const act = btn.dataset.act;
          const cart2 = CC.getCart();

          if (act === "inc") cart2[idx].qty += 1;
          if (act === "dec") cart2[idx].qty = Math.max(1, cart2[idx].qty - 1);
          if (act === "rm") cart2.splice(idx, 1);

          CC.setCart(cart2);
          CC.updateCartBadges();
          renderCart();
        });
      });

      cartList.appendChild(div);
    });
  }

  // Delivery address show/hide
  orderTypeEl.addEventListener("change", () => {
    const isDelivery = orderTypeEl.value === "delivery";
    addressWrap.classList.toggle("hidden", !isDelivery);
    addressEl.required = isDelivery;
  });

  // WhatsApp redirect
  document.getElementById("checkoutForm").addEventListener("submit", (e) => {
    e.preventDefault();

    const cart = CC.getCart();
    if (!cart.length) {
      alert("Your cart is empty.");
      return;
    }

    const name = document.getElementById("custName").value.trim();
    const phone = document.getElementById("custPhone").value.trim();
    const type = orderTypeEl.value;
    const time = document.getElementById("orderTime").value.trim();
    const address = addressEl.value.trim();
    const notes = document.getElementById("custNotes").value.trim();

    let subtotal = cart.reduce((s,i)=> s + i.unitPrice * i.qty, 0);

    const lines = [];
    lines.push("🍰 *Creamy Cravings Order*");
    lines.push("");
    lines.push(`Name: ${name}`);
    lines.push(`Phone: ${phone}`);
    lines.push(`Type: ${type.toUpperCase()}`);
    lines.push(`When: ${time}`);
    if (type === "delivery") lines.push(`Address: ${address || "(not provided)"}`);
    if (notes) lines.push(`Notes: ${notes}`);
    lines.push("");
    lines.push("*Items:*");

    cart.forEach(i => {
      lines.push(`• ${i.qty}x ${i.name} (${i.sizeLabel}) — ${CC.money(i.unitPrice * i.qty)}`);
    });

    lines.push("");
    lines.push(`Subtotal: ${CC.money(subtotal)}`);
    lines.push("");
    lines.push("Please confirm availability. Thank you! 🤎");

    const msg = encodeURIComponent(lines.join("\n"));
    window.location.href = `https://wa.me/${CC.WHATSAPP_NUMBER}?text=${msg}`;
  });

  renderCart();
});

