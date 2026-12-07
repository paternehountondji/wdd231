const products = [
  { id: 1, name: "iPhone 15 Case", category: "phone-accessories", price: 3500, rating: 4.5, description: "Premium protective case for iPhone 15 with shockproof design and stylish finish.", image: "iphone-case.webp" },
  { id: 2, name: "Samsung Galaxy Case", category: "phone-accessories", price: 3000, rating: 4.3, description: "Durable case for Samsung Galaxy series with anti-scratch back cover.", image: "samsung-case.webp" },
  { id: 3, name: "Bluetooth Speaker", category: "bluetooth", price: 15000, rating: 4.7, description: "Portable Bluetooth speaker with deep bass, 10-hour battery life and waterproof design.", image: "bluetooth-speaker.webp" },
  { id: 4, name: "Wireless Earbuds", category: "bluetooth", price: 12000, rating: 4.6, description: "True wireless earbuds with noise cancellation and 24-hour total battery life.", image: "wireless-earbuds.webp" },
  { id: 5, name: "USB-C Fast Charger", category: "chargers", price: 4500, rating: 4.4, description: "65W USB-C fast charger compatible with all modern smartphones and tablets.", image: "usb-charger.webp" },
  { id: 6, name: "Wireless Charger Pad", category: "chargers", price: 7000, rating: 4.2, description: "15W wireless charging pad compatible with Qi-enabled devices.", image: "wireless-charger.webp" },
  { id: 7, name: "Perfume Royal Oud", category: "perfumes", price: 18000, rating: 4.8, description: "Luxury Arabic perfume with rich oud and amber notes. Long lasting fragrance for men.", image: "perfume-oud.webp" },
  { id: 8, name: "Perfume Rose Gold", category: "perfumes", price: 15000, rating: 4.6, description: "Elegant floral perfume with rose and vanilla notes. Perfect for women.", image: "perfume-rose.webp" },
  { id: 9, name: "Screen Protector", category: "phone-accessories", price: 1500, rating: 4.1, description: "Tempered glass screen protector with 9H hardness for scratch and impact protection.", image: "screen-protector.webp" },
  { id: 10, name: "Power Bank 20000mAh", category: "chargers", price: 20000, rating: 4.7, description: "High capacity 20000mAh power bank with dual USB ports and LED battery indicator.", image: "power-bank.webp" },
  { id: 11, name: "Bluetooth Headphones", category: "bluetooth", price: 22000, rating: 4.8, description: "Over-ear Bluetooth headphones with active noise cancellation and premium sound quality.", image: "headphones.webp" },
  { id: 12, name: "Phone Ring Holder", category: "phone-accessories", price: 1000, rating: 4.0, description: "360-degree rotating ring holder and stand for smartphones.", image: "ring-holder.webp" },
  { id: 13, name: "Car Phone Mount", category: "phone-accessories", price: 3500, rating: 4.3, description: "Universal car dashboard phone mount with strong suction cup and 360-degree rotation.", image: "car-mount.webp" },
  { id: 14, name: "Perfume Black Night", category: "perfumes", price: 20000, rating: 4.9, description: "Intense and mysterious fragrance with woody and spicy notes. For confident men.", image: "perfume-black.webp" },
  { id: 15, name: "Smart Watch", category: "bluetooth", price: 35000, rating: 4.5, description: "Feature-rich smartwatch with health monitoring, notifications, and 7-day battery life.", image: "smart-watch.webp" },
  { id: 16, name: "USB Hub 4 Ports", category: "chargers", price: 8000, rating: 4.2, description: "4-port USB 3.0 hub with fast data transfer speeds. Plug and play, no driver needed.", image: "usb-hub.webp" }
];

// Hamburger menu
const navButton = document.querySelector('#nav-button');
const navBar = document.querySelector('#nav-bar');
navButton.addEventListener('click', () => {
  navBar.classList.toggle('open');
});

// Footer year
document.querySelector('#currentYear').textContent = new Date().getFullYear();

// Modal
const modal = document.createElement('dialog');
modal.id = 'product-modal';
modal.innerHTML = `
  <button id="close-modal" class="close-btn">✕ Close</button>
  <div id="modal-content"></div>
`;
document.body.appendChild(modal);

document.querySelector('#close-modal').addEventListener('click', () => modal.close());
modal.addEventListener('click', (e) => { if (e.target === modal) modal.close(); });

function openModal(id) {
  const product = products.find(p => p.id === id);
  if (!product) return;
  document.querySelector('#modal-content').innerHTML = `
    <img src="images/${product.image}" alt="${product.name}" style="width:100%;border-radius:4px;margin-bottom:1rem;">
    <h2>${product.name}</h2>
    <p class="price">${product.price.toLocaleString()} FCFA</p>
    <p>⭐ ${product.rating} / 5</p>
    <p>${product.description}</p>
    <p><strong>Category:</strong> ${product.category}</p>
  `;
  modal.showModal();
}

// Featured products
function displayFeatured() {
  const container = document.querySelector('#featured-container');
  if (!container) return;
  const featured = products.filter(p => p.rating >= 4.6).slice(0, 4);
  featured.forEach(product => {
    const card = document.createElement('div');
    card.classList.add('product-card');
    card.innerHTML = `
      <img src="images/${product.image}" alt="${product.name}" loading="lazy">
      <h3>${product.name}</h3>
      <p class="price">${product.price.toLocaleString()} FCFA</p>
      <p>⭐ ${product.rating}</p>
      <button class="btn-details" data-id="${product.id}">View Details</button>
    `;
    container.appendChild(card);
  });
  document.querySelectorAll('.btn-details').forEach(btn => {
    btn.addEventListener('click', () => openModal(Number(btn.dataset.id)));
  });
}

// localStorage
function checkVisit() {
  const lastVisit = localStorage.getItem('smartHouseVisit');
  const now = Date.now();
  if (!lastVisit) {
    console.log('First visit!');
  } else {
    const days = Math.floor((now - Number(lastVisit)) / (1000 * 60 * 60 * 24));
    console.log(`Last visit: ${days} days ago`);
  }
  localStorage.setItem('smartHouseVisit', now);
}

displayFeatured();
checkVisit();