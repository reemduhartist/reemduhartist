/* ===== BOOKING MODAL (smooth fade) ===== */
const bookingModal = document.getElementById('booking-modal');
const openBookingBtns = document.querySelectorAll('#openBooking, #requestWork');
const closeBooking = document.getElementById('closeBooking');

if (bookingModal) {
  // Hide initially
  bookingModal.classList.remove('active');
  bookingModal.style.display = 'none';

  // Open modal
  openBookingBtns.forEach(btn => {
    if (btn) {
      btn.addEventListener('click', e => {
        e.preventDefault();
        bookingModal.style.display = 'flex';
        setTimeout(() => bookingModal.classList.add('active'), 10);
      });
    }
  });

  // Close modal
  if (closeBooking) {
    closeBooking.addEventListener('click', () => {
      bookingModal.classList.remove('active');
      setTimeout(() => (bookingModal.style.display = 'none'), 400);
    });
  }

  // Click outside closes it
  window.addEventListener('click', e => {
    if (e.target === bookingModal) {
      bookingModal.classList.remove('active');
      setTimeout(() => (bookingModal.style.display = 'none'), 400);
    }
  });
}

/* ===== DYNAMIC SERVICE BACKGROUND ===== */
const serviceCards = document.querySelectorAll('.service-card');
const servicesBg = document.getElementById('services-bg');

// 💡 Add your background like data-bg="visual.jpg"
if (serviceCards && servicesBg) {
  serviceCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
      const bg = card.getAttribute('data-bg');
      if (bg) {
        servicesBg.style.background = `url('assets/img/${bg}') center/cover no-repeat`;
        servicesBg.style.opacity = 0.4;
      }
    });
    card.addEventListener('mouseleave', () => {
      servicesBg.style.opacity = 0.25;
    });
  });
}

/* ===== SCROLL REVEAL ===== */
const sections = document.querySelectorAll('.panel, .services-section');
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });
sections.forEach(s => observer.observe(s));

/* ===== SMOOTH SCROLL ===== */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    e.preventDefault();
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      window.scrollTo({
        top: target.offsetTop - 60,
        behavior: 'smooth'
      });
    }
  });
});
// Mini Shop functionality for index.html
document.addEventListener('DOMContentLoaded', function() {
  // Load products for mini shop
  fetch('assets/data/products.json')
    .then(res => res.json())
    .then(products => {
      const grid = document.getElementById('mini-shop-grid');
      
      // Take only first 4 products for the mini shop
      const featuredProducts = products.slice(0, 4);
      
      featuredProducts.forEach(prod => {
        const card = document.createElement('div');
        card.className = 'mini-product-card';
        card.innerHTML = `
          <img src="${prod.image}" alt="${prod.title}">
          <h4>${prod.title}</h4>
          <p class="bio">${prod.desc}</p>
          <div class="price">$${prod.price}</div>`
        grid.appendChild(card);
      });
    })
    .catch(err => {
      console.error('Failed to load products for mini shop:', err);
      document.getElementById('mini-shop-grid').innerHTML = '<p>Products coming soon...</p>';
    });
});