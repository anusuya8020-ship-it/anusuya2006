document.addEventListener("DOMContentLoaded", function () {
  console.log("Portfolio Loaded Successfully!");

  // Smooth scroll navigation
  const links = document.querySelectorAll("nav a");

  links.forEach(link => {
    link.addEventListener("click", function (e) {
      e.preventDefault();

      const targetId = this.getAttribute("href");
      const targetSection = document.querySelector(targetId);

      if (targetSection) {
        targetSection.scrollIntoView({
          behavior: "smooth"
        });
      }
    });
  });

  // Simple fade-in effect on scroll
  const sections = document.querySelectorAll("section");

  function revealSections() {
    sections.forEach(section => {
      const rect = section.getBoundingClientRect();
      if (rect.top < window.innerHeight - 100) {
        section.style.opacity = 1;
        section.style.transform = "translateY(0)";
        section.style.transition = "all 0.6s ease";
      }
    });
  }

  window.addEventListener("scroll", revealSections);
  revealSections();
});
