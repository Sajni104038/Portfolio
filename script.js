const toggleBtn = document.getElementById("darkModeToggle");
const body = document.body;

// Dark Mode Preference
if (localStorage.getItem("darkMode") === "enabled") {
  body.classList.add("dark");
  toggleBtn.textContent = "☀️";
}

toggleBtn.addEventListener("click", () => {
  body.classList.toggle("dark");

  if (body.classList.contains("dark")) {
    localStorage.setItem("darkMode", "enabled");
    toggleBtn.textContent = "☀️";
  } else {
    localStorage.setItem("darkMode", "disabled");
    toggleBtn.textContent = "🌙";
  }
});

// Section Fade-in on Scroll
const sections = document.querySelectorAll("section");

const revealOnScroll = () => {
  const triggerBottom = window.innerHeight * 0.8;

  sections.forEach(section => {
    const sectionTop = section.getBoundingClientRect().top;

    if (sectionTop < triggerBottom) {
      section.classList.add("show");
    }
  });
};

window.addEventListener("scroll", revealOnScroll);
revealOnScroll();
