import { useState } from 'react';
import { Sprout } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

export function ResilientImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackLabel,
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="w-full h-full bg-gradient-to-br from-primary via-[#21513d] to-[#0E3727] flex flex-col items-center justify-center gap-3 p-6 text-on-primary text-center"
      >
        <span className="inline-flex h-12 w-12 items-center justify-center rounded-DEFAULT bg-accent text-on-accent">
          <Sprout className="w-6 h-6" aria-hidden="true" />
        </span>
        <span className="font-headline text-headline-sm text-on-primary">
          {fallbackLabel || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
