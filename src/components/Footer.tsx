import {
  BUSINESS_EMAIL,
  BUSINESS_NAME,
  IMAGES,
  type PageRoute,
} from '../data/siteData';

interface FooterProps {
  onNavigate: (page: PageRoute) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-pine text-white">
      <div className="mx-auto max-w-[1160px] px-5 py-14 sm:px-8 sm:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-8">
          {/* Column 1: Full white logo on #5d6d71 brand slate */}
          <div className="md:col-span-5">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="cursor-pointer text-left transition-opacity hover:opacity-90"
              aria-label={`${BUSINESS_NAME} — Home`}
            >
              <img
                src={IMAGES.logoFullWhite.src}
                alt={IMAGES.logoFullWhite.alt}
                className="h-24 w-auto object-contain sm:h-28"
              />
            </button>
            <p className="mt-4 text-sm font-medium tracking-[0.08em] text-white/85">
              CBCC-KA, CPDT-KA
            </p>
            <p className="mt-2.5 max-w-sm text-[15px] leading-relaxed text-white/80">
              Positive, fear-free training focuses on building desired behaviors through rewards.
            </p>
          </div>

          {/* Column 2: Navigation */}
          <div className="md:col-span-3 md:pt-3">
            <h2 className="font-sans text-xs font-semibold tracking-[0.09em] text-white/70 uppercase">
              Pages
            </h2>
            <ul className="mt-4 space-y-2.5 text-[15px]">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home')}
                  className="text-white/85 transition-colors hover:text-white cursor-pointer"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('services')}
                  className="text-white/85 transition-colors hover:text-white cursor-pointer"
                >
                  Services
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="text-white/85 transition-colors hover:text-white cursor-pointer"
                >
                  About Us
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('faq')}
                  className="text-white/85 transition-colors hover:text-white cursor-pointer"
                >
                  FAQ
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="text-white/85 transition-colors hover:text-white cursor-pointer"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Direct Contact */}
          <div className="md:col-span-4 md:pt-3">
            <h2 className="font-sans text-xs font-semibold tracking-[0.09em] text-white/70 uppercase">
              Contact
            </h2>
            <div className="mt-4 space-y-2.5 text-[15px] text-white/85">
              <p>
                <a
                  href={`mailto:${BUSINESS_EMAIL}`}
                  className="text-white underline decoration-white/40 underline-offset-4 transition-colors hover:decoration-white"
                >
                  {BUSINESS_EMAIL}
                </a>
              </p>
              <p>Bethesda, MD</p>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-white/20 pt-6 text-sm text-white/75">
          <p>© {year} {BUSINESS_NAME}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
