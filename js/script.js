// ========================================
// PORTFOLIO JAVASCRIPT
// ========================================

console.log("Welcome to Abdullah's Portfolio!");

// ========================================
// CONTACT FORM FUNCTIONALITY
// ========================================

const contactForm = document.getElementById("contact-form");

if (contactForm) {
  contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const subject = document.getElementById("subject").value.trim();
    const message = document.getElementById("message").value.trim();

    const recipient = "YOUR_EMAIL@gmail.com";

    const body = `
Name: ${name}
Email: ${email}

Message:
${message}
        `;

    const mailtoLink = `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    window.location.href = mailtoLink;
  });
}

// ========================================
// MOBILE NAVIGATION MENU
// ========================================

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

if (menuToggle && navLinks) {
  // Open and close mobile menu

  menuToggle.addEventListener("click", function () {
    navLinks.classList.toggle("active");
  });

  // Close menu after clicking a navigation link

  document.querySelectorAll(".nav-links a").forEach(function (link) {
    link.addEventListener("click", function () {
      navLinks.classList.remove("active");
    });
  });
}

// ========================================
// SCROLL REVEAL ANIMATION
// ========================================

const revealElements = document.querySelectorAll(
  ".about, .skills, .projects, .education, .experience, .contact",
);

function revealOnScroll() {
  revealElements.forEach(function (element) {
    const windowHeight = window.innerHeight;

    const elementTop = element.getBoundingClientRect().top;

    if (elementTop < windowHeight - 100) {
      element.classList.add("active");
    }
  });
}

// Add reveal class to sections

revealElements.forEach(function (element) {
  element.classList.add("reveal");
});

// Listen for scrolling

window.addEventListener("scroll", revealOnScroll);

// Run once when the website loads

revealOnScroll();
