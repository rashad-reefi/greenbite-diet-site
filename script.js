// Open and close the menu on small screens
const menuButton = document.getElementById("menu-button");
const mobileMenu = document.getElementById("mobile-menu");

menuButton.addEventListener("click", function () {
  mobileMenu.classList.toggle("hidden");
});

// Contact / newsletter form
const form = document.getElementById("signup-form");

if (form) {
  form.addEventListener("submit", function (event) {
    event.preventDefault();
    document.getElementById("form-message").textContent = "شكرًا! انسجّل اشتراكك.";
    form.reset();
  });
}
