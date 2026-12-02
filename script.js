const spotlight = document.querySelector(".spotlight");
const navLinks = [...document.querySelectorAll(".nav-link")];
const sections = [...document.querySelectorAll("main section[id]")];

window.addEventListener("pointermove", (event) => {
  if (window.matchMedia("(pointer: fine)").matches) {
    spotlight.style.opacity = "1";
    spotlight.style.left = `${event.clientX}px`;
    spotlight.style.top = `${event.clientY}px`;
  }
});

const observer = new IntersectionObserver(
  (entries) => {
    const visible = entries
      .filter((entry) => entry.isIntersecting)
      .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

    if (!visible) return;

    navLinks.forEach((link) => {
      link.classList.toggle(
        "active",
        link.getAttribute("href") === `#${visible.target.id}`
      );
    });
  },
  {
    rootMargin: "-20% 0px -55%",
    threshold: [0.05, 0.25, 0.5],
  }
);

sections.forEach((section) => observer.observe(section));
