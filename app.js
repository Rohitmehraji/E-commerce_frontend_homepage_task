/* app.js */

// --- HERO CAROUSEL logic ---
const slides = document.querySelectorAll('.carousel-slide');
let currentSlide = 0;
const nextBtn = document.getElementById('next-slide');
const prevBtn = document.getElementById('prev-slide');
let carouselTimer = null;

function showSlide(idx) {
  slides.forEach((s, i) => s.classList.toggle('active', i === idx));
  currentSlide = idx;
}
function nextSlide() {
  showSlide((currentSlide + 1) % slides.length);
}
function prevSlide() {
  showSlide((currentSlide - 1 + slides.length) % slides.length);
}
nextBtn.addEventListener('click', () => { nextSlide(); resetCarouselTimer(); });
prevBtn.addEventListener('click', () => { prevSlide(); resetCarouselTimer(); });

function resetCarouselTimer() {
  if (carouselTimer) clearInterval(carouselTimer);
  carouselTimer = setInterval(nextSlide, 5500); // Auto every 5.5 sec
}
resetCarouselTimer();
showSlide(currentSlide);

// --- KEYBOARD ACCESSIBILITY for carousel ---
document.querySelector('.hero-carousel').addEventListener('keydown', (e) => {
  if (e.key === 'ArrowLeft') prevSlide();
  if (e.key === 'ArrowRight') nextSlide();
});

// --- CART/WISHLIST logic (persist via localStorage, badge update) ---
const cartBtn = document.querySelector('.icon-cart').parentElement;
const cartCount = document.getElementById('cart-count');
// Fake "Add to Cart" on product buttons
document.querySelectorAll('.product-card .add-cart').forEach((btn, idx) => {
  btn.addEventListener('click', () => {
    addToCart(idx);
  });
});
function getCart() {
  try { return JSON.parse(localStorage.getItem('cart')) || []; } catch { return []; }
}
function saveCart(cart) {
  localStorage.setItem('cart', JSON.stringify(cart));
  cartCount.textContent = cart.length;
}
function addToCart(idx) {
  let cart = getCart();
  if (!cart.includes(idx)) cart.push(idx);
  saveCart(cart);
  cartCount.textContent = cart.length;
  cartBtn.classList.add('pulse');
  setTimeout(() => cartBtn.classList.remove('pulse'), 400);
}
// On page load
saveCart(getCart());

// --- WISHLIST logic (simple, per session) ---
const wishBtn = document.querySelector('.icon-heart').parentElement;
let wishlist = [];
wishBtn.addEventListener('click', () => {
  window.alert("Wishlist feature: All trending products auto-saved for you!");
  wishlist = Array.from(document.querySelectorAll('.badge.trending')).map((b) => b.textContent);
});

// --- NEWSLETTER SUBSCRIBE ---
const newsletterForm = document.getElementById('newsletter-form');
newsletterForm.addEventListener('submit', (evt) => {
  evt.preventDefault();
  const email = newsletterForm['email'].value;
  if (!/\S+@\S+\.\S+/.test(email)) {
    window.alert('Please enter a valid email address!');
    newsletterForm['email'].focus();
    return;
  }
  window.alert('Thank you for subscribing! You will get all latest Flipkart beauty trends.');
  newsletterForm.reset();
});

// --- MOCK SEARCH interaction ---
const searchBtn = document.querySelector('.icon-search').parentElement;
searchBtn.addEventListener('click', () => {
  const query = prompt('Search beauty, skincare, makeup, or brand:');
  if (query) {
    window.open(`https://www.flipkart.com/search?q=${encodeURIComponent(query)}`, '_blank');
  }
});

// --- Accessibility: Focus outlines, skip nav ---
// Already handled in CSS for focus
// Add skip navigation for screen readers if needed
const skipNav = document.createElement('a');
skipNav.href = "#main-content";
skipNav.textContent = "Skip to main content";
skipNav.className = "skip-nav";
skipNav.style.position = "absolute";
skipNav.style.top = "0";
skipNav.style.left = "0";
skipNav.style.background = "#fff";
skipNav.style.color = "#315fff";
skipNav.style.padding = "8px";
skipNav.style.zIndex = "50";
document.body.insertBefore(skipNav, document.body.firstChild);

// --- Responsive tweaks for JS components if needed ---
// (None required, handled via CSS)
