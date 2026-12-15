// Runs in <head> so the theme is applied before first paint (no flash).
(function () {
  let saved = null;
  try { saved = localStorage.getItem("theme"); } catch (e) {}
  const dark = saved ? saved === "dark" : window.matchMedia("(prefers-color-scheme: dark)").matches;
  document.documentElement.dataset.theme = dark ? "dark" : "light";

  document.addEventListener("DOMContentLoaded", function () {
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
