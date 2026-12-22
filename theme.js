// Runs in <head> so the theme is applied before first paint (no flash).
(function () {
  let saved = null;
  try { saved = localStorage.getItem("theme"); } catch (e) {}
  const dark = saved ? saved === "dark" : window.matchMedia("(prefers-color-scheme: dark)").matches;
  document.documentElement.dataset.theme = dark ? "dark" : "light";

  document.addEventListener("DOMContentLoaded", function () {
    const btn = document.getElementById("menuBtn"), nav = document.getElementById("nav");
    if (btn && nav) {
      btn.addEventListener("click", function () {
        const open = nav.classList.toggle("open");
        btn.setAttribute("aria-expanded", open);
      });
    }
    // Remember calculator inputs so switching pages doesn't lose them.
    const key = (el) => "ttec:" + location.pathname.split("/").pop() + ":" + el.id;
    const saved = (el) => { try { return localStorage.getItem(key(el)); } catch (e) { return null; } };
    const inputs = document.querySelectorAll("input[data-persist]");
    inputs.forEach(function (el) {
      el.addEventListener("input", function () {
        try { localStorage.setItem(key(el), el.value); } catch (e) {}
      });
    });
    let restored = false;
    inputs.forEach(function (el) {
      const v = saved(el);
      if (v !== null && v !== "") { el.value = v; restored = true; }
    });
    // Page scripts listen for "input", so fire it once to recalculate.
    if (restored) inputs.forEach(function (el) { el.dispatchEvent(new Event("input")); });
    document.querySelectorAll("[data-clear]").forEach(function (b) {
      b.addEventListener("click", function () {
        inputs.forEach(function (el) {
          el.value = "";
          try { localStorage.removeItem(key(el)); } catch (e) {}
          el.dispatchEvent(new Event("input"));
        });
        if (inputs[0]) inputs[0].focus();
      });
    });

    const box = document.getElementById("darkToggle");
    if (!box) return;
    box.checked = dark;
    box.addEventListener("change", function () {
      const t = box.checked ? "dark" : "light";
      document.documentElement.dataset.theme = t;
      try { localStorage.setItem("theme", t); } catch (e) {}
    });
  });
})();
