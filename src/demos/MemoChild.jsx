import { memo } from 'react';
import { useRenderTracker } from '../hooks/useRenderTracker.js';
import RenderBadge from '../components/RenderBadge.jsx';

function MemoChildImpl({ squared, onRecompute }) {
  const renderCount = useRenderTracker('MemoChild');
  return (
    <div className="memo-child">
      <div className="panel-title-row">
        <span className="demo-label">Child (expensive)</span>
        <RenderBadge count={renderCount} label="child renders" />
      </div>
      <p className="big-number mono">{squared}</p>
      <button className="btn ghost" onClick={onRecompute}>
        Recompute
      </button>
    </div>
  );
}

// React.memo skips re-rendering this component when its props are
// referentially equal to the previous render's props.
const MemoChild = memo(MemoChildImpl);
export default MemoChild;
