import { useState } from 'react';
import { useRenderTracker } from '../hooks/useRenderTracker.js';
import RenderBadge from '../components/RenderBadge.jsx';

const STATES = ['idle', 'loading', 'success', 'error'];

// Demonstrates a "component map" pattern: instead of a long if/else or
// switch chain in the render body, each state renders through a small
// dedicated function looked up by key.
const STATUS_VIEWS = {
  idle: () => <p className="demo-note">Pick a status above to render its UI.</p>,
  loading: () => (
    <div className="status-row">
      <span className="spinner" aria-hidden="true" />
      <span>Fetching your data…</span>
    </div>
  ),
  success: () => (
    <div className="status-row success">
      <span className="status-icon">✓</span>
      <span>Request completed — 3 records loaded.</span>
    </div>
  ),
  error: () => (
    <div className="status-row error">
      <span className="status-icon">!</span>
      <span>Request failed. Check your connection and retry.</span>
    </div>
  ),
};

export default function ConditionalRenderingDemo() {
  const renderCount = useRenderTracker('ConditionalDemo');
  const [status, setStatus] = useState('idle');
  const [showDetails, setShowDetails] = useState(false);

  const View = STATUS_VIEWS[status];

  return (
    <div className="panel">
      <div className="panel-title-row">
        <h4>Status panel</h4>
        <RenderBadge count={renderCount} />
      </div>

      <div className="pill-group">
        {STATES.map((s) => (
          <button
            key={s}
            className={`pill ${status === s ? 'active' : ''}`}
            onClick={() => setStatus(s)}
          >
            {s}
          </button>
        ))}
      </div>

      <div className="status-display">
        <View />
      </div>

      {/* `&&` short-circuit: only mounted while status === 'success' */}
      {status === 'success' && (
        <label className="checkbox-row">
          <input
            type="checkbox"
            checked={showDetails}
            onChange={(e) => setShowDetails(e.target.checked)}
          />
          Show record details
        </label>
      )}

      {/* nested conditional, only reachable inside the branch above */}
      {status === 'success' && showDetails && (
        <ul className="detail-list">
          <li>record_001 — synced 2 min ago</li>
          <li>record_002 — synced 2 min ago</li>
          <li>record_003 — synced 2 min ago</li>
        </ul>
      )}
    </div>
  );
}
