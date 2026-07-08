# Render Lab — React Component Rendering

A single-page React app that demonstrates the core ways React renders and
re-renders components, with a **live diagram** that lights up in real time
as you interact with each demo.

## Run it

You need [Node.js](https://nodejs.org) 18+ installed.

```bash
npm install
npm run dev
```

Then open the URL Vite prints (usually `http://localhost:5173`).

To build a production bundle: `npm run build` (output goes to `dist/`).

## What's inside

The hero section holds a live **Render Tree** — an SVG diagram wired to every
demo component below it. Every time a tracked component renders, its node
flashes amber. This is powered by a tiny custom pub-sub store
(`src/store/renderStatsStore.js`) read with React's `useSyncExternalStore`,
so only the diagram re-renders when stats change — not the tracked
components themselves.

Six numbered lessons, each a self-contained concept:

| # | Concept | File | What to try |
|---|---------|------|--------------|
| 01 | Conditional rendering | `src/demos/ConditionalRenderingDemo.jsx` | Switch status pills; notice the ternary/`&&`/lookup-table patterns in the code |
| 02 | Lists & keys | `src/demos/ListRenderingDemo.jsx` | Add/remove/check tasks; see `.map()` + stable `key` props at work |
| 03 | Memoization | `src/demos/MemoizationDemo.jsx`, `MemoChild.jsx` | Toggle "Optimize" off/on, then click "Trigger unrelated parent state" and watch the child's render count in the tree |
| 04 | Context API | `src/demos/ContextDemo.jsx`, `src/context/ThemeContext.jsx` | Change the theme; only the deep consumer re-renders, not the layer in between |
| 05 | Custom hooks | `src/demos/CustomHookDemo.jsx`, `src/hooks/useLocalStorage.js`, `src/hooks/useTick.js` | Change the counter, refresh the page — it persists |
| 06 | Lazy loading & Suspense | `src/demos/LazySuspenseDemo.jsx`, `HeavyPanel.jsx` | Mount the panel and watch the Suspense fallback before it appears |

## Project structure

```
src/
  App.jsx                 top-level layout, wires up all six sections
  index.css                design tokens + all styling
  main.jsx                 React root
  components/               shared UI (Navbar, Hero, RenderTree, RenderBadge, Section)
  context/ThemeContext.jsx  Context API provider used in lesson 04
  hooks/                    useRenderTracker, useRenderStats, useLocalStorage, useTick
  demos/                    one folder-free file per lesson
  store/renderStatsStore.js external store powering the live diagram
```

## Concepts covered (for your write-up)

- **Conditional rendering** — ternaries, `&&` short-circuiting, and a
  lookup-table of view functions instead of a long `if/else` chain.
- **List rendering & keys** — `Array.map()` to render elements, and why a
  stable, unique `key` (not array index) matters for correct DOM diffing.
- **Memoization** — `React.memo` to skip re-rendering a component when its
  props haven't changed, plus `useMemo`/`useCallback` to keep computed values
  and function references stable across renders.
- **Context API** — sharing state across the tree with `createContext` /
  `useContext` without prop drilling, and why only components that actually
  call `useContext` re-render on a context change.
- **Custom hooks** — packaging reusable stateful logic (`useLocalStorage`,
  `useTick`) behind a single function call.
- **Lazy loading & Suspense** — `React.lazy()` + `<Suspense>` to code-split a
  component and show a fallback while it loads.
- **`useSyncExternalStore`** (bonus) — subscribing a component to state that
  lives outside React, used to build the live Render Tree diagram itself.

## Notes

- No UI framework or component library is used — every element is plain
  React + CSS so it's easy to read top to bottom.
- All fonts are loaded from Google Fonts in `index.html`; the app needs
  network access on first load for those (it still works without them, just
  falls back to system fonts).
