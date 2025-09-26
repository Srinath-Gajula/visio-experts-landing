// NNavbar toggle (mobile menu)
navToggle.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

// Professionals slider (carousel)
const profSlider = document.getElementById("profSlider");
function profScroll(dir = 1) {
  if (!profSlider) return;
  const cardWidth = profSlider.children[0].offsetWidth + 20;
  profSlider.scrollBy({ left: dir * cardWidth, behavior: "smooth" });
}
document.querySelector(".prof-controls .next")?.addEventListener("click", () => profScroll(1));
document.querySelector(".prof-controls .prev")?.addEventListener("click", () => profScroll(-1));


// Testimonials slider
const testSlider = document.getElementById("testSlider");
function testScroll(dir = 1) {
  if (!testSlider) return;
  const cardWidth = testSlider.children[0].offsetWidth + 18;
  testSlider.scrollBy({ left: dir * cardWidth, behavior: "smooth" });
}
document.querySelector(".test-controls .next-t")?.addEventListener("click", () => testScroll(1));
document.querySelector(".test-controls .prev-t")?.addEventListener("click", () => testScroll(-1));

// FAQ accordion
document.querySelectorAll(".faq-question").forEach((btn) => {
  btn.addEventListener("click", () => {
    const item = btn.parentElement;
    document.querySelectorAll(".faq-item").forEach((faq) => {
      if (faq !== item) faq.classList.remove("active");
    });
    item.classList.toggle("active");
  });
});

// Tabs switching (update content dynamically later)
document.querySelectorAll(".tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    document.querySelectorAll(".tab").forEach((t) => t.classList.remove("active"));
    tab.classList.add("active");
    // TODO: Change .payment-left text + .phone-card img based on tab clicked
  });
});

// Keyboard arrows for sliders
document.addEventListener("keydown", (e) => {
  if (e.key === "ArrowRight") {
    profScroll(1);
    testScroll(1);
  }
  if (e.key === "ArrowLeft") {
    profScroll(-1);
    testScroll(-1);
  }
});
