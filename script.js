/* Empire Tree Services — script.js
   Nav sheet, hero reel advance, section reveals, area cycling,
   quote form (composes a text message — no fake submissions). */

(function () {
  "use strict";
  var d = document;
  d.documentElement.classList.add("js");

  /* ---------- mobile menu ---------- */
  var toggle = d.getElementById("nav-toggle");
  var nav = d.getElementById("site-nav");
  if (toggle && nav) {
    var closeNav = function () {
      nav.classList.remove("open");
      toggle.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    };
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.classList.toggle("open", open);
      toggle.setAttribute("aria-expanded", String(open));
    });
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) closeNav();
    });
    d.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeNav();
    });
  }

  /* ---------- hero reel: advances with scroll ---------- */
  var pin = d.getElementById("hero-pin");
  var reel = d.getElementById("hero-reel");
  if (pin && reel) {
    var updateReel = function () {
      var rect = pin.getBoundingClientRect();
      var total = rect.height - window.innerHeight;
      if (total <= 0) return;
      var p = Math.min(1, Math.max(0, -rect.top / total));
      var stripH = reel.scrollHeight;
      var travel = Math.max(0, stripH - reel.parentElement.clientHeight);
      var y = -p * travel;
      reel.style.transform = "translateY(" + y + "px)";
    };
    var ticking = false;
    window.addEventListener(
      "scroll",
      function () {
        if (!ticking) {
          ticking = true;
          window.requestAnimationFrame(function () {
            updateReel();
            ticking = false;
          });
        }
      },
      { passive: true }
    );
    window.addEventListener("resize", updateReel);
    updateReel();
  }

  /* ---------- section reveals ---------- */
  var revealEls = [].slice.call(d.querySelectorAll(".reveal"));
  if (revealEls.length && "IntersectionObserver" in window) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("revealed"); });
  }

  /* ---------- areas: one name lit at a time ---------- */
  var names = [].slice.call(d.querySelectorAll(".areas__name"));
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (names.length && !reduceMotion) {
    var lit = 0;
    names[0].classList.add("lit");
    setInterval(function () {
      names[lit].classList.remove("lit");
      lit = (lit + 1) % names.length;
      names[lit].classList.add("lit");
    }, 2000);
  }

  /* ---------- quote form: compose a real text message ---------- */
  var form = d.getElementById("quote-form");
  var desktopBox = d.getElementById("quote-desktop");
  var composed = d.getElementById("quote-composed");
  var PHONE = "+64212953014";

  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!form.reportValidity()) return;

      var v = function (id) {
        var el = d.getElementById(id);
        return el ? el.value.trim() : "";
      };
      var msg =
        "Tree work enquiry (from the website)\n" +
        "Name: " + v("f-name") + "\n" +
        "Phone: " + v("f-phone") + "\n" +
        "Service: " + v("f-service") + "\n" +
        "Location: " + v("f-suburb") +
        (v("f-message") ? "\nDetails: " + v("f-message") : "");

      var isTouch = navigator.maxTouchPoints > 0;
      if (isTouch) {
        // iOS needs ?&body, Android accepts ?body — ?&body works for both
        window.location.href = "sms:" + PHONE + "?&body=" + encodeURIComponent(msg);
      } else {
        if (composed) composed.value = msg + "\nTo: 021 295 3014";
        if (desktopBox) {
          desktopBox.hidden = false;
          desktopBox.scrollIntoView({ behavior: "smooth", block: "nearest" });
          if (composed) composed.select();
        }
      }
    });
  }

  /* ---------- year ---------- */
  var year = d.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());
})();
