const slides = document.querySelectorAll('.slide');
const heroText = document.querySelector('.hero-text');
const navbar = document.getElementById('navbar');

let current = 0;

// Show a specific slide
function showSlide(index) {
  slides.forEach((slide, i) => {
    slide.classList.toggle('active', i === index);
  });

  // Hero text fade-in every slide change
  heroText.classList.remove('show');
  // Slight delay for fade-in effect
  setTimeout(() => {
    heroText.classList.add('show');
  }, 50);
}

// Next slide
function nextSlide() {
  current = (current + 1) % slides.length;
  showSlide(current);
}

// Auto slide every 3 seconds
setInterval(nextSlide, 3000);

// Sticky navbar on scroll
window.addEventListener('scroll', () => {
  if (window.scrollY > 20) {
    navbar.classList.add('show');
  } else {
    navbar.classList.remove('show');
  }
});

// Show first slide and text on load
showSlide(current);
heroText.classList.add('show');