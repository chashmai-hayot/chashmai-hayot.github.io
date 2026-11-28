import { useState } from 'react';
import { Droplets } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackTitle,
}: ResilientImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-teal-50 via-slate-100 to-slate-200 text-teal-800 p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Droplets className="w-8 h-8 mb-2 text-teal-700/70" strokeWidth={1.5} />
        {fallbackTitle && (
          <span className="text-xs font-medium text-slate-600 max-w-[22ch] leading-snug">
            {fallbackTitle}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
      loading="lazy"
    />
  );
}
