import { useEffect } from 'react';
import { useRenderTracker } from '../hooks/useRenderTracker.js';
import RenderBadge from '../components/RenderBadge.jsx';

// In a real app this module would live in its own bundle chunk, only
// downloaded once React.lazy() actually needs it. Mounting/unmounting
// this component also demonstrates the effect cleanup lifecycle.
export default function HeavyPanel() {
  const renderCount = useRenderTracker('LazyPanel');

  useEffect(() => {
    console.log('[HeavyPanel] mounted');
    return () => console.log('[HeavyPanel] unmounted — cleanup ran');
  }, []);

  return (
    <div className="lazy-panel">
      <div className="panel-title-row">
        <span className="demo-label">Lazily loaded panel</span>
        <RenderBadge count={renderCount} />
      </div>
      <p>
        This component was fetched on demand via <code>React.lazy()</code>. Open the console to
        see its mount/unmount lifecycle logs.
      </p>
    </div>
  );
}
