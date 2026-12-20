import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import ErrorBoundary from './ErrorBoundary.jsx';
import MovedBanner from './MovedBanner.jsx';
import { ROUTES } from '../../routes.js';
import { SECTIONS, childrenOf, toolsInSection } from '../../tools.js';

const HOME_URL = 'https://aeiti.dev';
const PRIVACY_URL = 'https://aeiti.dev/privacy';
const SUPPORT_URL = 'https://buymeacoffee.com/aeiti';
const LOGO_SRC = `${import.meta.env.BASE_URL}logo-mark.svg`;
const COFFEE_SRC = `${import.meta.env.BASE_URL}coffee-cup.png`;

// Header and footer content width, matching aeiti.dev's .wrap:
// min(1100px, 100% - 2rem).
const WRAP = 'mx-auto w-full max-w-[calc(1100px+2rem)] px-4';

const toLink = (tool) => ({
  to: tool.path,
  label: tool.label,
  end: tool.end,
  children: childrenOf(tool.key).map((c) => ({
    to: c.path,
    label: c.label,
    end: c.end,
  })),
});

const profileTools = toolsInSection(SECTIONS.PROFILE).map(toLink);
const referenceTools = toolsInSection(SECTIONS.REFERENCE).map(toLink);

// Top nav order: the index tool (Dashboard) first, then two dropdowns — the
// Tools menu of per-profile trackers and the Reference menu of game-data
// catalogs — then the standalone top-level links (About). Both menus and the
// trailing links stay alphabetical, so adding a tool needs no edit here.
const topTools = toolsInSection(SECTIONS.TOP);
const indexTool = topTools.find((t) => t.index);
const trailingTopLinks = topTools
  .filter((t) => !t.index)
  .map(toLink)
  .sort((a, b) => a.label.localeCompare(b.label));

const navItems = [
  ...(indexTool ? [{ type: 'link', ...toLink(indexTool) }] : []),
  { type: 'menu', label: 'Tools', tools: profileTools },
  { type: 'menu', label: 'Reference', tools: referenceTools },
  ...trailingTopLinks.map((t) => ({ type: 'link', ...t })),
];

// Footer is a single flat row of every routable destination, alphabetical.
const footerLinks = [
  ...topTools,
  ...toolsInSection(SECTIONS.PROFILE),
  ...toolsInSection(SECTIONS.REFERENCE),
]
  .map(toLink)
  .sort((a, b) => a.label.localeCompare(b.label));

// aeiti.dev nav: muted links, the current page in full text colour.
function linkClass({ isActive }) {
  return [
    'whitespace-nowrap rounded-md px-2 py-1.5 text-sm transition-colors focus-ring',
    isActive ? 'text-fg' : 'text-muted hover:text-fg',
  ].join(' ');
}

// A hover/click dropdown of nav links, optionally with indented children
// (the Inventory hub). Used for both the Tools and Reference menus.
function NavMenu({ label, tools }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const location = useLocation();
  const isPathActive = (to) =>
    location.pathname === to || location.pathname.startsWith(`${to}/`);
  const isSectionActive = tools.some(
    (t) => isPathActive(t.to) || t.children.some((c) => isPathActive(c.to)),
  );

  useEffect(() => {
    if (!open) return;
    function onDocClick(e) {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    }
    function onKey(e) {
      if (e.key === 'Escape') setOpen(false);
    }
    document.addEventListener('mousedown', onDocClick);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDocClick);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const buttonClass = [
    'inline-flex items-center gap-1 whitespace-nowrap rounded-md px-2 py-1.5 text-sm transition-colors focus-ring',
    isSectionActive ? 'text-fg' : 'text-muted hover:text-fg',
  ].join(' ');

  return (
    <div
      ref={ref}
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        type="button"
        className={buttonClass}
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="menu"
        aria-expanded={open}
      >
        {label}
        <svg
          aria-hidden="true"
          viewBox="0 0 20 20"
          className="h-3 w-3"
          fill="currentColor"
        >
          <path
            fillRule="evenodd"
            d="M5.23 7.21a.75.75 0 011.06.02L10 11.06l3.71-3.83a.75.75 0 111.08 1.04l-4.24 4.38a.75.75 0 01-1.08 0L5.21 8.27a.75.75 0 01.02-1.06z"
            clipRule="evenodd"
          />
        </svg>
      </button>
      {open && (
        // Wrapper sits flush against the button (no margin gap) and uses
        // transparent top padding to preserve the visual offset. Without
        // this the cursor crosses a dead zone when moving from the button
        // to the menu, triggering onMouseLeave on the parent and closing.
        <div className="absolute right-0 top-full z-10 pt-1">
          <div
            role="menu"
            className="min-w-[12rem] overflow-hidden rounded-card bg-surface py-1 shadow-xl ring-1 ring-line"
          >
            {tools.map((t) => {
              const active = isPathActive(t.to);
              return (
                <div key={t.to}>
                  <Link
                    to={t.to}
                    role="menuitem"
                    onClick={() => setOpen(false)}
                    className={[
                      'block px-3 py-2 text-sm transition-colors',
                      active
                        ? 'bg-page text-accent'
                        : 'text-fg hover:bg-page',
                    ].join(' ')}
                  >
                    {t.label}
                  </Link>
                  {t.children.map((c) => {
                    const childActive = isPathActive(c.to);
                    return (
                      <Link
                        key={c.to}
                        to={c.to}
                        role="menuitem"
                        onClick={() => setOpen(false)}
                        className={[
                          'block py-1.5 pl-6 pr-3 text-xs transition-colors',
                          childActive
                            ? 'bg-page text-accent'
                            : 'text-muted hover:bg-page hover:text-fg',
                        ].join(' ')}
                      >
                        {c.label}
                      </Link>
                    );
                  })}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

export default function Layout() {
  const { pathname } = useLocation();
  return (
    <div className="min-h-screen text-fg">
      <MovedBanner />
      <header className="sticky top-0 z-20 border-b border-line bg-page">
        <div
          className={`${WRAP} flex flex-wrap items-center justify-between gap-x-4 gap-y-2 py-3.5`}
        >
          <NavLink
            to={ROUTES.home}
            className="inline-flex items-center font-mono font-bold tracking-[0.02em] text-fg focus-ring"
          >
            <img
              className="mr-2 block h-auto w-7"
              src={LOGO_SRC}
              alt=""
              width="28"
              height="26"
            />
            palmon<span className="text-accent">.</span>aeiti
            <span className="text-accent">.</span>dev
          </NavLink>
          <nav aria-label="Main" className="flex flex-wrap items-center gap-x-2 gap-y-1">
            {navItems.map((item) =>
              item.type === 'menu' ? (
                <NavMenu key={item.label} label={item.label} tools={item.tools} />
              ) : (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  className={linkClass}
                >
                  {item.label}
                </NavLink>
              ),
            )}
            <a
              href={SUPPORT_URL}
              target="_blank"
              rel="noopener"
              aria-label="Buy me a coffee"
              className="ml-1 inline-flex items-center rounded-lg bg-white p-1 transition-transform hover:scale-105 focus-ring"
            >
              <img
                src={COFFEE_SRC}
                alt="Buy me a coffee"
                width="40"
                height="40"
                className="block h-9 w-auto"
              />
            </a>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-4 py-6">
        <ErrorBoundary key={pathname}>
          <Outlet />
        </ErrorBoundary>
      </main>

      <footer className="mt-6 border-t border-line text-sm text-muted">
        <div className={`${WRAP} py-6`}>
          <nav
            aria-label="Footer"
            className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2"
          >
            {footerLinks.map((item, i) => (
              <div key={item.to} className="flex items-center gap-x-4">
                {i > 0 && (
                  <span aria-hidden className="text-line">
                    ·
                  </span>
                )}
                <NavLink
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) =>
                    [
                      'text-xs transition-colors',
                      isActive ? 'text-accent' : 'text-muted hover:text-fg',
                    ].join(' ')
                  }
                >
                  {item.label}
                </NavLink>
              </div>
            ))}
          </nav>
          <div className="mt-6 flex flex-wrap justify-between gap-4 border-t border-line pt-6">
            <span>
              Made by{' '}
              <a href={HOME_URL} className="text-muted underline underline-offset-2 hover:text-fg">
                Aeiti
              </a>
              . Fan-made tools for Palmon: Survival, not affiliated with the
              game&apos;s publisher.
            </span>
            <span>
              Free to use. If it saved you time,{' '}
              <a
                href={SUPPORT_URL}
                target="_blank"
                rel="noopener"
                className="text-muted underline underline-offset-2 hover:text-fg"
              >
                buy me a coffee
              </a>
              .{' · '}
              <a
                href={PRIVACY_URL}
                className="text-muted underline underline-offset-2 hover:text-fg"
              >
                Privacy
              </a>
            </span>
          </div>
          <div className="mt-4 font-mono text-xs text-muted">
            &copy; 2026 Aeiti
            {import.meta.env.VITE_APP_VERSION && (
              <> · v{import.meta.env.VITE_APP_VERSION}</>
            )}
          </div>
        </div>
      </footer>
    </div>
  );
}
