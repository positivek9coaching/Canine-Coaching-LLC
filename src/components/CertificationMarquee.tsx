import { CERTIFICATION_BADGES, type CertificationBadge } from '../data/siteData';

interface CertificationMarqueeProps {
  badges?: CertificationBadge[];
  heading?: string;
  compact?: boolean;
}

export function CertificationMarquee({
  badges = CERTIFICATION_BADGES,
  heading,
  compact = false,
}: CertificationMarqueeProps) {
  return (
    <div
      className={`border-y border-line bg-surface ${compact ? 'py-7' : 'py-10 sm:py-12'}`}
      aria-label={heading || 'Certifications and professional affiliations'}
    >
      {heading && (
        <div className="mx-auto mb-6 max-w-[1160px] px-5 text-center sm:px-8">
          <p className="text-xs font-semibold tracking-wider text-ink-muted uppercase">{heading}</p>
        </div>
      )}

      <div className="marquee-container relative w-full overflow-hidden">
        {/* Soft white fade masks on left and right edges */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 bottom-0 left-0 z-10 w-16 bg-gradient-to-r from-surface to-transparent sm:w-28"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 right-0 bottom-0 z-10 w-16 bg-gradient-to-l from-surface to-transparent sm:w-28"
        />

        <div className="marquee-track items-center">
          {/* Primary sequence */}
          <div className="flex shrink-0 items-center gap-12 pr-12 sm:gap-16 sm:pr-16">
            {badges.map((badge) => (
              <div
                key={`a-${badge.id}`}
                className="flex shrink-0 items-center justify-center"
              >
                <img
                  src={badge.src}
                  alt={badge.name}
                  referrerPolicy="no-referrer"
                  loading="eager"
                  className={`${
                    compact ? 'h-12 sm:h-14' : 'h-14 sm:h-[68px]'
                  } w-auto max-w-[230px] object-contain opacity-95 transition-opacity duration-200 hover:opacity-100`}
                />
              </div>
            ))}
          </div>

          {/* Duplicate sequence for seamless infinite looping */}
          <div
            className="flex shrink-0 items-center gap-12 pr-12 sm:gap-16 sm:pr-16"
            aria-hidden="true"
          >
            {badges.map((badge) => (
              <div
                key={`b-${badge.id}`}
                className="flex shrink-0 items-center justify-center"
              >
                <img
                  src={badge.src}
                  alt=""
                  referrerPolicy="no-referrer"
                  loading="eager"
                  className={`${
                    compact ? 'h-12 sm:h-14' : 'h-14 sm:h-[68px]'
                  } w-auto max-w-[230px] object-contain opacity-95 transition-opacity duration-200 hover:opacity-100`}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
