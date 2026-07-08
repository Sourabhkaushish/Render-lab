import { useRenderTracker } from '../hooks/useRenderTracker.js';
import { useLocalStorage } from '../hooks/useLocalStorage.js';
import { useTick } from '../hooks/useTick.js';
import RenderBadge from '../components/RenderBadge.jsx';

export default function CustomHookDemo() {
  const renderCount = useRenderTracker('CustomHookDemo');
  const [count, setCount] = useLocalStorage('render-lab-counter', 0);
  const now = useTick(1000);

  return (
    <div className="panel">
      <div className="panel-title-row">
        <h4>useLocalStorage + useTick</h4>
        <RenderBadge count={renderCount} />
      </div>

      <div className="hook-grid">
        <div className="hook-card">
          <span className="demo-label">useLocalStorage</span>
          <p className="big-number mono">{count}</p>
          <div className="hero-actions">
            <button className="btn" onClick={() => setCount((c) => c - 1)}>
              −
            </button>
            <button className="btn primary" onClick={() => setCount((c) => c + 1)}>
              +
            </button>
          </div>
          <p className="demo-note">Refresh the page — this value survives, persisted via localStorage.</p>
        </div>

        <div className="hook-card">
          <span className="demo-label">useTick(1000)</span>
          <p className="big-number mono">{now.toLocaleTimeString()}</p>
          <p className="demo-note">
            A self-contained setInterval + cleanup, tucked away behind one hook call.
          </p>
        </div>
      </div>
    </div>
  );
}
