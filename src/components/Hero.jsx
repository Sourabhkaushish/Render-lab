import RenderTree from './RenderTree.jsx';

export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="hero-copy">
        <div className="section-eyebrow">
          <span>SCHEMATIC</span>
        </div>
        <h1>
          Watch React <span className="highlight">re-render</span>,
          <br />
          not just describe it.
        </h1>
        <p className="hero-sub">
          Every panel below is wired into the diagram on the right. Interact with any demo —
          toggle a switch, add a list item, tick a memoized counter — and its node lights up the
          instant React commits that render to the screen.
        </p>
        <div className="hero-actions">
          <a className="btn primary" href="#conditional">
            Start with lesson 01
          </a>
          <a className="btn ghost" href="#hooks">
            Jump to custom hooks
          </a>
        </div>
      </div>
      <RenderTree />
    </section>
  );
}
