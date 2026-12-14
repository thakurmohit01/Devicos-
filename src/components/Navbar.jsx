import { useState } from 'react';
import { CONFIG } from '../data/config';

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-warmwhite/95 backdrop-blur-md border-b border-sand/80">
      <nav
        className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 md:h-20 flex items-center justify-between"
        aria-label="Main navigation"
      >
        <a href="#top" className="flex items-center gap-2.5 group">
          <span
            className="w-9 h-9 rounded-full bg-pine text-warmwhite flex items-center justify-center font-serif text-lg shadow-sm"
            aria-hidden="true"
          >
            D
          </span>
          <div className="leading-tight">
            <span className="font-serif text-xl sm:text-2xl text-pine tracking-tight block">
              {CONFIG.SHORT_NAME}
            </span>
            <span className="text-[11px] uppercase tracking-[0.16em] text-charcoal/70 hidden sm:block">
              Mall Road · Shimla
            </span>
          </div>
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-7 text-[15px] font-medium text-charcoal/90">
          <a href="#story" className="hover:text-pine transition-colors py-1">Our Story</a>
          <a href="#menu" className="hover:text-pine transition-colors py-1">Menu</a>
          <a href="#bar" className="hover:text-pine transition-colors py-1">Bar</a>
          <a href="#events" className="hover:text-pine transition-colors py-1">Events</a>
          <a href="#visit" className="hover:text-pine transition-colors py-1">Visit</a>
          <a href="#reservations" className="btn-primary px-6 py-2.5 text-sm inline-flex items-center justify-center">
            Reserve
          </a>
        </div>

        {/* Mobile Controls */}
        <div className="flex md:hidden items-center gap-2">
          <a
            href="#reservations"
            className="btn-primary px-4 py-2 text-xs inline-flex items-center justify-center min-h-[44px]"
          >
            Reserve
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="w-11 h-11 rounded-full border border-sand bg-warmwhite text-pine flex items-center justify-center"
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileOpen ? (
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown Drawer */}
      {mobileOpen && (
        <div id="mobile-menu" className="md:hidden bg-warmwhite border-b border-sand px-4 pt-2 pb-5 shadow-soft">
          <div className="flex flex-col gap-1 text-base font-medium">
            {[
              ['#story', 'Our Story'],
              ['#restaurant', 'Restaurant'],
              ['#menu', 'Menu'],
              ['#bar', 'Bar (D Lounge)'],
              ['#events', 'Events'],
              ['#visit', 'Visit Us'],
            ].map(([href, label]) => (
              <a
                key={href}
                href={href}
                onClick={() => setMobileOpen(false)}
                className="py-3 px-3 rounded-xl hover:bg-sand-light text-charcoal"
              >
                {label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
