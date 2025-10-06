const products = [
  { name: "Redmi Note 11T 5G", price: 9499, original: 22999, offer: "59% OFF", location: "BARRACKPORE" },
  { name: "Samsung Galaxy A52S 5G", price: 7999, original: 38999, offer: "79% OFF", location: "BARUIPUR" },
  { name: "Apple iPhone 16", price: 59999, original: 79900, offer: "25% OFF", location: "BRACK-1" }
];

const productList = document.getElementById("product-list");

products.forEach(p => {
  const card = document.createElement("div");
  card.classList.add("product-card");
  card.innerHTML = `
    <div class="offer">${p.offer}</div>
    <img src="https://via.placeholder.com/200x250" alt="${p.name}">
    <h3>${p.name}</h3>
    <p>Location: ${p.location}</p>
    <div class="price">₹${p.price} <span style="text-decoration: line-through; color: #999;">₹${p.original}</span></div>
  `;
  productList.appendChild(card);
});
