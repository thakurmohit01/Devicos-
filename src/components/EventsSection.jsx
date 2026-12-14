import { CONFIG, IMAGES } from '../data/config';

export default function EventsSection({ onSelectEvent, onOpenLightbox }) {
  return (
    <section id="events" className="py-16 sm:py-20 bg-warmwhite">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 reveal">
        <div className="max-w-2xl mb-10">
          <p className="text-xs uppercase tracking-[0.2em] text-terracotta-btn font-bold mb-2">Celebrate With Us</p>
          <h2 className="font-serif text-3xl sm:text-4xl text-pine mb-3">Private gatherings &amp; hosted events</h2>
          <p className="text-charcoal/80 text-base sm:text-lg">
            Select an occasion below to prefill an event enquiry — our team will help tailor the seating, menu, and atmosphere.
          </p>
        </div>

        {/* 6 Clickable Event Rows */}
        <div className="divide-y divide-sand border-y border-sand bg-warmwhite rounded-2xl overflow-hidden">
          {CONFIG.EVENT_TYPES.map((ev) => (
            <button
              key={ev.name}
              type="button"
              onClick={() => onSelectEvent(ev.name)}
              className="w-full text-left px-5 sm:px-6 py-5 hover:bg-sand-light/70 transition-colors flex items-center justify-between gap-4 group"
            >
              <div>
                <h3 className="font-serif text-xl sm:text-2xl text-pine group-hover:text-terracotta-btn transition-colors">
                  {ev.name}
                </h3>
                <p className="text-sm sm:text-base text-charcoal/80 mt-1">{ev.description}</p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-terracotta-btn flex-shrink-0">
                <span className="hidden sm:inline">Enquire</span>
                <svg
                  className="w-5 h-5 transition-transform group-hover:translate-x-1"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </span>
            </button>
          ))}
        </div>

        {/* Banquet Gallery */}
        <div className="mt-12">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-serif text-2xl text-pine">Banquet &amp; celebration spaces</h3>
            <span className="text-xs uppercase tracking-wider text-charcoal/60">Tap any photo to view</span>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4" aria-label="Banquet photo gallery">
            {IMAGES.banquet.map((imgObj, idx) => (
              <button
                key={imgObj.src}
                type="button"
                onClick={() => onOpenLightbox(IMAGES.banquet, idx)}
                aria-label={`View photo: ${imgObj.alt}`}
                className="group relative overflow-hidden rounded-2xl border border-sand bg-warmwhite shadow-card text-left aspect-[4/3]"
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
        </div>
      </div>
    </section>
  );
}
