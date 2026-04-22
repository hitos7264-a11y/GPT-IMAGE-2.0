/* ===========================================================
   GPT IMAGE 2.0 - 2026.4.22
   スマホ特化サイト 共通スクリプト
   - スクロール進捗バーは実装しない（ユーザー要件）
   - IntersectionObserver によるフェードイン
   - バーチャートのアニメーション反映
   - アクティブナビの自動セット
   =========================================================== */

(function () {
  "use strict";

  // ------- Active bottom nav highlight -------
  function setActiveNav() {
    const path = (location.pathname.split("/").pop() || "index.html").toLowerCase();
    document.querySelectorAll(".nav-item").forEach((el) => {
      const target = (el.getAttribute("data-nav") || "").toLowerCase();
      if (!target) return;
      const matched =
        target === path ||
        (target === "index.html" && (path === "" || path === "/")) ||
        (Array.isArray(target.split(","))
          ? target.split(",").includes(path)
          : false);
      el.classList.toggle("active", matched);
    });
  }

  // ------- Fade up reveal -------
  function setupReveal() {
    const targets = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window) || targets.length === 0) {
      targets.forEach((el) => el.classList.add("in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        });
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.08 }
    );
    targets.forEach((el) => io.observe(el));
  }

  // ------- Bar chart animate on view -------
  function setupBars() {
    const bars = document.querySelectorAll("[data-bar-target]");
    if (bars.length === 0) return;
    if (!("IntersectionObserver" in window)) {
      bars.forEach((b) => {
        b.style.width = b.getAttribute("data-bar-target") + "%";
      });
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            const b = e.target;
            const pct = b.getAttribute("data-bar-target");
            requestAnimationFrame(() => {
              b.style.width = pct + "%";
            });
            io.unobserve(b);
          }
        });
      },
      { threshold: 0.2 }
    );
    bars.forEach((b) => io.observe(b));
  }

  // ------- Tap feedback (subtle) -------
  function setupTap() {
    document.addEventListener(
      "touchstart",
      function () {},
      { passive: true }
    );
  }

  // ------- Init -------
  document.addEventListener("DOMContentLoaded", function () {
    setActiveNav();
    setupReveal();
    setupBars();
    setupTap();
  });
})();
