window.CC = window.CC || {};

CC.WHATSAPP_NUMBER = "12424385630";

// Products now include size pricing
CC.PRODUCTS = [
  {
    id: "cherry",
    name: "Cherry Cheesecake",
    image: "images/cherry.jpg",
    description: "Classic creamy cheesecake finished with a sweet cherry topping.",
    sizes: [
      { label: '4"', price: 15.00 },
      { label: '7"', price: 40.00 },
      { label: '8"', price: 50.00 },
      { label: '9"', price: 65.00 }
    ]
  },
  {
    id: "strawberry",
    name: "Strawberry Cheesecake",
    image: "images/strawberry.jpg", // if you don't have this image yet, see note below
    description: "Smooth cheesecake with a fresh strawberry-style topping and a rich finish.",
    sizes: [
      { label: '4"', price: 15.00 },
      { label: '7"', price: 40.00 },
      { label: '8"', price: 50.00 },
      { label: '9"', price: 65.00 }
    ]
  },
  {
    id: "oreo",
    name: "Oreo Cheesecake",
    image: "images/oreo.jpg",
    description: "Cookies-and-cream cheesecake with that Oreo crunch in every bite.",
    sizes: [
      { label: '4"', price: 17.50 },
      { label: '7"', price: 45.50 },
      { label: '8"', price: 55.00 },
      { label: '9"', price: 68.50 }
    ]
  },
  {
    id: "snickers",
    name: "Snickers Cheesecake",
    image: "images/snickers.jpg",
    description: "Chocolate-caramel style cheesecake with a rich candy-bar vibe.",
    sizes: [
      { label: '4"', price: 18.50 },
      { label: '7"', price: 48.50 },
      { label: '8"', price: 58.50 },
      { label: '9"', price: 75.00 }
    ]
  }
];

CC.money = (n) => `$${Number(n || 0).toFixed(2)}`;

// Cart stored across pages
CC.getCart = () => JSON.parse(localStorage.getItem("cc_cart") || "[]");
CC.setCart = (c) => localStorage.setItem("cc_cart", JSON.stringify(c));
CC.cartCount = () => CC.getCart().reduce((s,i)=> s + (i.qty || 0), 0);

// Reviews
CC.getReviews = () => JSON.parse(localStorage.getItem("cc_reviews") || "[]");
CC.setReviews = (r) => localStorage.setItem("cc_reviews", JSON.stringify(r));

CC.escapeHtml = (str) =>
  String(str)
    .replaceAll("&","&amp;")
    .replaceAll("<","&lt;")
    .replaceAll(">","&gt;")
    .replaceAll('"',"&quot;")
    .replaceAll("'","&#039;");

CC.updateCartBadges = () => {
  document.querySelectorAll("[data-cart-count]").forEach(el => {
    el.textContent = CC.cartCount();
  });
};

document.addEventListener("DOMContentLoaded", () => {
  CC.updateCartBadges();
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
});
