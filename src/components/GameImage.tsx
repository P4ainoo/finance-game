import React, { useEffect, useState } from 'react';

interface GameImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackIcon?: string;
  fallbackLabel?: string;
}

export const GameImage: React.FC<GameImageProps> = ({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackIcon = 'castle',
  fallbackLabel,
}) => {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (failed || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-primary-fixed via-surface-container-low to-secondary-fixed text-primary p-2 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <span className="material-symbols-outlined icon-filled text-3xl text-primary-container">
          {fallbackIcon}
        </span>
        {fallbackLabel && (
          <span className="text-[10px] font-extrabold text-on-surface mt-1 line-clamp-1">
            {fallbackLabel}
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
      className={className}
      onError={() => setFailed(true)}
    />
  );
};
