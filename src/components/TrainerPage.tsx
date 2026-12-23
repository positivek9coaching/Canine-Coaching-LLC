import { Check } from 'lucide-react';
import { ABOUT_CONTENT, IMAGES } from '../data/siteData';
import { EditorialImage } from './EditorialImage';
import { CertificationsSection } from './CertificationsSection';
import { Reveal } from './Reveal';

export function TrainerPage() {
  return (
    <div>
      {/* Page title header */}
      <section className="border-b border-line bg-band py-14 sm:py-18">
        <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
          <p className="text-xs font-semibold tracking-[0.09em] text-pine uppercase">About Us</p>
          <h1 className="font-display mt-2 text-[clamp(2rem,3.6vw,3rem)] font-semibold text-slate-deep">
            {ABOUT_CONTENT.philosophyTitle}
          </h1>
        </div>
      </section>

      {/* Philosophy band */}
      <section className="bg-surface py-16 sm:py-22">
        <Reveal className="mx-auto max-w-[820px] space-y-5 px-5 text-[17px] leading-[1.72] text-ink-secondary sm:px-8">
          {ABOUT_CONTENT.philosophyParagraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </Reveal>
      </section>

      {/* Meet Hillary Fitilis bio */}
      <section className="border-t border-line bg-canvas py-16 sm:py-22">
        <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
          <div className="grid grid-cols-1 items-start gap-10 md:grid-cols-12 md:gap-14">
            <Reveal className="md:col-span-5 lg:col-span-4">
              <EditorialImage
                src={IMAGES.trainerPortrait.src}
                alt={IMAGES.trainerPortrait.alt}
                aspectClass="aspect-[3/4]"
                objectPositionClass="object-top"
                priority
                fallbackLabel="Hillary Fitilis, CBCC-KA, CPDT-KA, ACC"
              />
              <div className="mt-4 border-t border-line pt-4 text-sm text-ink-secondary">
                <p className="font-semibold text-slate-deep">Hillary Fitilis</p>
                <p className="mt-0.5 text-ink-muted">CBCC-KA, CPDT-KA, ACC</p>
              </div>
            </Reveal>

            <Reveal
              delayMs={80}
              className="space-y-6 text-base leading-[1.7] text-ink-secondary md:col-span-7 lg:col-span-8"
            >
              <h2 className="font-display text-2xl leading-snug font-semibold text-slate-deep sm:text-3xl">
                {ABOUT_CONTENT.bioTitle}
              </h2>

              {ABOUT_CONTENT.bioIntroParagraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}

              {/* Three canine disciplines */}
              <div className="divide-y divide-line border-t border-b border-line">
                {ABOUT_CONTENT.disciplines.map((item) => (
                  <div key={item.title} className="py-4">
                    <h3 className="font-display text-[17px] font-semibold text-slate-deep">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-[15.5px] leading-relaxed text-ink-secondary">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>

              <p>{ABOUT_CONTENT.credentialsIntro}</p>

              <ul className="space-y-3">
                {ABOUT_CONTENT.credentialsList.map((cred) => (
                  <li
                    key={cred}
                    className="flex items-start gap-2.5 text-[15.5px] leading-relaxed text-ink-secondary"
                  >
                    <Check className="mt-1 h-4 w-4 shrink-0 text-pine" aria-hidden="true" />
                    <span>{cred}</span>
                  </li>
                ))}
              </ul>

              <p>{ABOUT_CONTENT.closingParagraph}</p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Scrolling certification banner + credentials list */}
      <CertificationsSection />
    </div>
  );
}
