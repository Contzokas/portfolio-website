'use client';

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { navLinks } from "./navLinks";

export default function Navigation() {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  // The label is picked by CSS from the .dark class, so no state is needed and nothing flashes on load.
  const toggleTheme = () => {
    const next = !document.documentElement.classList.contains('dark');
    document.documentElement.classList.toggle('dark', next);
    localStorage.setItem('theme', next ? 'dark' : 'light');
  };

  const themeButton = (
    <button
      onClick={toggleTheme}
      className="px-3 py-2 text-xs text-muted hover:text-accent transition-colors"
      aria-label="Toggle light/dark theme"
    >
      [<span className="dark:hidden">light</span><span className="hidden dark:inline">dark</span>]
    </button>
  );

  return (
    <nav aria-label="Main navigation" className="fixed top-0 inset-x-0 z-50 border-b border-line bg-bg/85 backdrop-blur-md">
      <div className="max-w-6xl mx-auto px-5 h-14 flex items-center justify-between gap-4">
        <Link href="/" className="text-sm font-bold tracking-wide shrink-0">
          <span className="text-accent">ct</span>
          <span className="text-muted">@</span>portfolio
          <span className="text-muted">:~</span>
        </Link>

        <div className="hidden md:flex items-center">
          {navLinks.map(({ href, label }, i) => {
            const active = pathname === href;
            return (
              <Link
                key={href}
                href={href}
                aria-current={active ? 'page' : undefined}
                className={`px-3 py-2 text-[13px] transition-colors ${
                  active ? 'text-accent-ink bg-accent font-bold' : 'text-muted hover:text-fg'
                }`}
              >
                {i}:{label}{active && '*'}
              </Link>
            );
          })}
          <span className="mx-2 h-4 w-px bg-line" aria-hidden="true" />
          {themeButton}
          <a
            href="https://github.com/Contzokas"
            target="_blank"
            rel="noopener noreferrer"
            className="px-3 py-2 text-xs text-muted hover:text-accent transition-colors"
          >
            github↗
          </a>
        </div>

        <div className="flex md:hidden items-center">
          {themeButton}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="px-3 py-2 text-xs text-fg"
            aria-label="Toggle menu"
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? '[x]' : '[≡]'}
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <div className="md:hidden border-t border-line bg-bg">
          <div className="flex flex-col px-5 py-3">
            {navLinks.map(({ href, label }, i) => (
              <Link
                key={href}
                href={href}
                onClick={() => setIsMenuOpen(false)}
                aria-current={pathname === href ? 'page' : undefined}
                className={`py-3 text-sm ${pathname === href ? 'text-accent' : 'text-fg'}`}
              >
                <span className="text-muted">{i}:</span> ./{label}
              </Link>
            ))}
            <a
              href="https://github.com/Contzokas"
              target="_blank"
              rel="noopener noreferrer"
              className="py-3 text-sm text-fg"
            >
              <span className="text-muted">$</span> open github↗
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
