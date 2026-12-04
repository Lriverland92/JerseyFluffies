
const button = document.querySelector(".menu-button");
const list = document.querySelector("#primary-nav");

// Enable JavaScript styling only after the page loads.
if (button && list) {
  document.documentElement.classList.add("js");

  // Show the menu button when JavaScript is available.
  button.hidden = false;

  // Start with the mobile menu closed.
  function setMenuOpen(isOpen) {
    button.setAttribute("aria-expanded", String(isOpen));
    list.dataset.open = String(isOpen);
  }

  setMenuOpen(false);

  // Open or close the menu when the button is clicked.
  button.addEventListener("click", () => {
    const isOpen = button.getAttribute("aria-expanded") === "true";
    setMenuOpen(!isOpen);
  });

  // Close the menu with Escape and return focus to the button.
  document.addEventListener("keydown", (event) => {
    if (
      event.key === "Escape" &&
      button.getAttribute("aria-expanded") === "true"
    ) {
      setMenuOpen(false);
      button.focus();
    }
  });
}
