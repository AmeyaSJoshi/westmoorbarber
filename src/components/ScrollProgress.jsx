// Thin pole-red progress bar pinned to the top of the page.
// Driven entirely by a CSS scroll-driven animation, so there is no
// scroll listener and no per-frame React render. Where the browser
// does not support scroll timelines the bar simply does not render.
export default function ScrollProgress() {
  return <div className="scroll-progress" aria-hidden="true" />
}
