const products = [
  { name: 'Notebook', price: 5, category: 'Stationery' },
  { name: 'Backpack', price: 20, category: 'Bags' },
  { name: 'Pen', price: 1, category: 'Stationery' },
  { name: 'Laptop', price: 1000, category: 'Electronics' },
  { name: 'Headphones', price: 100, category: 'Electronics' },
  { name: 'Tote Bag', price: 15, category: 'Bags' }
];

const categories = ['All', 'Stationery', 'Bags', 'Electronics'];

const filterButtonsContainer = document.getElementById('filter-buttons');
const productList = document.getElementById('product-list');

// Generate filter buttons
categories.forEach(category => {
  const button = document.createElement('button');
  button.innerText = category;
  button.setAttribute('data-category', category);
  button.addEventListener('click', () => {
    document.querySelectorAll('.filter button').forEach(btn => btn.classList.remove('active'));
    button.classList.add('active');
    renderProducts(category);
  });
  filterButtonsContainer.appendChild(button);
});

// Render product cards based on selected category
function renderProducts(category) {
  productList.innerHTML = '';

  const filtered = category === 'All'
    ? products
    : products.filter(product => product.category === category);

  filtered.forEach(product => {
    const card = document.createElement('div');
    card.classList.add('product-card');

    card.innerHTML = `
      <h2>${product.name}</h2>
      <p>$${product.price}</p>
      <span class="category">${product.category}</span>
    `;

    productList.appendChild(card);
  });
}

// Default view: show all
document.querySelector('[data-category="All"]')?.classList.add('active');
renderProducts('All');