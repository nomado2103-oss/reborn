const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelectorAll(".site-nav a");
const revealTargets = document.querySelectorAll(".reveal");
const imageSlots = document.querySelectorAll(".image-slot");

if (navToggle) {
  navToggle.addEventListener("click", () => {
    const isOpen = document.body.classList.toggle("nav-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
    navToggle.setAttribute("aria-label", isOpen ? "メニューを閉じる" : "メニューを開く");
  });
}

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    document.body.classList.remove("nav-open");
    if (navToggle) {
      navToggle.setAttribute("aria-expanded", "false");
      navToggle.setAttribute("aria-label", "メニューを開く");
    }
  });
});

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.16,
    rootMargin: "0px 0px -40px",
  }
);

revealTargets.forEach((target) => {
  revealObserver.observe(target);
});

imageSlots.forEach((slot) => {
  const imageValue = getComputedStyle(slot).getPropertyValue("--image").trim();
  const match = imageValue.match(/url\(["']?(.+?)["']?\)/);

  if (!match) {
    return;
  }

  const tester = new Image();
  tester.onload = () => slot.classList.add("has-image");
  tester.src = match[1];
});
