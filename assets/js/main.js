/*===== MENU SHOW =====*/
const showMenu = (toggleId, navId) => {
  const toggle = document.getElementById(toggleId),
    nav = document.getElementById(navId);

  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      nav.classList.toggle("show");
    });
  }
};
showMenu("nav-toggle", "nav-menu");

/*==================== REMOVE MENU MOBILE ====================*/
const navLink = document.querySelectorAll(".nav__link");

function linkAction() {
  const navMenu = document.getElementById("nav-menu");
  // When we click on each nav__link, we remove the show-menu class
  navMenu.classList.remove("show");
}
navLink.forEach((n) => n.addEventListener("click", linkAction));

/*==================== SCROLL SECTIONS ACTIVE LINK ====================*/
const sections = document.querySelectorAll("section[id]");
// const navDir = document.querySelector(".nav__dir");

const scrollActive = () => {
  const scrollDown = window.scrollY;

  sections.forEach((current) => {
    const sectionHeight = current.offsetHeight,
      sectionTop = current.offsetTop - 58,
      sectionId = current.getAttribute("id"),
      sectionsClass = document.querySelector(
        ".nav__menu a[href*=" + sectionId + "]"
      );

    if (scrollDown > sectionTop && scrollDown <= sectionTop + sectionHeight) {
      sectionsClass.classList.add("active-link");
      // navDir.textContent = `~/${sectionId}`;
    } else {
      sectionsClass.classList.remove("active-link");
    }
  });
};
window.addEventListener("scroll", scrollActive);

/*===== SCROLL REVEAL ANIMATION =====*/
if (typeof ScrollReveal !== "undefined") {
  const sr = ScrollReveal({
    origin: "top",
    distance: "28px",
    duration: 650,
    delay: 120,
    easing: "cubic-bezier(0.2, 0.7, 0.2, 1)",
    reset: false,
  });

  // Home
  sr.reveal(".home__data", {});
  sr.reveal(".home__img", { delay: 250, origin: "bottom" });
  sr.reveal(".home__social-icon", { interval: 120, origin: "bottom" });

  // Section headers
  sr.reveal(".sec-head", {});

  // About
  sr.reveal(".about__media", { origin: "left" });
  sr.reveal(".about__body", { origin: "right" });

  // Skills
  sr.reveal(".domain", { interval: 90 });
  sr.reveal(".tools__row", { interval: 80 });

  // Experience
  sr.reveal(".tl-item", { interval: 90, origin: "bottom" });

  // Research
  sr.reveal(".research__main", { origin: "left" });
  sr.reveal(".panel", { interval: 100, origin: "right" });

  // Projects
  sr.reveal(".proj", { interval: 90, origin: "bottom" });

  // Contact
  sr.reveal(".contact__intro", { origin: "left" });
  sr.reveal(".contact__form", { origin: "right" });
}
