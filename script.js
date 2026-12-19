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

// Back to top button (appears at the end of the page)
const topButton = document.getElementById("top-button");

window.addEventListener("scroll", function () {
  // Show the button only when the user reaches the bottom of the page
  const atBottom = window.scrollY + window.innerHeight >= document.body.scrollHeight - 50;

  if (atBottom) {
    topButton.classList.remove("hidden");
  } else {
    topButton.classList.add("hidden");
  }
});

topButton.addEventListener("click", function () {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// Dark mode button
const themeButton = document.getElementById("theme-button");

if (document.documentElement.classList.contains("dark")) {
  themeButton.textContent = "☀️";
}

themeButton.addEventListener("click", function () {
  document.documentElement.classList.toggle("dark");

  if (document.documentElement.classList.contains("dark")) {
    localStorage.setItem("theme", "dark");
    themeButton.textContent = "☀️";
  } else {
    localStorage.setItem("theme", "light");
    themeButton.textContent = "🌙";
  }
});
