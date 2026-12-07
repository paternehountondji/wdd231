const products = [
  { id: 1, name: "iPhone 15 Case", category: "phone-accessories", price: 3500, rating: 4.5, description: "Premium protective case for iPhone 15 with shockproof design and stylish finish.", image: "iphone-case.webp" },
  { id: 2, name: "Samsung Galaxy Case", category: "phone-accessories", price: 3000, rating: 4.3, description: "Durable case for Samsung Galaxy series with anti-scratch back cover.", image: "samsung-case.webp" },
  { id: 3, name: "Bluetooth Speaker", category: "bluetooth", price: 15000, rating: 4.7, description: "Portable Bluetooth speaker with deep bass, 10-hour battery life and waterproof design.", image: "bluetooth-speaker.webp" },
  { id: 4, name: "Wireless Earbuds", category: "bluetooth", price: 12000, rating: 4.6, description: "True wireless earbuds with noise cancellation and 24-hour total battery life.", image: "wireless-earbuds.webp" },
  { id: 5, name: "USB-C Fast Charger", category: "chargers", price: 4500, rating: 4.4, description: "65W USB-C fast charger compatible with all modern smartphones and tablets.", image: "usb-charger.webp" },
  { id: 6, name: "Wireless Charger Pad", category: "chargers", price: 7000, rating: 4.2, description: "15W wireless charging pad compatible with Qi-enabled devices.", image: "wireless-charger.webp" },
  { id: 7, name: "Perfume Royal Oud", category: "perfumes", price: 18000, rating: 4.8, description: "Luxury Arabic perfume with rich oud and amber notes.", image: "perfume-oud.webp" },
  { id: 8, name: "Perfume Rose Gold", category: "perfumes", price: 15000, rating: 4.6, description: "Elegant floral perfume with rose and vanilla notes.", image: "perfume-rose.webp" },
  { id: 9, name: "Screen Protector", category: "phone-accessories", price: 1500, rating: 4.1, description: "Tempered glass screen protector with 9H hardness.", image: "screen-protector.webp" },
  { id: 10, name: "Power Bank 20000mAh", category: "chargers", price: 20000, rating: 4.7, description: "High capacity 20000mAh power bank with dual USB ports.", image: "power-bank.webp" },
  { id: 11, name: "Bluetooth Headphones", category: "bluetooth", price: 22000, rating: 4.8, description: "Over-ear Bluetooth headphones with active noise cancellation.", image: "headphones.webp" },
  { id: 12, name: "Phone Ring Holder", category: "phone-accessories", price: 1000, rating: 4.0, description: "360-degree rotating ring holder and stand for smartphones.", image: "ring-holder.webp" },
  { id: 13, name: "Car Phone Mount", category: "phone-accessories", price: 3500, rating: 4.3, description: "Universal car dashboard phone mount with strong suction cup.", image: "car-mount.webp" },
  { id: 14, name: "Perfume Black Night", category: "perfumes", price: 20000, rating: 4.9, description: "Intense and mysterious fragrance with woody and spicy notes.", image: "perfume-black.webp" },
  { id: 15, name: "Smart Watch", category: "bluetooth", price: 35000, rating: 4.5, description: "Feature-rich smartwatch with health monitoring and notifications.", image: "smart-watch.webp" },
  { id: 16, name: "USB Hub 4 Ports", category: "chargers", price: 8000, rating: 4.2, description: "4-port USB 3.0 hub with fast data transfer speeds.", image: "usb-hub.webp" }
];

const container = document.querySelector('#products-container');
const filterButtons = document.querySelectorAll('.filter-buttons button');
const modal = document.querySelector('#product-modal');
const modalContent = document.querySelector('#modal-content');
const closeBtn = document.querySelector('#modal-close');

document.querySelector('#currentYear').textContent = new Date().getFullYear();

const navButton = document.querySelector('#nav-button');
const navBar = document.querySelector('#nav-bar');
navButton.addEventListener('click', () => navBar.classList.toggle('open'));

function displayProducts(list) {
  container.innerHTML = '';
  list.forEach(product => {
    const card = document.createElement('div');
    card.classList.add('product-card');
    card.innerHTML = `
      <img src="images/${product.image}" alt="${product.name}" loading="lazy">
      <h3>${product.name}</h3>
      <p class="price">${product.price.toLocaleString()} FCFA</p>
      <p>⭐ ${product.rating}</p>
      <button data-id="${product.id}">View Details</button>
    `;
    container.appendChild(card);
  });

  document.querySelectorAll('.product-card button').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = parseInt(btn.dataset.id);
      const product = products.find(p => p.id === id);
      modalContent.innerHTML = `
        <img src="images/${product.image}" alt="${product.name}" style="width:100%;border-radius:4px;margin-bottom:1rem;">
        <h2>${product.name}</h2>
        <p class="price">${product.price.toLocaleString()} FCFA</p>
        <p>⭐ ${product.rating} / 5</p>
        <p>${product.description}</p>
        <p><strong>Category:</strong> ${product.category}</p>
      `;
      modal.showModal();
    });
  });
}

closeBtn.addEventListener('click', () => modal.close());
modal.addEventListener('click', (e) => { if (e.target === modal) modal.close(); });

filterButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    filterButtons.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;
    displayProducts(filter === 'all' ? products : products.filter(p => p.category === filter));
  });
});

displayProducts(products);