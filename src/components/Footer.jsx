import { CONFIG } from '../data/config';
import { buildWhatsAppUrl } from '../utils/helpers';

export default function Footer() {
  const defaultWaUrl = buildWhatsAppUrl(
    `Hello ${CONFIG.SHORT_NAME}, I would like to enquire about dining / reservations on Mall Road, Shimla.`
  );

  return (
    <>
      <footer className="bg-pine-deep text-warmwhite pt-14 pb-28 md:pb-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-warmwhite/15">
            <div className="md:col-span-5">
              <div className="flex items-center gap-2.5 mb-3">
                <span
                  className="w-9 h-9 rounded-full bg-warmwhite text-pine flex items-center justify-center font-serif text-lg"
                  aria-hidden="true"
                >
                  D
                </span>
                <span className="font-serif text-2xl text-warmwhite">{CONFIG.SHORT_NAME}</span>
              </div>
              <p className="text-warmwhite/80 text-sm leading-relaxed max-w-sm">
                Restaurant &amp; D Lounge Bar · Serving Indian, Chinese and Continental cuisine on Mall Road, Shimla since {CONFIG.SINCE}.
              </p>
            </div>

            <div className="md:col-span-4">
              <h3 className="font-sans text-xs uppercase tracking-[0.18em] text-terracotta-light font-bold mb-3">
                Quick Links
              </h3>
              <ul className="grid grid-cols-2 gap-y-2 text-sm text-warmwhite/85">
                <li><a href="#story" className="hover:text-warmwhite underline-offset-4 hover:underline">Our Story</a></li>
                <li><a href="#restaurant" className="hover:text-warmwhite underline-offset-4 hover:underline">Restaurant</a></li>
                <li><a href="#menu" className="hover:text-warmwhite underline-offset-4 hover:underline">Menu</a></li>
                <li><a href="#bar" className="hover:text-warmwhite underline-offset-4 hover:underline">D Lounge Bar</a></li>
                <li><a href="#events" className="hover:text-warmwhite underline-offset-4 hover:underline">Events</a></li>
                <li><a href="#reservations" className="hover:text-warmwhite underline-offset-4 hover:underline">Reservations</a></li>
              </ul>
            </div>

            <div className="md:col-span-3">
              <h3 className="font-sans text-xs uppercase tracking-[0.18em] text-terracotta-light font-bold mb-3">
                Follow Us
              </h3>
              <div className="flex items-center gap-3">
                <a
                  href={CONFIG.INSTAGRAM}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="The Devicos on Instagram"
                  className="w-11 h-11 rounded-full bg-warmwhite/10 hover:bg-terracotta-btn text-warmwhite flex items-center justify-center transition-colors"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                  </svg>
                </a>
                <a
                  href={CONFIG.FACEBOOK}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="The Devicos on Facebook"
                  className="w-11 h-11 rounded-full bg-warmwhite/10 hover:bg-terracotta-btn text-warmwhite flex items-center justify-center transition-colors"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M22.675 0h-21.35c-.732 0-1.325.593-1.325 1.325v21.351c0 .731.593 1.324 1.325 1.324h11.495v-9.294h-3.128v-3.622h3.128v-2.671c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12v9.293h6.116c.73 0 1.323-.593 1.323-1.325v-21.35c0-.732-.593-1.325-1.325-1.325z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-warmwhite/70">
            <p>&copy; {new Date().getFullYear()} {CONFIG.NAME}. All rights reserved.</p>
            <p>Website demo by [Your Name]</p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <a
        href={defaultWaUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with The Devicos on WhatsApp"
        className="fixed right-4 bottom-20 md:bottom-6 z-40 w-14 h-14 rounded-full bg-[#1E7E46] hover:bg-[#176437] text-white shadow-lg flex items-center justify-center transition-transform hover:scale-105"
      >
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M20.52 3.48A11.86 11.86 0 0012.06 0C5.49 0 .14 5.35.14 11.92c0 2.1.55 4.15 1.6 5.96L0 24l6.28-1.65a11.88 11.88 0 005.78 1.47h.01c6.57 0 11.92-5.35 11.92-11.92 0-3.18-1.24-6.18-3.47-8.42zm-8.46 18.33h-.01a9.89 9.89 0 01-5.04-1.38l-.36-.21-3.73.98.99-3.63-.24-.37a9.87 9.87 0 01-1.52-5.28c0-5.46 4.44-9.9 9.91-9.9 2.65 0 5.14 1.03 7.01 2.9a9.84 9.84 0 012.9 7.01c0 5.46-4.44 9.89-9.91 9.89zm5.43-7.42c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.22 3.08.15.2 2.1 3.21 5.09 4.5.71.31 1.27.49 1.7.63.71.23 1.36.2 1.88.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35z" />
        </svg>
      </a>

      {/* Mobile Sticky Bottom Bar (Call, Reserve, WhatsApp) */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-warmwhite/95 backdrop-blur-md border-t border-sand px-3 py-2 shadow-[0_-4px_16px_rgba(0,0,0,0.06)]">
        <div className="grid grid-cols-3 gap-2">
          <a
            href={CONFIG.PHONE_TEL}
            className="min-h-[44px] rounded-full border border-pine text-pine font-semibold text-xs flex items-center justify-center gap-1.5 bg-warmwhite"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
            <span>Call</span>
          </a>
          <a href="#reservations" className="btn-primary min-h-[44px] text-xs flex items-center justify-center">
            Reserve
          </a>
          <a
            href={defaultWaUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[44px] rounded-full bg-pine text-warmwhite font-semibold text-xs flex items-center justify-center gap-1.5"
          >
            <span>WhatsApp</span>
          </a>
        </div>
      </div>
    </>
  );
}
