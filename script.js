const root = document.documentElement;
const panels = document.querySelectorAll(".panel");

function updateScrollProgress() {
  const max = root.scrollHeight - window.innerHeight;
  const progress = max <= 0 ? 0 : window.scrollY / max;
  root.style.setProperty("--scroll", progress.toFixed(4));
}

panels.forEach((panel) => {
  panel.addEventListener("pointermove", (event) => {
    const rect = panel.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width - 0.5) * 8;
    const y = ((event.clientY - rect.top) / rect.height - 0.5) * 8;
    panel.style.setProperty("--tilt-x", `${x.toFixed(2)}px`);
    panel.style.setProperty("--tilt-y", `${y.toFixed(2)}px`);
  });

  panel.addEventListener("pointerleave", () => {
    panel.style.removeProperty("--tilt-x");
    panel.style.removeProperty("--tilt-y");
  });
});

window.addEventListener("scroll", updateScrollProgress, { passive: true });
window.addEventListener("resize", updateScrollProgress);
updateScrollProgress();
