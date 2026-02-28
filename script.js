const typingTarget = document.querySelector(".typing");
const sections = document.querySelectorAll(".reveal");

if (typingTarget) {
  const text = typingTarget.dataset.text || "";
  let index = 0;

  const type = () => {
    typingTarget.textContent = text.slice(0, index);
    index += 1;
    if (index <= text.length) {
      setTimeout(type, 80);
    }
  };

  type();
}

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.2 }
);

sections.forEach((section) => observer.observe(section));
