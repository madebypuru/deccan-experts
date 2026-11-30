/* Deccan Experts hero: a see-through nav while it is over the hero. */
(() => {
  const hx = document.querySelector(".hx");
  if (!hx) return;
  const header = document.querySelector(".site-header");

  // the hero slides up under the sticky nav by exactly the nav's height
  // and fills what's left of the first screen below the announcement bar
  const bar = document.querySelector(".topbar");
  const fitHeader = () => {
    if (header) hx.style.setProperty("--hdr", header.offsetHeight + "px");
    if (bar) hx.style.setProperty("--bar", bar.offsetHeight + "px");
  };
  fitHeader();
  addEventListener("resize", fitHeader);
  if (header) {
    const over = () => header.classList.toggle("is-over", hx.getBoundingClientRect().bottom > header.offsetHeight + 40);
    addEventListener("scroll", over, { passive: true });
    over();
  }
})();
