import { ArrowRight } from 'lucide-react';
import {
  COMMON_CHALLENGES,
  HOME_CONTENT,
  IMAGES,
  type PageRoute,
} from '../data/siteData';
import { Reveal } from './Reveal';
import { CertificationMarquee } from './CertificationMarquee';

interface HomePageProps {
  onNavigate: (page: PageRoute, sectionId?: string) => void;
  onStartInquiry: () => void;
}

export function HomePage({ onNavigate, onStartInquiry }: HomePageProps) {
  return (
    <div>
      {/* Classic full-width editorial photograph hero */}
      <section className="relative bg-slate-deep">
        <div className="relative min-h-[500px] w-full overflow-hidden sm:min-h-[560px] lg:min-h-[620px]">
          <img
            src={IMAGES.hero.src}
            alt={IMAGES.hero.alt}
            referrerPolicy="no-referrer"
            loading="eager"
            decoding="sync"
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-slate-deep/90 via-slate-deep/55 to-slate-deep/20"
          />

          <div className="relative mx-auto flex min-h-[500px] max-w-[1160px] flex-col justify-end px-5 py-14 sm:min-h-[560px] sm:px-8 sm:py-18 lg:min-h-[620px] lg:py-22">
            <div className="max-w-3xl">
              <h1 className="font-display text-balance text-[clamp(2rem,4vw,3.35rem)] leading-[1.12] font-semibold tracking-tight text-white">
                {HOME_CONTENT.heroHeadline}
              </h1>
              <p className="mt-5 max-w-[60ch] text-base leading-relaxed font-normal text-white/92 sm:text-lg">
                {HOME_CONTENT.heroSubheadline}
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-6">
                <button
                  type="button"
                  onClick={onStartInquiry}
                  className="inline-flex min-h-[46px] items-center justify-center rounded-sm bg-pine px-6 py-2.5 text-[15px] font-medium text-white transition-colors duration-150 hover:bg-pine-hover cursor-pointer whitespace-nowrap"
                >
                  {HOME_CONTENT.primaryCta}
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('services')}
                  className="inline-flex min-h-[44px] items-center gap-1.5 text-[15px] font-medium text-white underline decoration-white/50 underline-offset-4 transition-colors hover:decoration-white cursor-pointer whitespace-nowrap"
                >
                  {HOME_CONTENT.secondaryCta}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Continuous scrolling certifications banner */}
      <CertificationMarquee compact />

      {/* Value Proposition */}
      <section className="bg-surface py-16 sm:py-24">
        <Reveal className="mx-auto max-w-[820px] px-5 sm:px-8">
          <p className="text-[17px] leading-[1.72] font-normal text-ink-secondary sm:text-[18.5px]">
            {HOME_CONTENT.valueProposition}
          </p>
        </Reveal>
      </section>

      {/* Common Challenges We Solve */}
      <section className="border-t border-line bg-canvas py-16 sm:py-24">
        <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
          <Reveal>
            <h2 className="font-display text-[clamp(1.75rem,3vw,2.35rem)] font-semibold text-slate-deep">
              Common Challenges We Solve
            </h2>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-x-12 gap-y-0 border-t border-line md:grid-cols-2">
            {COMMON_CHALLENGES.map((item, idx) => (
              <Reveal key={item.title} delayMs={Math.min(idx * 45, 220)}>
                <div className="border-b border-line py-7">
                  <h3 className="font-display text-xl font-semibold text-slate-deep">
                    {item.title}
                  </h3>
                  <p className="mt-2 max-w-[54ch] text-[15.5px] leading-relaxed text-ink-secondary">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
