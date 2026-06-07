const tabs = document.querySelectorAll("[data-menu-tab]");
const panels = document.querySelectorAll(".menu-panel");
const heroSlides = document.querySelectorAll(".hero-slide");
const heroDots = document.querySelectorAll("[data-hero-dot]");
const videoCards = document.querySelectorAll("[data-video-id]");

let heroIndex = 0;
let heroTimer;

const showHeroSlide = (index) => {
  heroIndex = (index + heroSlides.length) % heroSlides.length;

  heroSlides.forEach((slide, slideIndex) => {
    slide.classList.toggle("is-active", slideIndex === heroIndex);
  });

  heroDots.forEach((dot, dotIndex) => {
    dot.classList.toggle("is-active", dotIndex === heroIndex);
  });
};

const startHeroSlider = () => {
  if (heroSlides.length < 2) return;

  window.clearInterval(heroTimer);
  heroTimer = window.setInterval(() => {
    showHeroSlide(heroIndex + 1);
  }, 4800);
};

const revealInside = (root = document) => {
  root.querySelectorAll(".soft-reveal").forEach((element) => {
    element.classList.add("is-visible");
  });
};

const initSoftReveal = () => {
  const selectors = [
    ".quick-info dl > div",
    ".sake-copy",
    ".sake-board > div",
    ".section-head",
    ".feature",
    ".instagram-flow-head",
    ".instagram-flow",
    ".voice",
    ".menu-tabs",
    ".drink-lead",
    ".menu-list article",
    ".menu-note",
    ".gallery figure",
    ".movie-card",
    ".access-copy",
    ".map",
  ];

  const targets = document.querySelectorAll(selectors.join(","));

  targets.forEach((target, index) => {
    target.classList.add("soft-reveal");
    target.style.setProperty("--reveal-delay", `${Math.min((index % 5) * 0.12, 0.48)}s`);
  });

  if (!("IntersectionObserver" in window)) {
    revealInside();
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    },
    {
      rootMargin: "0px 0px -12% 0px",
      threshold: 0.14,
    },
  );

  targets.forEach((target) => observer.observe(target));
};

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const target = tab.dataset.menuTab;

    tabs.forEach((item) => {
      const selected = item === tab;
      item.classList.toggle("is-active", selected);
      item.setAttribute("aria-selected", String(selected));
    });

    panels.forEach((panel) => {
      const selected = panel.id === target;
      panel.classList.toggle("is-active", selected);
      panel.hidden = !selected;

      if (selected) {
        revealInside(panel);
      }
    });
  });
});

heroDots.forEach((dot) => {
  dot.addEventListener("click", () => {
    showHeroSlide(Number(dot.dataset.heroDot));
    startHeroSlider();
  });
});

videoCards.forEach((card) => {
  card.addEventListener("click", (event) => {
    event.preventDefault();

    const iframe = document.createElement("iframe");
    iframe.src = `https://www.youtube.com/embed/${card.dataset.videoId}?autoplay=1`;
    iframe.title = card.getAttribute("aria-label") || "Bangeya video";
    iframe.allow =
      "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
    iframe.allowFullscreen = true;

    card.replaceWith(iframe);
  });
});

initSoftReveal();
startHeroSlider();
