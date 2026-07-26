const track = document.querySelector(".slider-track");
const slides = document.querySelectorAll(".slider-track img");
const prevBtn = document.querySelector(".prev");
const nextBtn = document.querySelector(".next");
const dotsContainer = document.querySelector(".dots");
const slider = document.querySelector(".slider");

let currentIndex = 0;
const totalSlides = slides.length;

// Create navigation dots
slides.forEach((_, index) => {
    const dot = document.createElement("span");
    dot.classList.add("dot");

    if (index === 0) {
        dot.classList.add("active");
    }

    dot.addEventListener("click", () => {
        currentIndex = index;
        updateSlider();
        restartAutoSlide();
    });

    dotsContainer.appendChild(dot);
});

const dots = document.querySelectorAll(".dot");

// Update slider position
function updateSlider() {
    track.style.transform = `translateX(-${currentIndex * 100}%)`;

    dots.forEach(dot => dot.classList.remove("active"));
    dots[currentIndex].classList.add("active");
}

// Next slide
function nextSlide() {
    currentIndex++;

    if (currentIndex >= totalSlides) {
        currentIndex = 0;
    }

    updateSlider();
}

// Previous slide
function prevSlide() {
    currentIndex--;

    if (currentIndex < 0) {
        currentIndex = totalSlides - 1;
    }

    updateSlider();
}

// Button events
nextBtn.addEventListener("click", () => {
    nextSlide();
    restartAutoSlide();
});

prevBtn.addEventListener("click", () => {
    prevSlide();
    restartAutoSlide();
});

// Auto slide every 3 seconds
let autoSlide = setInterval(nextSlide, 3000);

// Pause when mouse is over slider
slider.addEventListener("mouseenter", () => {
    clearInterval(autoSlide);
});

// Resume when mouse leaves
slider.addEventListener("mouseleave", () => {
    restartAutoSlide();
});

// Restart timer after manual navigation
function restartAutoSlide() {
    clearInterval(autoSlide);
    autoSlide = setInterval(nextSlide, 3000);
}