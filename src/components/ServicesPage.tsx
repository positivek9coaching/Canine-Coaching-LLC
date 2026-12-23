import { Check } from 'lucide-react';
import {
  BEHAVIOR_PACKAGES,
  INITIAL_CONSULTATION,
  PACKAGES_INTRO,
  SEPARATION_ANXIETY_SERVICE,
  SERVICE_AREA_LINE,
} from '../data/siteData';
import { Reveal } from './Reveal';

interface ServicesPageProps {
  onStartInquiry: () => void;
}

export function ServicesPage({ onStartInquiry }: ServicesPageProps) {
  return (
    <div>
      {/* Page header with service area */}
      <section className="border-b border-line bg-band py-14 sm:py-18">
        <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
          <p className="text-xs font-semibold tracking-[0.09em] text-pine uppercase">Services</p>
          <h1 className="font-display mt-2 text-[clamp(2rem,3.6vw,3rem)] font-semibold text-slate-deep">
            Services
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-ink-secondary sm:text-lg">
            {SERVICE_AREA_LINE}
          </p>
        </div>
      </section>

      {/* Initial Behavior Consultation */}
      <section className="bg-surface py-16 sm:py-22">
        <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
          <Reveal>
            <article className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-5">
                <h2 className="font-display text-[clamp(1.65rem,2.6vw,2.2rem)] leading-snug font-semibold text-slate-deep">
                  {INITIAL_CONSULTATION.title}
                </h2>
                <p className="mt-4 text-base font-medium text-pine tabular-nums">
                  {INITIAL_CONSULTATION.investment}
                </p>
                <button
                  type="button"
                  onClick={onStartInquiry}
                  className="mt-6 inline-flex min-h-[44px] items-center justify-center rounded-sm bg-pine px-5 py-2.5 text-[15px] font-medium text-white transition-colors hover:bg-pine-hover cursor-pointer whitespace-nowrap"
                >
                  Book a Free Discovery Call
                </button>
                <p className="mt-2 text-xs text-ink-muted">
                  Complimentary 15-minute phone call
                </p>
              </div>

              <div className="space-y-5 text-[16px] leading-relaxed text-ink-secondary lg:col-span-7">
                <p>{INITIAL_CONSULTATION.summary}</p>
                <div className="border-t border-line pt-5">
                  <p className="text-xs font-semibold tracking-[0.08em] text-slate-deep uppercase">
                    What’s Included
                  </p>
                  <p className="mt-2">{INITIAL_CONSULTATION.whatsIncluded}</p>
                </div>
              </div>
            </article>
          </Reveal>
        </div>
      </section>

      {/* Comprehensive Behavior Modification Packages */}
      <section className="border-t border-line bg-canvas py-16 sm:py-22">
        <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
          <Reveal>
            <div className="max-w-3xl">
              <h2 className="font-display text-[clamp(1.65rem,2.6vw,2.2rem)] font-semibold text-slate-deep">
                Comprehensive Behavior Modification Packages
              </h2>
              <p className="mt-4 text-base leading-relaxed text-ink-secondary">
                {PACKAGES_INTRO}
              </p>
            </div>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
            {BEHAVIOR_PACKAGES.map((pkg, idx) => (
              <Reveal key={pkg.id} delayMs={idx * 70} className="flex">
                <article className="flex w-full flex-col justify-between border border-line bg-surface p-7 sm:p-9">
                  <div>
                    <h3 className="font-display text-2xl font-semibold text-slate-deep">
                      {pkg.title}
                    </h3>
                    <p className="mt-2 text-lg font-semibold text-pine tabular-nums">
                      {pkg.price}{' '}
                      <span className="font-normal text-ink-muted">({pkg.savings})</span>
                    </p>
                    <ul className="mt-6 space-y-3 border-t border-line pt-6">
                      {pkg.includes.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2.5 text-[15.5px] leading-relaxed text-ink-secondary"
                        >
                          <Check
                            className="mt-1 h-4 w-4 shrink-0 text-pine"
                            aria-hidden="true"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8 pt-2">
                    <button
                      type="button"
                      onClick={onStartInquiry}
                      className="inline-flex min-h-[44px] w-full items-center justify-center rounded-sm border border-pine bg-transparent px-5 py-2.5 text-sm font-medium text-pine transition-colors hover:bg-pine hover:text-white cursor-pointer sm:w-auto"
                    >
                      Book a Free Discovery Call
                    </button>
                    <p className="mt-2 text-xs text-ink-muted">
                      Complimentary 15-minute phone call
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Separation Anxiety Coaching */}
      <section className="border-t border-line bg-surface py-16 sm:py-22">
        <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
          <Reveal>
            <article className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-5">
                <h2 className="font-display text-[clamp(1.65rem,2.6vw,2.2rem)] leading-snug font-semibold text-slate-deep">
                  {SEPARATION_ANXIETY_SERVICE.title}
                </h2>
                <p className="mt-4 text-lg font-semibold text-pine tabular-nums">
                  {SEPARATION_ANXIETY_SERVICE.investment}
                </p>
                <button
                  type="button"
                  onClick={onStartInquiry}
                  className="mt-6 inline-flex min-h-[44px] items-center justify-center rounded-sm bg-pine px-5 py-2.5 text-[15px] font-medium text-white transition-colors hover:bg-pine-hover cursor-pointer whitespace-nowrap"
                >
                  Book a Free Discovery Call
                </button>
                <p className="mt-2 text-xs text-ink-muted">
                  Complimentary 15-minute phone call
                </p>
              </div>

              <div className="space-y-5 text-[16px] leading-relaxed text-ink-secondary lg:col-span-7">
                <p>{SEPARATION_ANXIETY_SERVICE.summary}</p>
                <div className="border-t border-line pt-5">
                  <p className="text-xs font-semibold tracking-[0.08em] text-slate-deep uppercase">
                    What’s Included
                  </p>
                  <p className="mt-2">{SEPARATION_ANXIETY_SERVICE.whatsIncluded}</p>
                </div>
              </div>
            </article>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
