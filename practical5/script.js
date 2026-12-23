// Update footer year dynamically
document.getElementById("year").textContent = new Date().getFullYear();

// Mobile navigation toggle
const menuToggle = document.getElementById("menu-toggle");
const navMenu = document.getElementById("nav-menu");

menuToggle.addEventListener("click", () => {
  const isOpen = navMenu.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

// Close mobile menu when a link is clicked
navMenu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// Contact form validation & feedback
const contactForm = document.getElementById("contact-form");
const feedback = document.getElementById("form-feedback");

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = document.getElementById("c-name").value.trim();
  const email = document.getElementById("c-email").value.trim();
  const message = document.getElementById("c-message").value.trim();

  if (!name || !email || !message) {
    feedback.textContent = "Please fill in your name, email, and message.";
    feedback.className = "form-feedback feedback-err";
    feedback.hidden = false;
    return;
  }

  if (!email.includes("@")) {
    feedback.textContent = "Please enter a valid email address.";
    feedback.className = "form-feedback feedback-err";
    feedback.hidden = false;
    return;
  }

  feedback.textContent = `Thank you, ${name}! Your message has been recorded.`;
  feedback.className = "form-feedback feedback-ok";
  feedback.hidden = false;
  contactForm.reset();
});