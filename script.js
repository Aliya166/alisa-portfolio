const menuButton = document.querySelector(".menu-button");
const mobileMenu = document.querySelector(".mobile-menu");
const mobileMenuLinks = document.querySelectorAll(".mobile-menu a");
const revealElements = document.querySelectorAll(".reveal");


function closeMenu() {
  menuButton.classList.remove("active");
  mobileMenu.classList.remove("open");

  document.body.classList.remove("menu-open");

  menuButton.setAttribute("aria-expanded", "false");
}


menuButton.addEventListener("click", () => {
  const menuIsOpen = mobileMenu.classList.toggle("open");

  menuButton.classList.toggle("active", menuIsOpen);
  document.body.classList.toggle("menu-open", menuIsOpen);

  menuButton.setAttribute(
    "aria-expanded",
    String(menuIsOpen)
  );
});


mobileMenuLinks.forEach((link) => {
  link.addEventListener("click", closeMenu);
});


window.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeMenu();
  }
});


const revealObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) {
        return;
      }

      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    });
  },
  {
    threshold: 0.12
  }
);


revealElements.forEach((element) => {
  revealObserver.observe(element);
});