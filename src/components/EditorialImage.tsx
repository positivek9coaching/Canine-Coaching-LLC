import { useState } from 'react';
import { PawPrint } from 'lucide-react';

interface EditorialImageProps {
  src: string;
  alt: string;
  className?: string;
  aspectClass?: string;
  objectPositionClass?: string;
  priority?: boolean;
  zoomHover?: boolean;
  fallbackLabel?: string;
}

export function EditorialImage({
  src,
  alt,
  className = '',
  aspectClass = 'aspect-[4/3]',
  objectPositionClass = 'object-center',
  priority = false,
  zoomHover = true,
  fallbackLabel = 'Canine Coaching, LLC',
}: EditorialImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`relative flex flex-col items-center justify-center gap-3 overflow-hidden border border-line bg-band px-6 text-center ${aspectClass} ${className}`}
        role="img"
        aria-label={alt}
      >
        <PawPrint className="h-8 w-8 text-pine/60" aria-hidden="true" />
        <p className="text-sm font-medium text-ink-secondary">{fallbackLabel}</p>
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden bg-band ${zoomHover ? 'editorial-image-zoom' : ''} ${aspectClass} ${className}`}
    >
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        onError={() => setFailed(true)}
        className={`h-full w-full object-cover ${objectPositionClass}`}
      />
    </div>
  );
}
