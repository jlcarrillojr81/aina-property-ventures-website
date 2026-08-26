// Mobile menu toggle
const menuButton = document.getElementById("mobile-menu-button");
const menuPanel = document.getElementById("mobile-menu");
const menuIconOpen = document.getElementById("menu-icon-open");
const menuIconClose = document.getElementById("menu-icon-close");

if (menuButton && menuPanel) {
  menuButton.addEventListener("click", () => {
    const isOpen = !menuPanel.classList.contains("hidden");

    menuPanel.classList.toggle("hidden");
    menuButton.setAttribute("aria-expanded", String(!isOpen));
    menuIconOpen.classList.toggle("hidden");
    menuIconClose.classList.toggle("hidden");
  });

  menuPanel.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      menuPanel.classList.add("hidden");
      menuButton.setAttribute("aria-expanded", "false");
      menuIconOpen.classList.remove("hidden");
      menuIconClose.classList.add("hidden");
    });
  });
}

// Dynamic footer year
const footerYear = document.getElementById("footer-year");
if (footerYear) {
  footerYear.textContent = new Date().getFullYear();
}
