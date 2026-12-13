/* ============================================================
   OwóPay — fictional Nigerian payment concept
   Vanilla JavaScript: mobile nav, scroll reveals, counters,
   billing toggle, smooth anchors. No dependencies.
   ============================================================ */
(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- mobile menu ---------- */
  var burger = document.getElementById("burger");
  var mobileMenu = document.getElementById("mobileMenu");
  if (burger && mobileMenu) {
    burger.addEventListener("click", function () {
      var open = mobileMenu.classList.toggle("open");
      burger.setAttribute("aria-expanded", open ? "true" : "false");
    });
    mobileMenu.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        mobileMenu.classList.remove("open");
        burger.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* ---------- reveal on scroll ---------- */
  var revealEls = document.querySelectorAll(".reveal");
  function revealAll() {
    revealEls.forEach(function (el) { el.classList.add("in"); });
  }
  if ("IntersectionObserver" in window && !reduceMotion) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add("in");
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    revealEls.forEach(function (el) { io.observe(el); });
    // hero is above the fold: reveal immediately
    document.querySelectorAll(".hero .reveal, .ledger-card.reveal").forEach(function (el) {
      el.classList.add("in");
      io.unobserve(el);
    });
  } else {
    revealAll();
  }

  /* ---------- count-up stats ---------- */
  var counters = document.querySelectorAll(".count");
  function animateCount(el) {
    var target = parseFloat(el.dataset.target);
    var decimals = parseInt(el.dataset.decimals || "0", 10);
    var dur = 1400;
    var start = null;
    function fmt(v) {
      return v.toLocaleString("en-US", {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals
      });
    }
    if (reduceMotion) { el.textContent = fmt(target); return; }
    function step(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = fmt(target * eased);
      if (p < 1) requestAnimationFrame(step);
      else el.textContent = fmt(target);
    }
    requestAnimationFrame(step);
  }
  if ("IntersectionObserver" in window) {
    var cio = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { animateCount(e.target); cio.unobserve(e.target); }
      });
    }, { threshold: 0.5 });
    counters.forEach(function (c) { cio.observe(c); });
  } else {
    counters.forEach(animateCount);
  }

  /* ---------- pricing toggle ---------- */
  var toggle = document.getElementById("billingToggle");
  var amounts = document.querySelectorAll(".p-price .amt[data-monthly]");
  if (toggle) {
    var annual = false;
    function apply() {
      amounts.forEach(function (el) {
        el.textContent = annual ? el.dataset.annual : el.dataset.monthly;
      });
      toggle.classList.toggle("annual", annual);
      toggle.setAttribute("aria-pressed", annual ? "true" : "false");
    }
    toggle.addEventListener("click", function () { annual = !annual; apply(); });
  }

  /* ---------- smooth anchor offset (sticky nav) ---------- */
  document.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener("click", function (e) {
      var id = a.getAttribute("href");
      if (id.length > 1) {
        var t = document.querySelector(id);
        if (t) {
          e.preventDefault();
          var top = t.getBoundingClientRect().top + window.scrollY - 76;
          window.scrollTo({ top: top, behavior: reduceMotion ? "auto" : "smooth" });
        }
      }
    });
  });
})();
