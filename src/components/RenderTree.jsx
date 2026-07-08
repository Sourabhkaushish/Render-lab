import { useEffect, useRef, useState } from 'react';
import { useRenderStats } from '../hooks/useRenderStats.js';

// Node layout for the schematic. `name` must match the string each
// demo component passes into useRenderTracker(name).
const NODES = [
  { name: 'Navbar', label: 'Navbar', x: 60, y: 150 },
  { name: 'ConditionalDemo', label: 'Conditional', x: 200, y: 60 },
  { name: 'ListDemo', label: 'List & Keys', x: 200, y: 150 },
  { name: 'MemoParent', label: 'Memo Parent', x: 200, y: 240 },
  { name: 'MemoChild', label: 'Memo Child', x: 380, y: 240 },
  { name: 'ContextConsumer', label: 'Context', x: 380, y: 150 },
  { name: 'CustomHookDemo', label: 'Custom Hook', x: 380, y: 60 },
  { name: 'LazyPanel', label: 'Lazy Panel', x: 540, y: 150 },
];

const ROOT = { x: 540, y: 60 };

function useJustPulsed(count) {
  const [pulsing, setPulsing] = useState(false);
  const prevCount = useRef(count);

  useEffect(() => {
    if (count !== prevCount.current) {
      prevCount.current = count;
      setPulsing(true);
      const t = setTimeout(() => setPulsing(false), 650);
      return () => clearTimeout(t);
    }
  }, [count]);

  return pulsing;
}

function TreeNode({ node, count }) {
  const pulsing = useJustPulsed(count);
  return (
    <g transform={`translate(${node.x}, ${node.y})`}>
      <line
        x1={0}
        y1={0}
        x2={ROOT.x - node.x}
        y2={ROOT.y - node.y}
        stroke="var(--border-strong)"
        strokeWidth={1}
      />
      <circle
        r={pulsing ? 22 : 18}
        fill={pulsing ? 'var(--accent-amber)' : 'var(--surface-raised)'}
        stroke={pulsing ? 'var(--accent-amber)' : 'var(--border-strong)'}
        strokeWidth={1.5}
        style={{ transition: 'r 0.25s ease, fill 0.25s ease, stroke 0.25s ease' }}
      />
      {pulsing && (
        <circle r={18} fill="none" stroke="var(--accent-amber)" strokeWidth={1.5} opacity={0.6}>
          <animate attributeName="r" from="18" to="34" dur="0.65s" fill="freeze" />
          <animate attributeName="opacity" from="0.6" to="0" dur="0.65s" fill="freeze" />
        </circle>
      )}
      <text
        y={38}
        textAnchor="middle"
        fill={pulsing ? 'var(--text)' : 'var(--text-muted)'}
        fontFamily="var(--font-mono)"
        fontSize="10"
      >
        {node.label}
      </text>
      <text
        y={51}
        textAnchor="middle"
        fill="var(--accent-blue)"
        fontFamily="var(--font-mono)"
        fontSize="10"
      >
        ×{count}
      </text>
    </g>
  );
}

export default function RenderTree() {
  const stats = useRenderStats();
  const total = Object.values(stats).reduce((sum, s) => sum + s.count, 0);

  return (
    <div className="render-tree">
      <svg viewBox="0 0 620 300" role="img" aria-label="Live component render tree">
        <g transform={`translate(${ROOT.x}, ${ROOT.y})`}>
          <circle r={22} fill="var(--surface-raised)" stroke="var(--accent-blue)" strokeWidth={1.5} />
          <text
            y={4}
            textAnchor="middle"
            fill="var(--text)"
            fontFamily="var(--font-mono)"
            fontWeight="600"
            fontSize="11"
          >
            App
          </text>
        </g>
        {NODES.map((node) => (
          <TreeNode key={node.name} node={node} count={stats[node.name]?.count || 0} />
        ))}
      </svg>
      <div className="render-tree-footer">
        <span className="dot amber" /> node lit = just re-rendered
        <span className="render-tree-total mono">{total} renders this session</span>
      </div>
    </div>
  );
}
