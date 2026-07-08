import { useCallback, useMemo, useState } from 'react';
import { useRenderTracker } from '../hooks/useRenderTracker.js';
import RenderBadge from '../components/RenderBadge.jsx';
import MemoChild from './MemoChild.jsx';

function expensiveSquare(n) {
  // simulated expensive work
  let result = 0;
  for (let i = 0; i < 2_000_00; i += 1) {
    result = n * n;
  }
  return result;
}

export default function MemoizationDemo() {
  const renderCount = useRenderTracker('MemoParent');
  const [number, setNumber] = useState(4);
  const [unrelatedTick, setUnrelatedTick] = useState(0);
  const [optimized, setOptimized] = useState(true);

  // useMemo: only recompute the expensive square when `number` changes.
  const memoizedSquare = useMemo(() => expensiveSquare(number), [number]);

  // useCallback: keep the same function reference across renders so it
  // doesn't invalidate MemoChild's props when `optimized` is on.
  const stableRecompute = useCallback(() => setNumber((n) => n), []);

  const squared = optimized ? memoizedSquare : expensiveSquare(number);
  const recompute = optimized ? stableRecompute : () => setNumber((n) => n);

  return (
    <div className="panel">
      <div className="panel-title-row">
        <h4>Parent</h4>
        <RenderBadge count={renderCount} label="parent renders" />
      </div>

      <div className="field-row">
        <label htmlFor="memo-number">Number to square</label>
        <input
          id="memo-number"
          type="number"
          value={number}
          onChange={(e) => setNumber(Number(e.target.value) || 0)}
        />
      </div>

      <div className="field-row">
        <label className="checkbox-row">
          <input
            type="checkbox"
            checked={optimized}
            onChange={(e) => setOptimized(e.target.checked)}
          />
          Optimize with useMemo + useCallback + React.memo
        </label>
      </div>

      <button className="btn" onClick={() => setUnrelatedTick((t) => t + 1)}>
        Trigger unrelated parent state ({unrelatedTick})
      </button>
      <p className="demo-note">
        This button changes parent state that the child doesn't use. With optimization on, the
        child's render count stays flat. Turn it off and every parent render creates a new prop
        object, forcing the memoized child to re-render anyway.
      </p>

      <MemoChild squared={squared} onRecompute={recompute} />
    </div>
  );
}
