import { CONFIG, IMAGES } from '../data/config';

export default function Hero() {
  const reviewCountStr = `${CONFIG.REVIEW_COUNT.toLocaleString('en-IN')}+ reviews`;

  return (
    <section id="top" className="relative overflow-hidden bg-warmwhite">
      {/* Large Food Image with Soft Pine-Green Mist Overlay (Light, not dark) */}
      <div className="absolute inset-0">
        <img
          src={IMAGES.hero.src}
          alt={IMAGES.hero.alt}
          className="w-full h-full object-cover object-center"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(108deg, rgba(251, 248, 243, 0.95) 0%, rgba(244, 237, 226, 0.88) 46%, rgba(47, 93, 80, 0.36) 100%)',
          }}
          aria-hidden="true"
        />
      </div>

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-28">
        <div className="max-w-2xl">
          {/* Heritage Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-warmwhite/95 border border-pine/20 text-pine text-xs sm:text-sm font-semibold tracking-wide shadow-sm mb-5">
            <span className="w-2 h-2 rounded-full bg-terracotta" aria-hidden="true" />
            <span>Since {CONFIG.SINCE} · Mall Road, Shimla</span>
          </div>

          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-pine leading-[1.08] tracking-tight mb-4">
            Dine. Unwind. Celebrate.
          </h1>

          <p className="text-lg sm:text-xl text-charcoal/90 font-medium mb-5 max-w-xl leading-relaxed">
            Fine dining and lounge bar on Mall Road, Shimla — serving Indian, Chinese and Continental favourites with mountain warmth.
          </p>

          {/* Rating Line */}
          <div className="inline-flex flex-wrap items-center gap-x-3 gap-y-1 text-sm sm:text-[15px] text-charcoal bg-warmwhite/90 backdrop-blur-sm px-4 py-2 rounded-2xl border border-sand mb-8 shadow-sm">
            <span className="inline-flex items-center gap-1 font-bold text-pine">
              <svg className="w-4 h-4 text-terracotta fill-current" viewBox="0 0 20 20" aria-hidden="true">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.967a1 1 0 00.95.69h4.17c.969 0 1.371 1.24.588 1.81l-3.374 2.452a1 1 0 00-.364 1.118l1.287 3.966c.3.922-.755 1.688-1.54 1.118l-3.374-2.452a1 1 0 00-1.175 0l-3.374 2.452c-.784.57-1.838-.196-1.539-1.118l1.286-3.966a1 1 0 00-.363-1.118L2.055 9.394c-.783-.57-.38-1.81.588-1.81h4.17a1 1 0 00.951-.69l1.285-3.967z" />
              </svg>
              <span>{CONFIG.RATING}</span>
            </span>
            <span className="text-charcoal/40" aria-hidden="true">·</span>
            <span>{reviewCountStr}</span>
            <span className="text-charcoal/40" aria-hidden="true">·</span>
            <span>{CONFIG.PRICE_RANGE}</span>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center gap-3">
            <a
              href="#reservations"
              className="btn-primary px-7 py-3 text-sm sm:text-base inline-flex items-center justify-center gap-2"
            >
              <span>Reserve a table</span>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </a>
            <a
              href="#menu"
              className="btn-secondary-light px-6 py-3 text-sm sm:text-base inline-flex items-center justify-center"
            >
              See the menu
            </a>
            <a
              href={CONFIG.MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary-light px-6 py-3 text-sm sm:text-base inline-flex items-center justify-center gap-1.5"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a2 2 0 01-2.828 0l-4.243-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <span>Get directions</span>
            </a>
          </div>
        </div>
      </div>

      {/* Subtle Mountain-Line SVG Divider */}
      <div className="relative w-full leading-none overflow-hidden -mb-px" aria-hidden="true">
        <svg viewBox="0 0 1440 72" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-10 sm:h-14" preserveAspectRatio="none">
          <path d="M0 52L180 28L340 44L560 14L760 40L980 18L1180 42L1340 24L1440 36V72H0V52Z" fill="#EADFCF" fillOpacity="0.55" />
          <path d="M0 60L210 38L420 54L680 26L920 50L1160 28L1440 48V72H0V60Z" fill="#FBF8F3" />
        </svg>
      </div>
    </section>
  );
}
