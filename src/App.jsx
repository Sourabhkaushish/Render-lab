import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import Section from './components/Section.jsx';
import ConditionalRenderingDemo from './demos/ConditionalRenderingDemo.jsx';
import ListRenderingDemo from './demos/ListRenderingDemo.jsx';
import MemoizationDemo from './demos/MemoizationDemo.jsx';
import ContextDemo from './demos/ContextDemo.jsx';
import CustomHookDemo from './demos/CustomHookDemo.jsx';
import LazySuspenseDemo from './demos/LazySuspenseDemo.jsx';

export default function App() {
  return (
    <>
      <Navbar />
      <main className="app-shell">
        <Hero />

        <Section
          id="conditional"
          number="01"
          label="Conditional rendering"
          title="Render different UI from the same component"
          description="Ternaries, && short-circuits, and a lookup-table of view functions — three ways to branch what gets rendered without duplicating your component."
        >
          <ConditionalRenderingDemo />
        </Section>

        <Section
          id="lists"
          number="02"
          label="Lists & keys"
          title="Turn arrays of data into arrays of elements"
          description="Array.map() renders the list; stable, unique key props tell React which element is which across re-renders, so it can update the DOM efficiently instead of rebuilding it."
        >
          <ListRenderingDemo />
        </Section>

        <Section
          id="memo"
          number="03"
          label="Memoization"
          title="Skip renders that wouldn't change anything"
          description="React.memo, useMemo, and useCallback work together to stop expensive components from re-rendering when their props haven't meaningfully changed."
        >
          <MemoizationDemo />
        </Section>

        <Section
          id="context"
          number="04"
          label="Context API"
          title="Pass data down without threading props through every layer"
          description="A ThemeProvider makes a value available anywhere below it in the tree. Only components that actually call useContext() re-render when that value changes."
        >
          <ContextDemo />
        </Section>

        <Section
          id="hooks"
          number="05"
          label="Custom hooks"
          title="Package reusable stateful logic behind one function call"
          description="useLocalStorage and useTick both wrap useState/useEffect internally, so any component can opt into persisted state or a ticking clock in a single line."
        >
          <CustomHookDemo />
        </Section>

        <Section
          id="suspense"
          number="06"
          label="Lazy loading & suspense"
          title="Defer rendering until code — and data — are ready"
          description="React.lazy() splits a component into its own chunk, and Suspense renders a fallback until that chunk (and the component's own effects) are ready to show."
        >
          <LazySuspenseDemo />
        </Section>

        <footer className="app-footer">
          <span className="mono muted">Render Lab — built to demonstrate React rendering patterns</span>
        </footer>
      </main>
    </>
  );
}
