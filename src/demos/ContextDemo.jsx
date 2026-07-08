import { useRef } from 'react';
import { ThemeProvider, THEMES, useTheme } from '../context/ThemeContext.jsx';
import { useRenderTracker } from '../hooks/useRenderTracker.js';
import RenderBadge from '../components/RenderBadge.jsx';

function ThemePicker() {
  const { themeKey, setThemeKey } = useTheme();
  return (
    <div className="pill-group">
      {Object.entries(THEMES).map(([key, t]) => (
        <button
          key={key}
          className={`pill ${themeKey === key ? 'active' : ''}`}
          style={themeKey === key ? { borderColor: t.color, color: t.color } : undefined}
          onClick={() => setThemeKey(key)}
        >
          {t.label}
        </button>
      ))}
    </div>
  );
}

// This component sits BETWEEN the provider and the real consumer, but
// never calls useTheme() itself — so it does not re-render when the
// theme changes. A local, un-reported counter proves it, in contrast
// with the ContextConsumer's badge on the live tree above.
function MiddleLayer({ children }) {
  const localRenderCount = useRef(0);
  localRenderCount.current += 1;
  return (
    <div className="middle-layer">
      <span className="mono muted small">
        MiddleLayer render count: {localRenderCount.current} (doesn't use context)
      </span>
      {children}
    </div>
  );
}

function ThemedConsumer() {
  const renderCount = useRenderTracker('ContextConsumer');
  const { theme } = useTheme();
  return (
    <div className="themed-consumer" style={{ borderColor: theme.color }}>
      <div className="panel-title-row">
        <span className="demo-label" style={{ color: theme.color }}>
          Deep consumer
        </span>
        <RenderBadge count={renderCount} />
      </div>
      <p>
        I read <code>theme</code> straight from context — no props were passed down through
        MiddleLayer to reach me.
      </p>
      <div className="swatch" style={{ background: theme.color }} />
    </div>
  );
}

export default function ContextDemo() {
  return (
    <div className="panel">
      <div className="panel-title-row">
        <h4>Theme provider</h4>
      </div>
      <ThemeProvider>
        <ThemePicker />
        <MiddleLayer>
          <ThemedConsumer />
        </MiddleLayer>
      </ThemeProvider>
    </div>
  );
}
