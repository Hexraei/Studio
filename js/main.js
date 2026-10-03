// Studio Hexraei Main Script

document.addEventListener("DOMContentLoaded", () => {
  // Mobile Nav Toggle
  const hamburger = document.getElementById("hamburger");
  const mobileNav = document.getElementById("mobile-nav");
  const mobileLinks = document.querySelectorAll(".mobile-nav-overlay a");

  if (hamburger && mobileNav) {
    hamburger.addEventListener("click", () => {
      hamburger.classList.toggle("active");
      mobileNav.classList.toggle("active");
      document.body.style.overflow = mobileNav.classList.contains("active") ? "hidden" : "";
    });

    mobileLinks.forEach(link => {
      link.addEventListener("click", () => {
        hamburger.classList.remove("active");
        mobileNav.classList.remove("active");
        document.body.style.overflow = "";
      });
    });
  }

  // Scroll Animations (Intersection Observer)
  const fadeUpElements = document.querySelectorAll(".fade-in-up");
  if (fadeUpElements.length > 0) {
    const observerOptions = {
      root: null,
      threshold: 0.15,
      rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("appeared");
          observer.unobserve(entry.target); // Animates once
        }
      });
    }, observerOptions);

    fadeUpElements.forEach(el => observer.observe(el));
  }

  // Hero Dual Timer demo: "on the clock" keeps running once started, "focused" only while running.
  const demo = document.querySelector(".timer-demo");
  if (demo) {
    const totalEl = document.getElementById("td-total");
    const focusEl = document.getElementById("td-focus");
    const pctEl = document.getElementById("td-pct");
    const barEl = document.getElementById("td-bar");
    const toggleBtn = document.getElementById("td-toggle");
    const resetBtn = document.getElementById("td-reset");

    let sessionStart = null; // set on first Start
    let running = false;
    let focusMs = 0;
    let lastTick = 0;
    let timerId = null;

    const fmt = (ms) => {
      const sec = Math.floor(ms / 1000);
      return String(Math.floor(sec / 60)).padStart(2, "0") + ":" + String(sec % 60).padStart(2, "0");
    };

    const render = () => {
      const now = performance.now();
      if (running) {
        focusMs += now - lastTick;
        lastTick = now;
      }
      const totalMs = sessionStart === null ? 0 : now - sessionStart;
      const pct = totalMs > 0 ? Math.min(100, Math.round((focusMs / totalMs) * 100)) : 0;
      totalEl.textContent = fmt(totalMs);
      focusEl.textContent = fmt(focusMs);
      pctEl.textContent = pct + "%";
      barEl.style.width = pct + "%";
    };

    toggleBtn.addEventListener("click", () => {
      const now = performance.now();
      if (sessionStart === null) sessionStart = now;
      running = !running;
      lastTick = now;
      toggleBtn.textContent = running ? "Pause" : "Resume";
      if (timerId === null) timerId = setInterval(render, 250);
      render();
    });

    resetBtn.addEventListener("click", () => {
      clearInterval(timerId);
      timerId = null;
      sessionStart = null;
      running = false;
      focusMs = 0;
      toggleBtn.textContent = "Start";
      render();
    });
  }
});
