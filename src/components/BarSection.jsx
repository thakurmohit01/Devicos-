import { IMAGES } from '../data/config';

export default function BarSection({ onOpenLightbox, onReserveLounge }) {
  return (
    <section id="bar" className="py-16 sm:py-20 bg-pine text-warmwhite relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 reveal">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-end mb-10">
          <div className="lg:col-span-7">
            <p className="text-xs uppercase tracking-[0.22em] text-terracotta-light font-bold mb-2">D Lounge Bar</p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] text-warmwhite leading-tight mb-4">
              As dusk settles over Shimla, unwind at D Lounge
            </h2>
            <p className="text-warmwhite/85 text-base sm:text-lg leading-relaxed max-w-2xl">
              Step out of the crisp evening breeze on Mall Road and into a relaxed night-time vibe. With a full bar, warm ambient lighting, and comfortable lounge seating, D Lounge is made for slow conversations, evening drinks, and unhurried nights with good company.
            </p>
          </div>
          <div className="lg:col-span-5 lg:text-right">
            <a
              href="#reservations"
              onClick={onReserveLounge}
              className="btn-primary px-7 py-3 text-sm sm:text-base inline-flex items-center justify-center gap-2"
            >
              <span>Reserve a lounge table</span>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </a>
          </div>
        </div>

        {/* Lounge Gallery */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4" aria-label="D Lounge Bar photo gallery">
          {IMAGES.lounge.map((imgObj, idx) => (
            <button
              key={imgObj.src}
              type="button"
              onClick={() => onOpenLightbox(IMAGES.lounge, idx)}
              aria-label={`View photo: ${imgObj.alt}`}
              className="group relative overflow-hidden rounded-2xl border border-warmwhite/15 bg-pine-deep shadow-card text-left aspect-[4/3]"
            >
              <img
                src={imgObj.src}
                alt={imgObj.alt}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <span
                className="absolute inset-0 bg-charcoal/0 group-hover:bg-charcoal/15 transition-colors"
                aria-hidden="true"
              />
            </button>
          ))}
        </div>

        {/* Responsible Drinking Note */}
        <div className="mt-8 pt-6 border-t border-warmwhite/15 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-sm text-warmwhite/80">
          <p className="inline-flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-terracotta" aria-hidden="true" />
            <span>Full bar service available in D Lounge and dining areas.</span>
          </p>
          <p className="font-medium text-terracotta-light">
            Please drink responsibly. Must be of legal drinking age.
          </p>
        </div>
      </div>
    </section>
  );
}
