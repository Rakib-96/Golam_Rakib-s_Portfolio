// Cache the decorative spotlight, navigation links, and sections to track.
const spotlight = document.querySelector(".spotlight");
const navLinks = [...document.querySelectorAll(".nav-link")];
const sections = [...document.querySelectorAll("main section[id]")];

// On devices with a precise pointer, move the glow to follow the cursor.
window.addEventListener("pointermove", (event) => {
  if (!window.matchMedia("(pointer: fine)").matches) return;

  const overProfilePicture =
    event.target instanceof Element &&
    event.target.closest(".profile-picture") !== null;

  if (overProfilePicture) {
    spotlight.style.opacity = "0";
    return;
  }

  spotlight.style.opacity = "1";
  spotlight.style.left = `${event.clientX}px`;
  spotlight.style.top = `${event.clientY}px`;
});

// Observe section visibility so the sidebar highlights the current destination.
const observer = new IntersectionObserver(
  (entries) => {
    // Choose the visible section occupying the largest share of its observer area.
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
  // Start updating near the middle of the viewport to avoid rapid nav changes.
  {
    rootMargin: "-20% 0px -55%",
    threshold: [0.05, 0.25, 0.5],
  }
);

// Register every identified content section with the visibility observer.
sections.forEach((section) => observer.observe(section));

const certificateDialog = document.querySelector(".certificate-modal");
const certificatePreview = certificateDialog.querySelector(".certificate-modal-image");
const certificateDialogClose = certificateDialog.querySelector(".certificate-modal-close");

document.querySelectorAll(".certificate-card").forEach((certificateLink) => {
  certificateLink.addEventListener("click", (event) => {
    event.preventDefault();

    const thumbnail = certificateLink.querySelector(".certificate-thumbnail");
    certificatePreview.src = certificateLink.href;
    certificatePreview.alt = thumbnail.alt;
    certificateDialog.showModal();
  });
});

certificateDialogClose.addEventListener("click", () => certificateDialog.close());

certificateDialog.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;

  event.preventDefault();
  certificateDialog.close();
});

certificateDialog.addEventListener("click", (event) => {
  if (event.target === certificateDialog) certificateDialog.close();
});

certificateDialog.addEventListener("close", () => {
  certificatePreview.removeAttribute("src");
  certificatePreview.alt = "";
});
