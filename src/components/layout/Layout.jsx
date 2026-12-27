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

// Footer mirrors the IA rather than flattening it: the same two groups the
// nav menus use, then the handful of links that aren't tools. A flat row of
// every destination was alphabetical but unscannable — "Buildings" sat next
// to "Catalog" with nothing to say they belong to different halves of the
// site.
const footerGroups = [
  { heading: 'Trackers', links: profileTools },
  { heading: 'Reference', links: referenceTools },
];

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

// Below `lg` the inline nav wrapped onto three rows — brand, links, then the
// support badge stranded on a line of its own — eating a fifth of a phone
// screen before any content. There it collapses into this panel instead.
function MobileNav({ open, onNavigate }) {
  if (!open) return null;
  return (
    // min-h-0 lets this shrink below its content inside the flex column
    // above; overscroll-contain stops a scroll that reaches the end of the
    // menu from carrying on into the page behind it.
    <div
      id="mobile-nav"
      className="min-h-0 overflow-y-auto overscroll-contain border-t border-line bg-page lg:hidden"
    >
      <nav aria-label="Main" className={`${WRAP} flex flex-col gap-4 py-4`}>
        <div className="flex flex-col">
          {[...(indexTool ? [toLink(indexTool)] : []), ...trailingTopLinks].map(
            (t) => (
              <NavLink
                key={t.to}
                to={t.to}
                end={t.end}
                onClick={onNavigate}
                className={({ isActive }) =>
                  [
                    'rounded-md px-2 py-2 text-sm transition-colors focus-ring',
                    isActive ? 'text-accent' : 'text-fg hover:bg-surface',
                  ].join(' ')
                }
              >
                {t.label}
              </NavLink>
            ),
          )}
        </div>
        {[
          { heading: 'Tools', links: profileTools },
          { heading: 'Reference', links: referenceTools },
        ].map((group) => (
          <div key={group.heading}>
            <p className="h-eyebrow px-2 pb-1">{group.heading}</p>
            <div className="flex flex-col">
              {group.links.map((t) => (
                <div key={t.to}>
                  <NavLink
                    to={t.to}
                    end={t.end}
                    onClick={onNavigate}
                    className={({ isActive }) =>
                      [
                        'block rounded-md px-2 py-2 text-sm transition-colors focus-ring',
                        isActive ? 'text-accent' : 'text-fg hover:bg-surface',
                      ].join(' ')
                    }
                  >
                    {t.label}
                  </NavLink>
                  {t.children.map((c) => (
                    <NavLink
                      key={c.to}
                      to={c.to}
                      end={c.end}
                      onClick={onNavigate}
                      className={({ isActive }) =>
                        [
                          'block rounded-md py-1.5 pl-6 pr-2 text-xs transition-colors focus-ring',
                          isActive
                            ? 'text-accent'
                            : 'text-muted hover:bg-surface hover:text-fg',
                        ].join(' ')
                      }
                    >
                      {c.label}
                    </NavLink>
                  ))}
                </div>
              ))}
            </div>
          </div>
        ))}
      </nav>
    </div>
  );
}

export default function Layout() {
  const { pathname } = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  // Route changes close the panel. Adjusting state during render rather than
  // in an effect, as React recommends for state derived from a prop — an
  // effect here would cascade a second render on every navigation.
  const [menuPath, setMenuPath] = useState(pathname);
  if (menuPath !== pathname) {
    setMenuPath(pathname);
    setMenuOpen(false);
  }

  // Escape closes it too, as it does the desktop dropdowns.
  useEffect(() => {
    if (!menuOpen) return;
    function onKey(e) {
      if (e.key === 'Escape') setMenuOpen(false);
    }
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  return (
    <div className="min-h-screen text-fg">
      <MovedBanner />
      {/* `max-h-svh` + a flex column is what lets MobileNav scroll. The
          header is sticky, so once it grows taller than the viewport its
          overflow is pinned off-screen and no amount of page scrolling can
          reach it — the last nav links were simply unreachable on a phone.
          Capping the header at the small-viewport height makes the panel,
          as a shrinkable flex child, scroll its own overflow instead.
          `svh` rather than `dvh` so the cap does not change as a mobile
          browser's toolbars retract. */}
      <header className="sticky top-0 z-20 flex max-h-svh flex-col border-b border-line bg-page">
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
          <nav
            aria-label="Main"
            className="hidden flex-wrap items-center gap-x-2 gap-y-1 lg:flex"
          >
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
          </nav>

          {/* Support badge and menu button stay on the brand's row at every
              width, so the header is one line on a phone. */}
          <div className="flex items-center gap-2">
            <a
              href={SUPPORT_URL}
              target="_blank"
              rel="noopener"
              aria-label="Buy me a coffee"
              className="inline-flex items-center rounded-lg bg-white p-1 transition-transform hover:scale-105 focus-ring"
            >
              <img
                src={COFFEE_SRC}
                alt="Buy me a coffee"
                width="40"
                height="40"
                className="block h-9 w-auto"
              />
            </a>
            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              className="inline-flex items-center justify-center rounded-md p-2 text-fg ring-1 ring-line transition-colors hover:bg-surface focus-ring lg:hidden"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 20 20"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                className="h-5 w-5"
              >
                {menuOpen ? (
                  <path d="M5 5l10 10M15 5L5 15" />
                ) : (
                  <path d="M3 6h14M3 10h14M3 14h14" />
                )}
              </svg>
            </button>
          </div>
        </div>
        <MobileNav open={menuOpen} onNavigate={() => setMenuOpen(false)} />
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
            className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
          >
            <div className="lg:col-span-1">
              <h2 className="h-eyebrow mb-3">palmon.aeiti.dev</h2>
              <p className="text-xs leading-relaxed text-muted">
                Fan-made tools for Palmon: Survival by{' '}
                <a
                  href={HOME_URL}
                  className="underline underline-offset-2 hover:text-fg"
                >
                  Aeiti
                </a>
                . Not affiliated with the game&apos;s publisher. Your tracker
                data is stored in this browser and never sent to a server.
              </p>
            </div>
            {footerGroups.map((group) => (
              <div key={group.heading}>
                <h2 className="h-eyebrow mb-3">{group.heading}</h2>
                <ul className="flex flex-col gap-2">
                  {group.links.map((item) => (
                    <li key={item.to}>
                      <NavLink
                        to={item.to}
                        end={item.end}
                        className={({ isActive }) =>
                          [
                            'text-xs transition-colors',
                            isActive
                              ? 'text-accent'
                              : 'text-muted hover:text-fg',
                          ].join(' ')
                        }
                      >
                        {item.label}
                      </NavLink>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <div>
              <h2 className="h-eyebrow mb-3">Elsewhere</h2>
              <ul className="flex flex-col gap-2">
                {trailingTopLinks.map((item) => (
                  <li key={item.to}>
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
                  </li>
                ))}
                <li>
                  <a href={HOME_URL} className="text-xs text-muted hover:text-fg">
                    aeiti.dev
                  </a>
                </li>
                <li>
                  <a
                    href={PRIVACY_URL}
                    className="text-xs text-muted hover:text-fg"
                  >
                    Privacy
                  </a>
                </li>
                <li>
                  <a
                    href={SUPPORT_URL}
                    target="_blank"
                    rel="noopener"
                    className="text-xs text-muted hover:text-fg"
                  >
                    Buy me a coffee
                  </a>
                </li>
              </ul>
            </div>
          </nav>
          <div className="mt-8 flex flex-wrap justify-between gap-4 border-t border-line pt-6 font-mono text-xs text-muted">
            <span>
              &copy; 2026 Aeiti
              {import.meta.env.VITE_APP_VERSION && (
                <> · v{import.meta.env.VITE_APP_VERSION}</>
              )}
            </span>
            <span>Free to use · Unofficial fan project</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
