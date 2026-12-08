// script.js - works on all pages
// Each part checks that its element exists on the page before using it.

// ----- 1. Mobile menu button -----
const menuButton = document.getElementById('menu-button');
const navLinks = document.getElementById('nav-links');

menuButton.addEventListener('click', function () {
    // Add or remove the class "open" to show or hide the menu
    navLinks.classList.toggle('open');
});

// ----- 2. Hamper slider (home page) -----
const slides = document.getElementsByClassName('slide');
const nextButton = document.getElementById('next-button');
const prevButton = document.getElementById('prev-button');
const slideCount = document.getElementById('slide-count');
let currentSlide = 0;

// Hide every photo, then show only the one we want
function showSlide(index) {
    for (let i = 0; i < slides.length; i++) {
        slides[i].classList.add('hidden');
    }
    slides[index].classList.remove('hidden');
    slideCount.textContent = `Photo ${index + 1} of ${slides.length}`;
}

// Go to the next photo (the % sign sends us back to photo 1 after the last)
function goNext() {
    currentSlide = (currentSlide + 1) % slides.length;
    showSlide(currentSlide);
}

if (nextButton !== null) {
    nextButton.addEventListener('click', goNext);

    prevButton.addEventListener('click', function () {
        currentSlide = (currentSlide - 1 + slides.length) % slides.length;
        showSlide(currentSlide);
    });

    // Change the photo by itself every 5 seconds
    setInterval(goNext, 5000);
}

// ----- 3. Show more products (products page) -----
const moreButton = document.getElementById('more-button');
const moreProducts = document.getElementById('more-products');

if (moreButton !== null) {
    moreButton.addEventListener('click', function () {
        moreProducts.classList.toggle('hidden');

        if (moreProducts.classList.contains('hidden')) {
            moreButton.textContent = 'Show more products';
        } else {
            moreButton.textContent = 'Show fewer products';
        }
    });
}
