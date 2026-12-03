import { useState } from 'react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackIcon?: string;
  fallbackLabel?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackIcon = 'videocam',
  fallbackLabel = 'Silva Segurança Maricá',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-navy-deep via-secondary to-navy-deep text-on-primary p-6 text-center ${className}`}
      >
        <span className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-sky-accent/15 text-sky-accent">
          <span className="material-symbols-outlined text-3xl" aria-hidden="true">
            {fallbackIcon}
          </span>
        </span>
        <span className="font-label text-label-md text-primary-container max-w-xs">
          {fallbackLabel}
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
