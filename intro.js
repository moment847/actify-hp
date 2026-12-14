/* First-entry launch screen. Escape and the skip button are both available. */
(() => {
  "use strict";
  const root = document.documentElement;
  const template = document.getElementById("actify-arrival-template");
  if (root.dataset.actifyOpening !== "pending" || !template) return;
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  const dialog = template.content.firstElementChild.cloneNode(true);
  document.body.append(dialog);
  let endTimer, closeTimer, ended = false;
  const dispose = () => {
    if (ended) return;
    ended = true;
    clearTimeout(endTimer);
    clearTimeout(closeTimer);
    delete root.dataset.actifyOpening;
    if (root.dataset.actifyOpeningPlayed) performance.mark("actify:opening:end");
    motion.removeEventListener?.("change", motionChanged);
    window.removeEventListener("pagehide", dispose);
    if (dialog.open) dialog.close();
    dialog.remove();
  };
  const leave = () => {
    if (ended || dialog.classList.contains("is-leaving")) return;
    dialog.classList.add("is-leaving");
    closeTimer = setTimeout(dispose, 225);
  };
  const motionChanged = () => { if (motion.matches) dispose(); };
  dialog.addEventListener("cancel", (event) => { event.preventDefault(); dispose(); });
  dialog.querySelector("button").addEventListener("click", dispose);
  window.addEventListener("pagehide", dispose, {once:true});
  motion.addEventListener?.("change", motionChanged);
  if (motion.matches || document.visibilityState === "hidden") { dispose(); return; }
  try { dialog.showModal(); } catch { dispose(); return; }
  root.dataset.actifyOpening = "playing";
  root.dataset.actifyOpeningPlayed = "true";
  performance.mark("actify:opening:start");
  try { sessionStorage.setItem("actify:arrival:v2", "1"); } catch {}
  endTimer = setTimeout(leave, 1760);
})();
