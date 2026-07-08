/**
 * Small pill that displays how many times its owning component has
 * rendered. Re-keying the inner span on every count change restarts
 * the CSS flash animation without any manual timers or state.
 */
export default function RenderBadge({ count, label = 'renders' }) {
  return (
    <span key={count} className="render-badge flash">
      <span className="dot" />
      {label}: {count}
    </span>
  );
}
