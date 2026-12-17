// Light/dark toggle. Default follows the visitor's system setting; a click
// switches and remembers the choice in this browser only.
(function () {
  var root = document.documentElement;
  var KEY = "audito-theme";
  function stored() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function save(v) { try { localStorage.setItem(KEY, v); } catch (e) { } }
  var mq = window.matchMedia ? matchMedia("(prefers-color-scheme: dark)") : null;

  function apply(t) {
    root.setAttribute("data-theme", t);
    document.querySelectorAll(".theme-toggle").forEach(function (b) {
      b.setAttribute("aria-label", t === "dark" ? "Switch to light mode" : "Switch to dark mode");
      b.setAttribute("title", t === "dark" ? "Switch to light mode" : "Switch to dark mode");
    });
  }

  apply(root.getAttribute("data-theme") || (mq && mq.matches ? "dark" : "light"));

  document.querySelectorAll(".theme-toggle").forEach(function (b) {
    b.addEventListener("click", function () {
      var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      save(next); apply(next);
    });
  });

  // Follow the system setting live, until the visitor picks one themselves
  if (mq && mq.addEventListener) mq.addEventListener("change", function (e) {
    var s = stored();
    if (s !== "light" && s !== "dark") apply(e.matches ? "dark" : "light");
  });

  // Play the crawler animation only while it's on screen
  var cmp = document.querySelector(".compare[data-animate]");
  if (cmp) {
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (es) {
        es.forEach(function (e) { cmp.classList.toggle("play", e.isIntersecting); });
      }, { threshold: 0.25 }).observe(cmp);
    } else { cmp.classList.add("play"); }
  }
})();
