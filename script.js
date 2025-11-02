const images = [
    "https://images.unsplash.com/photo-1507525428034-b723cf961d3e", 
];

let current = 0;
const hero = document.getElementById("hero-section");

// Set initial background
hero.style.backgroundImage = `url('${images[current]}')`;

// Change background every 5 sec
setInterval(() => {
    current = (current + 1) % images.length;
    hero.style.backgroundImage = `url('${images[current]}')`;
}, 5000);
// --- HERO SECTION SLIDER LOGIC ---
const heroSliderContainer = document.querySelector('.hero-slider-container');
const heroSlides = document.querySelectorAll('.hero-slide');
const heroDestName = document.getElementById('destination-name');
const destinationNames = ['Amritsar', 'Udaipur', 'Haridwar', 'Darjeeling', 'Manali'];

let currentHeroSlide = 0;

function updateHeroSlider() {
    heroSliderContainer.style.transform = `translateX(${-currentHeroSlide * 100}vw)`;
    heroDestName.textContent = destinationNames[currentHeroSlide];
}

// Auto-slides every 5 seconds
setInterval(() => {
    currentHeroSlide = (currentHeroSlide + 1) % heroSlides.length;
    updateHeroSlider();
}, 5000);

// Hero navigation buttons
document.getElementById('next-btn').addEventListener('click', () => {
    currentHeroSlide = (currentHeroSlide + 1) % heroSlides.length;
    updateHeroSlider();
});

document.getElementById('prev-btn').addEventListener('click', () => {
    currentHeroSlide = (currentHeroSlide - 1 + heroSlides.length) % heroSlides.length;
    updateHeroSlider();
});

// --- SCROLLING LOGIC ---
const discoverMoreBtn = document.getElementById('discover-more-btn');
const categoriesSection = document.getElementById('categories-section');

discoverMoreBtn.addEventListener('click', () => {
    categoriesSection.scrollIntoView({
        behavior: 'smooth'
    });
});
document.addEventListener('DOMContentLoaded', () => {

    // You can add an event listener to the content cards to make them interactive.
    // For example, when a card is clicked, you could show a modal with more details.
    const contentCards = document.querySelectorAll('.content-card');

    contentCards.forEach(card => {
        card.addEventListener('click', () => {
            // Get the heading of the card to know what was clicked.
            const heading = card.querySelector('h3').textContent;
            console.log(`User clicked on: ${heading}`);

            // In a real-world application, you could use this click event
            // to load more information about the festival, food, dance, or music.
            // For now, this is a simple log to show it's working.

            // You could also trigger a modal or a new page load here.
            // For example:
            // window.location.href = `details.html?item=${encodeURIComponent(heading)}`;
        });
    });

    // Example of a simple hover effect using JavaScript (CSS is usually better for this)
    contentCards.forEach(card => {
        card.addEventListener('mouseover', () => {
            card.style.transform = 'translateY(-10px)';
            card.style.boxShadow = '0 10px 20px rgba(0,0,0,0.2)';
        });

        card.addEventListener('mouseout', () => {
            card.style.transform = 'translateY(0)';
            card.style.boxShadow = '0 6px 12px rgba(0,0,0,0.1)';
        });
    });
});
//---Booking-Section---
document.addEventListener('DOMContentLoaded', () => {
    const tripTypeButtons = document.querySelectorAll('.trip-type');
    const returnInput = document.getElementById('return');

    tripTypeButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove 'active' class from all buttons
            tripTypeButtons.forEach(btn => btn.classList.remove('active'));
            // Add 'active' class to the clicked button
            button.classList.add('active');

            // Check if the clicked button is 'One Way'
            if (button.textContent.includes('One Way')) {
                returnInput.disabled = true;
                returnInput.placeholder = '';
            } else {
                returnInput.disabled = false;
                returnInput.placeholder = 'Return';
            }
        });
    });
});