
/* Jolly Bee Ornaments - Main JavaScript */


/* Navigation */

function showSection(sectionId) {
    const sections = document.querySelectorAll("main section");
    const navLinks = document.querySelectorAll(".nav-link");

    const selectedSection = document.getElementById(sectionId);

    if (!selectedSection || !selectedSection.matches("main section")) {
        sectionId = "home";
    }

    sections.forEach(function(section) {
        section.hidden = section.id !== sectionId;
    });

    navLinks.forEach(function(link) {
        link.classList.toggle(
            "active",
            link.dataset.section === sectionId
        );
    });
}

// Handle navigation clicks, including dynamically loaded links
document.addEventListener("click", function(event) {
    const link = event.target.closest(".nav-link");

    if (link) {
        event.preventDefault();

        const sectionId = link.dataset.section;

        showSection(sectionId);
        window.history.pushState(null, "", "#" + sectionId);
    }
});

// Handle browser back and forward buttons
window.addEventListener("popstate", function() {
    const sectionId = window.location.hash.substring(1);
    showSection(sectionId);
});

// Display the correct section when the page loads
window.addEventListener("DOMContentLoaded", function() {
    const sectionId = window.location.hash.substring(1);
    showSection(sectionId || "home");
});

// Also initialize after the page and included components have loaded
window.addEventListener("load", function() {
    const sectionId = window.location.hash.substring(1);
    showSection(sectionId || "home");
});


/* Character Counter */

const messageInput = document.getElementById("ornament-name");
const characterCount = document.getElementById("character-count");

if (messageInput && characterCount) {
    messageInput.addEventListener("input", function() {
        const remaining = messageInput.maxLength - messageInput.value.length;

        characterCount.textContent = remaining + " characters remaining";
    });
}


/* Ornament Slideshow */

const ornaments = [
    {
        image: "images/one.webp",
        alt: "Heart-shaped personalized Christmas ornament",
        caption: "Heart-Shaped Ornament"
    },
    {
        image: "images/two.webp",
        alt: "Square personalized Christmas ornament",
        caption: "Square Christmas Ornament"
    },
    {
        image: "images/three.webp",
        alt: "Circle-shaped personalized Christmas ornament",
        caption: "Round Christmas Ornament"
    }
];

let currentSlide = 0;

const slideshowImage = document.getElementById("slideshow-image");
const slideshowCaption = document.getElementById("slideshow-caption");
const previousButton = document.getElementById("previous-slide");
const nextButton = document.getElementById("next-slide");

function displaySlide() {
    if (slideshowImage && slideshowCaption) {
        slideshowImage.src = ornaments[currentSlide].image;
        slideshowImage.alt = ornaments[currentSlide].alt;
        slideshowCaption.textContent = ornaments[currentSlide].caption;
    }
}

if (previousButton && nextButton) {
    previousButton.addEventListener("click", function() {
        currentSlide--;

        if (currentSlide < 0) {
            currentSlide = ornaments.length - 1;
        }

        displaySlide();
    });

    nextButton.addEventListener("click", function() {
        currentSlide++;

        if (currentSlide >= ornaments.length) {
            currentSlide = 0;
        }

        displaySlide();
    });

    displaySlide();
}



/* Frequently Asked Questions */

const faqQuestions = document.querySelectorAll(".faq-question");

faqQuestions.forEach(function(question) {
    question.addEventListener("click", function() {
        const answer = question.nextElementSibling;

        if (answer) {
            answer.hidden = !answer.hidden;
        }
    });
});
