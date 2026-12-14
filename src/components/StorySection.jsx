import { CONFIG, IMAGES } from '../data/config';

export default function StorySection() {
  return (
    <section id="story" className="py-16 sm:py-20 bg-warmwhite">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center reveal">
          <div className="lg:col-span-6">
            <p className="text-xs uppercase tracking-[0.2em] text-terracotta-btn font-bold mb-2">Our Story</p>
            <h2 className="font-serif text-3xl sm:text-4xl text-pine mb-5 leading-tight">
              A Mall Road tradition where every meal feels like a gathering
            </h2>
            <div className="space-y-4 text-charcoal/85 text-base leading-relaxed">
              <p>
                Since {CONFIG.SINCE}, {CONFIG.SHORT_NAME} has been more than a stop along Shimla’s iconic Mall Road. We believe food is an experience — one shaped by crisp mountain air, unhurried conversation, and the comfort of a table shared with friends and family.
              </p>
              <p>
                In our kitchen, fresh ingredients meet time-honoured culinary techniques and thoughtful, innovative twists. Whether you are stepping in from a brisk walk on The Ridge for a hearty Indian feast, comforting Chinese favourites, or classic Continental plates, every dish is crafted to make you feel right at home.
              </p>
            </div>

            {/* 3 Stat Chips */}
            <div className="mt-8 flex flex-wrap gap-3">
              <div className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-sand-light border border-sand text-sm font-semibold text-pine">
                <span className="text-terracotta-btn" aria-hidden="true">✦</span>
                <span>Since {CONFIG.SINCE}</span>
              </div>
              <div className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-sand-light border border-sand text-sm font-semibold text-pine">
                <span className="text-terracotta-btn" aria-hidden="true">★</span>
                <span>{CONFIG.RATING} Rated · {CONFIG.REVIEW_COUNT.toLocaleString('en-IN')}+ Reviews</span>
              </div>
              <div className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-sand-light border border-sand text-sm font-semibold text-pine">
                <span className="text-terracotta-btn" aria-hidden="true">🍽</span>
                <span>Indian, Chinese &amp; Continental</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative rounded-3xl overflow-hidden shadow-soft border border-sand bg-sand-light aspect-[4/3]">
              <img
                src={IMAGES.story.src}
                alt={IMAGES.story.alt}
                loading="lazy"
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-4 left-4 bg-warmwhite/95 backdrop-blur-sm px-4 py-2.5 rounded-2xl shadow-card border border-sand">
                <p className="font-serif text-pine text-base leading-tight">5, Mall Road, Shimla</p>
                <p className="text-xs text-charcoal/75">Welcoming guests for over five decades</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
