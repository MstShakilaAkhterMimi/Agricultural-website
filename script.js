document.querySelectorAll(".current-year").forEach(function (item) {
  item.textContent = new Date().getFullYear();
});

const contactForm = document.getElementById("contactForm");

if (contactForm) {
  contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const message = document.getElementById("formMessage");
    message.textContent = "Thank you! Your form is valid. This demo does not send or store messages.";
    message.className = "mt-3 mb-0 text-success fw-semibold";

    contactForm.reset();
  });
}
