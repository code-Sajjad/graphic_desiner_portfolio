// =============================================
// PRELOADER
// =============================================
let loadPercent = 0;
const percentEl = document.querySelector(".preloader-percent");

const preloaderInterval = setInterval(() => {
  loadPercent += Math.floor(Math.random() * 15) + 5;
  if (loadPercent > 100) loadPercent = 100;
  percentEl.textContent = loadPercent + "%";

  if (loadPercent >= 100) {
    clearInterval(preloaderInterval);
    setTimeout(
      () => document.querySelector(".preloader").classList.add("hide"),
      400
    );
    setTimeout(
      () => (document.querySelector(".preloader").style.display = "none"),
      1500
    );
  }
}, 300);

// =============================================
// CUSTOM CURSOR
// =============================================
const cursor = document.querySelector(".cursor");
const cursorFollow = document.querySelector(".cursor-follow");
const cursorText = document.querySelector(".cursor-text");
let mouseX = 0,
  mouseY = 0,
  followX = 0,
  followY = 0;

document.addEventListener("mousemove", (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  cursor.style.left = mouseX - 5 + "px";
  cursor.style.top = mouseY - 5 + "px";
  cursorText.style.left = mouseX + "px";
  cursorText.style.top = mouseY - 35 + "px";
});

(function animateCursor() {
  followX += (mouseX - followX) * 0.12;
  followY += (mouseY - followY) * 0.12;
  cursorFollow.style.left = followX - 22.5 + "px";
  cursorFollow.style.top = followY - 22.5 + "px";
  requestAnimationFrame(animateCursor);
})();

// Cursor hover effects
const interactiveElements = document.querySelectorAll(
  "a, button, .portfolio-item, .service-card, .testimonial-card, .social-btn, .filter-tab, .contact-item"
);

interactiveElements.forEach((el) => {
  el.addEventListener("mouseenter", () => cursorFollow.classList.add("active"));
  el.addEventListener("mouseleave", () =>
    cursorFollow.classList.remove("active")
  );
});

// Portfolio cursor text
document.querySelectorAll(".portfolio-item").forEach((el) => {
  el.addEventListener("mouseenter", () => {
    cursorText.classList.add("show");
    cursorText.textContent = "View";
  });
  el.addEventListener("mouseleave", () => cursorText.classList.remove("show"));
});

// =============================================
// SCROLL PROGRESS BAR
// =============================================
window.addEventListener("scroll", () => {
  const scrollHeight =
    document.documentElement.scrollHeight - window.innerHeight;
  const scrolled = (window.scrollY / scrollHeight) * 100;
  document.querySelector(".scroll-progress").style.width = scrolled + "%";

  // Nav background on scroll
  document
    .querySelector("nav")
    .classList.toggle("scrolled", window.scrollY > 80);
});

// =============================================
// MOBILE NAVIGATION
// =============================================
const hamburger = document.querySelector(".hamburger");
const mobileNav = document.querySelector(".mobile-nav");

hamburger.addEventListener("click", () => {
  hamburger.classList.toggle("open");
  mobileNav.classList.toggle("open");
});

mobileNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    hamburger.classList.remove("open");
    mobileNav.classList.remove("open");
  });
});

// =============================================
// SMOOTH SCROLLING
// =============================================
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", (e) => {
    e.preventDefault();
    const target = document.querySelector(anchor.getAttribute("href"));
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  });
});

// =============================================
// SCROLL REVEAL ANIMATIONS
// =============================================
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
      }
    });
  },
  {
    threshold: 0.08,
    rootMargin: "0px 0px -40px 0px",
  }
);

document
  .querySelectorAll(".reveal, .reveal-left, .reveal-right, .reveal-scale")
  .forEach((el) => revealObserver.observe(el));

// =============================================
// COUNTER ANIMATION
// =============================================
const statNumbers = document.querySelectorAll(".stat-num");
let counterDone = false;

const counterObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting && !counterDone) {
        counterDone = true;

        statNumbers.forEach((numEl) => {
          const target = parseInt(numEl.dataset.target);
          let current = 0;
          const step = target / 120;

          const updateCounter = () => {
            current += step;
            if (current < target) {
              numEl.textContent = Math.ceil(current) + "+";
              requestAnimationFrame(updateCounter);
            } else {
              numEl.textContent = target + "+";
            }
          };

          updateCounter();
        });
      }
    });
  },
  { threshold: 0.5 }
);

if (statNumbers.length) {
  counterObserver.observe(statNumbers[0]);
}

// =============================================
// PORTFOLIO 3D TILT EFFECT
// =============================================
document.querySelectorAll(".portfolio-item").forEach((item) => {
  item.addEventListener("mousemove", (e) => {
    const rect = item.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    item.style.transform = `perspective(800px) rotateY(${x * 5}deg) rotateX(${
      -y * 5
    }deg)`;
  });

  item.addEventListener("mouseleave", () => {
    item.style.transform = "";
  });
});

// =============================================
// FILTER TABS
// =============================================
document.querySelectorAll(".filter-tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    document
      .querySelectorAll(".filter-tab")
      .forEach((t) => t.classList.remove("active"));
    tab.classList.add("active");
  });
});

// =============================================
// MAGNETIC BUTTONS
// =============================================
document.querySelectorAll(".btn-glow, .btn-glass, .nav-cta").forEach((btn) => {
  btn.addEventListener("mousemove", (e) => {
    const rect = btn.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    btn.style.transform = `translate(${x * 0.2}px, ${y * 0.2}px)`;
  });

  btn.addEventListener("mouseleave", () => {
    btn.style.transform = "";
  });
});

// =============================================
// CONTACT FORM SUBMISSION
// =============================================
document.getElementById("contactForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const btn = e.target.querySelector(".form-btn");

  btn.textContent = "Sending...";
  btn.style.opacity = ".7";

  setTimeout(() => {
    btn.textContent = "✓ Message Sent!";
    btn.classList.add("sent");
    btn.style.opacity = "1";
    e.target.reset();

    setTimeout(() => {
      btn.textContent = "Send Message →";
      btn.classList.remove("sent");
    }, 3000);
  }, 1500);
});

// =============================================
// PARTICLE CANVAS BACKGROUND
// =============================================
const canvas = document.getElementById("particles");
const ctx = canvas.getContext("2d");
let canvasWidth, canvasHeight;

function resizeCanvas() {
  canvasWidth = canvas.width = window.innerWidth;
  canvasHeight = canvas.height = window.innerHeight;
}

resizeCanvas();
window.addEventListener("resize", resizeCanvas);

// Create particles
const particles = [];
const PARTICLE_COUNT = 60;

for (let i = 0; i < PARTICLE_COUNT; i++) {
  particles.push({
    x: Math.random() * canvasWidth,
    y: Math.random() * canvasHeight,
    radius: Math.random() * 1.5 + 0.5,
    speedX: (Math.random() - 0.5) * 0.4,
    speedY: (Math.random() - 0.5) * 0.4,
    opacity: Math.random() * 0.4 + 0.1,
  });
}

// Track mouse position for particle interaction
let mouseCanvasX = -1000;
let mouseCanvasY = -1000;

document.addEventListener("mousemove", (e) => {
  mouseCanvasX = e.clientX;
  mouseCanvasY = e.clientY;
});

function drawParticles() {
  ctx.clearRect(0, 0, canvasWidth, canvasHeight);

  particles.forEach((particle, i) => {
    // Update position
    particle.x += particle.speedX;
    particle.y += particle.speedY;

    // Bounce off edges
    if (particle.x < 0 || particle.x > canvasWidth) particle.speedX *= -1;
    if (particle.y < 0 || particle.y > canvasHeight) particle.speedY *= -1;

    // Mouse repulsion effect
    const deltaX = particle.x - mouseCanvasX;
    const deltaY = particle.y - mouseCanvasY;
    const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);

    if (distance < 120) {
      particle.x += (deltaX / distance) * 1.5;
      particle.y += (deltaY / distance) * 1.5;
    }

    // Draw particle
    ctx.beginPath();
    ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(139, 92, 246, ${particle.opacity})`;
    ctx.fill();

    // Draw connections
    for (let j = i + 1; j < particles.length; j++) {
      const dx = particle.x - particles[j].x;
      const dy = particle.y - particles[j].y;
      const dist = Math.sqrt(dx * dx + dy * dy);

      if (dist < 140) {
        ctx.beginPath();
        ctx.moveTo(particle.x, particle.y);
        ctx.lineTo(particles[j].x, particles[j].y);
        ctx.strokeStyle = `rgba(139, 92, 246, ${0.06 * (1 - dist / 140)})`;
        ctx.lineWidth = 0.5;
        ctx.stroke();
      }
    }
  });

  requestAnimationFrame(drawParticles);
}

drawParticles();

// =============================================
// HERO PARALLAX EFFECT
// =============================================
window.addEventListener("scroll", () => {
  const scrollY = window.scrollY;

  if (scrollY < window.innerHeight) {
    const heroImage = document.querySelector(".hero-image-main");
    if (heroImage) {
      heroImage.style.transform = `translateY(${scrollY * 0.06}px)`;
    }

    document.querySelectorAll(".hero-float-card").forEach((card, index) => {
      const floatY =
        Math.sin(Date.now() / 1000 + index * 2) * 15 + scrollY * 0.03;
      card.style.transform = `translateY(${floatY}px)`;
    });
  }
});