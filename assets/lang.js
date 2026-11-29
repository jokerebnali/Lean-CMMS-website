/* Remembers the visitor's language choice. Works without storage too. */
(function () {
  var KEY = "lean-cmms-lang";
  function save(l) { try { localStorage.setItem(KEY, l); } catch (e) {} }
  function load() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  document.addEventListener("click", function (ev) {
    var a = ev.target.closest && ev.target.closest("[data-set-lang]");
    if (a) save(a.getAttribute("data-set-lang"));
  });
  var root = document.documentElement;
  if (root.hasAttribute("data-chooser")) {
    var stored = load();
    var params = new URLSearchParams(location.search);
    var hashLang = /-(ar|en)$/.exec(location.hash);
    if (!params.has("choose")) {
      // Old links such as /#problem-en open the matching language directly.
      if (hashLang) location.replace(hashLang[1] + "/index.html" + location.hash);
      else if (stored === "ar" || stored === "en") location.replace(stored + "/index.html");
    }
  } else {
    // A visitor landing directly on a language page keeps that language next time.
    if (!load()) save(root.lang === "ar" ? "ar" : "en");
  }
  // Mobile menu
  var btn = document.querySelector(".menu-btn");
  var nav = document.getElementById("site-nav");
  if (btn && nav) {
    btn.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      btn.setAttribute("aria-expanded", String(open));
    });
    nav.addEventListener("click", function (e) {
      if (e.target.tagName === "A") { nav.classList.remove("open"); btn.setAttribute("aria-expanded", "false"); }
    });
  }
})();
