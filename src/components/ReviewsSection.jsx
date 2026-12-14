import { CONFIG } from '../data/config';

/*
  PLACEHOLDER REVIEW CARDS
  Replace the 3 items below with verified, real guest reviews copied from
  The Devicos Google Business Profile before publishing live.
  No real names or fabricated attributions are used here.
*/
const PLACEHOLDER_REVIEWS = [
  {
    slot: 'Sample Review Slot 1',
    tag: 'Verified Google Review · Dining',
    text: '[Replace with a verified Google review highlighting the Indian & multi-cuisine dining experience and warm hospitality on Mall Road.]',
  },
  {
    slot: 'Sample Review Slot 2',
    tag: 'Verified Google Review · Family Visit',
    text: '[Replace with a verified Google review from a family or group visit noting the wooden interiors, split-level seating, and attentive service.]',
  },
  {
    slot: 'Sample Review Slot 3',
    tag: 'Verified Google Review · D Lounge',
    text: '[Replace with a verified Google review about unwinding at D Lounge Bar in the evening after walking along The Mall.]',
  },
];

export default function ReviewsSection() {
  return (
    <section id="reviews" className="py-16 sm:py-20 bg-warmwhite">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 reveal">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-terracotta-btn font-bold mb-2">Guest Voices</p>
            <h2 className="font-serif text-3xl sm:text-4xl text-pine">Loved by travellers &amp; Shimla locals</h2>
          </div>

          <div className="inline-flex items-center gap-4 bg-sand-light border border-sand rounded-2xl px-5 py-3.5 self-start md:self-auto">
            <div className="font-serif text-4xl text-pine leading-none">{CONFIG.RATING}</div>
            <div>
              <div className="flex items-center gap-0.5 text-terracotta" aria-label={`${CONFIG.RATING} out of 5 stars`}>
                <span>★</span>
                <span>★</span>
                <span>★</span>
                <span>★</span>
                <span className="opacity-60">★</span>
              </div>
              <p className="text-xs sm:text-sm text-charcoal/80 font-medium">
                Based on {CONFIG.REVIEW_COUNT.toLocaleString('en-IN')}+ reviews on Google
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {PLACEHOLDER_REVIEWS.map((review) => (
            <article
              key={review.slot}
              className="bg-sand-light/60 rounded-2xl p-6 border border-sand flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-bold uppercase tracking-wider text-pine bg-warmwhite px-3 py-1 rounded-full border border-sand">
                    {review.slot}
                  </span>
                  <span className="text-terracotta text-sm" aria-hidden="true">★★★★★</span>
                </div>
                <p className="text-charcoal/85 text-sm sm:text-base leading-relaxed">{review.text}</p>
              </div>
              <p className="mt-5 pt-4 border-t border-sand text-xs font-semibold text-charcoal/65">{review.tag}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
