const root = document.documentElement;

function updateScrollProgress() {
  const max = root.scrollHeight - window.innerHeight;
  const progress = max <= 0 ? 0 : window.scrollY / max;
  root.style.setProperty("--scroll", progress.toFixed(4));
}

window.addEventListener("scroll", updateScrollProgress, { passive: true });
window.addEventListener("resize", updateScrollProgress);
updateScrollProgress();
