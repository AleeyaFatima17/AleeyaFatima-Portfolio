// Update the footer year automatically.
document.getElementById("year").textContent = new Date().getFullYear();

// Close the mobile navigation after selecting a section.
document.querySelectorAll("#navLinks .nav-link").forEach((link) => {
  link.addEventListener("click", () => {
    const menu = document.getElementById("navLinks");
    if (menu.classList.contains("show")) {
      bootstrap.Collapse.getOrCreateInstance(menu).hide();
    }
  });
});

// Client-side contact form validation.
const contactForm = document.getElementById("contactForm");
const feedback = document.getElementById("formFeedback");

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  event.stopPropagation();

  if (!contactForm.checkValidity()) {
    contactForm.classList.add("was-validated");
    feedback.textContent = "Please correct the highlighted fields.";
    feedback.className = "form-feedback mt-3 text-danger";
    return;
  }

  contactForm.classList.add("was-validated");
  feedback.textContent = "Your details are valid. Connect this form to a backend to deliver the message.";
  feedback.className = "form-feedback mt-3 text-success";
  contactForm.reset();
  contactForm.classList.remove("was-validated");
});

// Filter academic and internship project cards by category.
const filterButtons = document.querySelectorAll("[data-filter]");
const projectItems = document.querySelectorAll(".project-item");
filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const selected = button.dataset.filter;
    filterButtons.forEach((item) => {
      item.classList.remove("active", "btn-primary");
      item.classList.add("btn-outline-secondary");
    });
    button.classList.add("active", "btn-primary");
    button.classList.remove("btn-outline-secondary");
    projectItems.forEach((card) => {
      card.hidden = selected !== "all" && card.dataset.category !== selected;
    });
  });
});
