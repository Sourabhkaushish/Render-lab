import { lazy, Suspense, useState } from 'react';

// The dynamic import() is what makes this a separate bundle chunk.
// The extra delay is only here so the Suspense fallback is easy to see
// in a fast local dev server — remove it in a real app.
const HeavyPanel = lazy(() =>
  new Promise((resolve) => setTimeout(resolve, 600)).then(() => import('./HeavyPanel.jsx'))
);

function Fallback() {
  return (
    <div className="lazy-panel loading">
      <span className="spinner" aria-hidden="true" />
      Loading chunk…
    </div>
  );
}

export default function LazySuspenseDemo() {
  const [mounted, setMounted] = useState(false);

  return (
    <div className="panel">
      <div className="panel-title-row">
        <h4>React.lazy + Suspense</h4>
      </div>
      <button className="btn primary" onClick={() => setMounted((m) => !m)}>
        {mounted ? 'Unmount panel' : 'Mount panel'}
      </button>
      <p className="demo-note">
        Mounting triggers a dynamic <code>import()</code>. While it resolves, Suspense shows the
        fallback below instead of the real component.
      </p>
      {mounted && (
        <Suspense fallback={<Fallback />}>
          <HeavyPanel />
        </Suspense>
      )}
    </div>
  );
}
