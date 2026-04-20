const themeToggle = document.getElementById("theme-toggle");
const typingText = document.getElementById("typing-text");
const revealElements = document.querySelectorAll(
  ".about-card, .project-card, .contact-card, .skill, .section-title",
);
const skillFills = document.querySelectorAll(".skill-fill");

const roles = [
  "Aspiring Web Developer",
  "Front-End Student",
  "Creative Coder",
  "Future Freelancer",
];

let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {
  const currentRole = roles[roleIndex];

  if (!isDeleting) {
    typingText.textContent = currentRole.substring(0, charIndex + 1);
    charIndex++;

    if (charIndex === currentRole.length) {
      isDeleting = true;
      setTimeout(typeEffect, 1200);
      return;
    }
  } else {
    typingText.textContent = currentRole.substring(0, charIndex - 1);
    charIndex--;

    if (charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
    }
  }

  setTimeout(typeEffect, isDeleting ? 50 : 100);
}

typeEffect();

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("light");

  if (document.body.classList.contains("light")) {
    themeToggle.textContent = "☀️";
  } else {
    themeToggle.textContent = "🌙";
  }
});

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
      }
    });
  },
  { threshold: 0.15 },
);

revealElements.forEach((el) => {
  el.classList.add("reveal");
  observer.observe(el);
});

const skillsSection = document.getElementById("skills");

const skillObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        skillFills.forEach((fill) => fill.classList.add("animate"));
      }
    });
  },
  { threshold: 0.3 },
);

skillObserver.observe(skillsSection);
