// Mobile Navigation
const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

menuToggle.addEventListener("click", () => {
  const isOpen = navMenu.classList.toggle("open");

  menuToggle.setAttribute("aria-expanded", String(isOpen));

  menuToggle.setAttribute(
    "aria-label",
    isOpen ? "Close navigation" : "Open navigation"
  );
});

// Close mobile menu when clicking a navigation link
navMenu.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// Automatically update copyright year
document.getElementById("year").textContent = new Date().getFullYear();

// Reveal animations on scroll
const revealItems = document.querySelectorAll(
  ".section-label, .about-content, .about-stats, .section-heading, .skill-card, .project-card, .education-layout, .contact-main"
);

// Add animation class
revealItems.forEach(item => {
  item.classList.add("reveal");
});

// Intersection Observer for scroll animations
if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12
    }
  );

  revealItems.forEach(item => {
    revealObserver.observe(item);
  });
} else {
  // Fallback for older browsers
  revealItems.forEach(item => {
    item.classList.add("visible");
  });
}