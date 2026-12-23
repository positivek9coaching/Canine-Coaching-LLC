import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BUSINESS_NAME, IMAGES, type PageRoute } from '../data/siteData';

interface HeaderProps {
  activePage: PageRoute;
  onNavigate: (page: PageRoute) => void;
}

const NAV_ITEMS: Array<{ id: PageRoute; label: string }> = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About Me' },
  { id: 'services', label: 'Services' },
  { id: 'faq', label: 'FAQ' },
  { id: 'contact', label: 'Contact' },
];

export function Header({ activePage, onNavigate }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLinkClick = (page: PageRoute) => {
    setMenuOpen(false);
    onNavigate(page);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-surface/98 backdrop-blur-sm">
      <div className="mx-auto flex h-[72px] max-w-[1160px] items-center justify-between gap-8 px-5 sm:px-8">
        {/* Zone 1: Brand mark & wordmark */}
        <button
          type="button"
          onClick={() => handleLinkClick('home')}
          className="inline-flex items-center gap-2.5 font-display text-lg font-semibold tracking-[0.01em] text-slate-deep whitespace-nowrap shrink-0 transition-opacity duration-150 hover:opacity-80 cursor-pointer sm:text-[19px]"
        >
          <img
            src={IMAGES.logoMark.src}
            alt=""
            aria-hidden="true"
            className="h-6 w-auto shrink-0 object-contain sm:h-7"
          />
          <span>{BUSINESS_NAME}</span>
        </button>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-6 md:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleLinkClick(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-1 text-[15px] font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'text-slate-deep after:absolute after:right-0 after:bottom-0 after:left-0 after:h-[1.5px] after:bg-pine'
                    : 'text-ink-secondary hover:text-slate-deep'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action + mobile trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleLinkClick('contact')}
            className="hidden rounded-sm bg-pine px-4.5 py-2 text-sm font-medium text-white transition-colors duration-150 hover:bg-pine-hover whitespace-nowrap shrink-0 cursor-pointer lg:inline-flex"
          >
            Free Discovery Call
          </button>
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-sm text-slate-deep transition-colors hover:bg-band md:hidden"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu drawer */}
      {menuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-line bg-surface px-5 py-4 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleLinkClick(item.id)}
                  className={`flex min-h-[44px] w-full items-center px-2 text-left text-base font-medium transition-colors ${
                    isActive
                      ? 'bg-band text-slate-deep'
                      : 'text-ink-secondary hover:bg-band hover:text-slate-deep'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => handleLinkClick('contact')}
              className="mt-3 flex min-h-[44px] w-full items-center justify-center rounded-sm bg-pine px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-pine-hover"
            >
              Book a Free Discovery Call
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
