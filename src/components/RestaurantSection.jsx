import { IMAGES } from '../data/config';

const FEATURES = [
  {
    title: 'Split-level seating',
    desc: 'Thoughtfully arranged tiers offering both lively energy and quiet corners.',
    icon: <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h10M4 18h16" />,
  },
  {
    title: 'Warm wooden interiors',
    desc: 'Classic hill-station timber finishes that feel cozy in every season.',
    icon: <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v18m0-14l-5 5m5-5l5 5m-5 2l-4 4m4-4l4 4" />,
  },
  {
    title: 'Family-friendly',
    desc: 'Spacious tables and a multi-cuisine menu with something for every generation.',
    icon: <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />,
  },
];

export default function RestaurantSection({ onOpenLightbox }) {
  return (
    <section id="restaurant" className="py-16 sm:py-20 bg-sand-light">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 reveal">
        <div className="max-w-2xl mb-10">
          <p className="text-xs uppercase tracking-[0.2em] text-terracotta-btn font-bold mb-2">The Restaurant</p>
          <h2 className="font-serif text-3xl sm:text-4xl text-pine mb-3">
            Warm cedar tones &amp; sunlit Mall Road dining
          </h2>
          <p className="text-charcoal/80 text-base sm:text-lg">
            Settle into our inviting dining rooms designed for unhurried lunches, family dinners, and hillside celebrations.
          </p>
        </div>

        {/* 7-Image Gallery Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4" aria-label="Restaurant photo gallery">
          {IMAGES.restaurant.map((imgObj, idx) => (
            <button
              key={imgObj.src}
              type="button"
              onClick={() => onOpenLightbox(IMAGES.restaurant, idx)}
              aria-label={`View photo: ${imgObj.alt}`}
              className={`group relative overflow-hidden rounded-2xl border border-sand bg-warmwhite shadow-card text-left ${
                idx === 0 ? 'col-span-2 row-span-2 aspect-[4/3] md:aspect-auto md:h-full' : 'aspect-[4/3]'
              }`}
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

        {/* Feature Row */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4">
          {FEATURES.map((f) => (
            <div key={f.title} className="bg-warmwhite rounded-2xl p-5 border border-sand shadow-card flex items-start gap-3.5">
              <span
                className="w-10 h-10 rounded-full bg-pine-soft text-pine flex items-center justify-center flex-shrink-0"
                aria-hidden="true"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                  {f.icon}
                </svg>
              </span>
              <div>
                <h3 className="font-serif text-lg text-pine">{f.title}</h3>
                <p className="text-sm text-charcoal/75 mt-0.5">{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
