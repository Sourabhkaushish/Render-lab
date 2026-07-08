const LINKS = [
  { href: '#conditional', label: 'Conditional' },
  { href: '#lists', label: 'Lists & Keys' },
  { href: '#memo', label: 'Memoization' },
  { href: '#context', label: 'Context' },
  { href: '#hooks', label: 'Custom Hooks' },
  { href: '#suspense', label: 'Lazy & Suspense' },
];

export default function Navbar() {
  return (
    <header className="navbar">
      <div className="app-shell navbar-inner">
        <a className="brand" href="#top">
          <span className="brand-mark" aria-hidden="true" />
          Render<span className="mono">Lab</span>
        </a>
        <nav className="nav-links">
          {LINKS.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
