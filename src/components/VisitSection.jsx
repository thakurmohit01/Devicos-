import { CONFIG } from '../data/config';
import { formatTime12h } from '../utils/helpers';

export default function VisitSection() {
  const hoursText = `Daily · ${formatTime12h(CONFIG.OPEN_TIME)} – ${formatTime12h(CONFIG.LAST_SEATING)} (Last seating)`;

  return (
    <section id="visit" className="py-16 sm:py-20 bg-sand-light">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 reveal">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-5 bg-warmwhite rounded-3xl p-6 sm:p-8 border border-sand shadow-card flex flex-col justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-terracotta-btn font-bold mb-2">Visit Us</p>
              <h2 className="font-serif text-3xl sm:text-4xl text-pine mb-6">Find us on Mall Road</h2>

              <div className="space-y-5 text-sm sm:text-base">
                <div>
                  <h3 className="font-sans text-xs uppercase tracking-wider font-bold text-pine mb-1">Address</h3>
                  <p className="text-charcoal/85 leading-relaxed">{CONFIG.ADDRESS}</p>
                </div>

                <div>
                  <h3 className="font-sans text-xs uppercase tracking-wider font-bold text-pine mb-1">Phone &amp; WhatsApp</h3>
                  <a
                    href={CONFIG.PHONE_TEL}
                    className="text-pine font-semibold hover:text-terracotta-btn underline underline-offset-4"
                  >
                    {CONFIG.PHONE_DISPLAY}
                  </a>
                </div>

                <div>
                  <h3 className="font-sans text-xs uppercase tracking-wider font-bold text-pine mb-1">Opening Hours</h3>
                  <p className="text-charcoal/85">{hoursText}</p>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={CONFIG.MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary px-6 py-3 text-sm sm:text-base inline-flex items-center justify-center gap-2"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a2 2 0 01-2.828 0l-4.243-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span>Get directions</span>
              </a>
              <a
                href={CONFIG.PHONE_TEL}
                className="btn-secondary px-6 py-3 text-sm sm:text-base inline-flex items-center justify-center"
              >
                Call now
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 rounded-3xl overflow-hidden border border-sand shadow-card min-h-[340px] bg-warmwhite">
            <iframe
              title="Map showing The Devicos on Mall Road, Shimla"
              src="https://maps.google.com/maps?q=The+Devicos+Mall+Road+Shimla&t=&z=16&ie=UTF8&iwloc=&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: '360px' }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </section>
  );
}
