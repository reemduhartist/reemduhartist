// Load Projects
fetch('assets/data/projects.json')
  .then(res => res.json())
  .then(projects => {
    const grid = document.getElementById('project-grid');
    projects.forEach(p => {
      const card = document.createElement('a');
      card.className = 'project-card';
      card.href = p.link;
      card.innerHTML = `
        <img src="${p.thumbnail}" alt="${p.title}">
        <div class="info">
          <h4>${p.title}</h4>
          <p>${p.role}</p>
        </div>`;
      grid.appendChild(card);
    });
  });

function openProjectModal(p){
  const modal = document.getElementById('project-modal');
  document.getElementById('proj-title').textContent = p.title;
  document.getElementById('proj-role').textContent = p.role;
  document.getElementById('proj-desc').textContent = p.description;
  const gallery = document.getElementById('proj-gallery');
  gallery.innerHTML = '';
  p.images.forEach(img => {
    const i = document.createElement('img');
    i.src = img;
    gallery.appendChild(i);
  });
  modal.style.display = 'flex';
}

// Load Shop
fetch('assets/data/products.json')
  .then(res => res.json())
  .then(products => {
    const grid = document.getElementById('shop-grid');
    products.forEach(prod => {
      const card = document.createElement('div');
      card.className = 'product-card';
      card.innerHTML = `
        <img src="${prod.image}" alt="${prod.title}">
        <h4>${prod.title}</h4>
        <p>${prod.desc}</p>
        <a href="${prod.link}" class="btn gold" target="_blank">Buy Now</a>
        <div class="price">$${prod.price}</div>`
      grid.appendChild(card);
    });
  });
