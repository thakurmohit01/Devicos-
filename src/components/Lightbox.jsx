import { useEffect, useRef } from 'react';

export default function Lightbox({ images, index, onClose, onStep }) {
  const closeBtnRef = useRef(null);

  useEffect(() => {
    if (!images) return undefined;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onStep(-1);
      if (e.key === 'ArrowRight') onStep(1);
    };
    document.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', handleKey);
    };
  }, [images, onClose, onStep]);

  if (!images || !images[index]) return null;
  const current = images[index];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Image viewer"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 bg-charcoal/90 backdrop-blur-sm flex items-center justify-center p-4"
    >
      <button
        ref={closeBtnRef}
        type="button"
        onClick={onClose}
        aria-label="Close image viewer"
        className="absolute top-4 right-4 w-11 h-11 rounded-full bg-warmwhite/15 hover:bg-warmwhite/25 text-warmwhite flex items-center justify-center"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>

      <button
        type="button"
        onClick={() => onStep(-1)}
        aria-label="Previous image"
        className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-warmwhite/15 hover:bg-warmwhite/25 text-warmwhite flex items-center justify-center"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
        </svg>
      </button>

      <figure className="max-w-4xl w-full flex flex-col items-center">
        <img
          src={current.src}
          alt={current.alt}
          className="max-h-[78vh] w-auto max-w-full rounded-2xl shadow-2xl object-contain"
        />
        <figcaption className="mt-3 text-center text-warmwhite/90 text-sm">
          <span>{current.alt}</span>
          <span className="ml-2 text-warmwhite/60 text-xs">
            ({index + 1} / {images.length})
          </span>
        </figcaption>
      </figure>

      <button
        type="button"
        onClick={() => onStep(1)}
        aria-label="Next image"
        className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-warmwhite/15 hover:bg-warmwhite/25 text-warmwhite flex items-center justify-center"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
        </svg>
      </button>
    </div>
  );
}
