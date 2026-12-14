import { useState } from 'react';
import { CONFIG, MENU_CATEGORIES, MENU_ITEMS } from '../data/config';

export default function MenuSection() {
  const [activeCategory, setActiveCategory] = useState(MENU_CATEGORIES[0]);
  const [dietFilter, setDietFilter] = useState('all'); // 'all' | 'veg' | 'non-veg'

  const filteredItems = MENU_ITEMS.filter((item) => {
    if (item.category !== activeCategory) return false;
    if (dietFilter === 'veg') return item.veg;
    if (dietFilter === 'non-veg') return !item.veg;
    return true;
  });

  return (
    <section id="menu" className="py-16 sm:py-20 bg-warmwhite">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 reveal">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div className="max-w-xl">
            <p className="text-xs uppercase tracking-[0.2em] text-terracotta-btn font-bold mb-2">From Our Kitchen</p>
            <h2 className="font-serif text-3xl sm:text-4xl text-pine mb-2">A taste of the menu</h2>
            <p className="text-charcoal/80 text-base">
              Explore highlights across Indian, Chinese and Continental favourites. Prices range around {CONFIG.PRICE_RANGE}.
            </p>
          </div>

          <a
            href={CONFIG.MENU_PDF}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary px-6 py-3 text-sm sm:text-base inline-flex items-center justify-center gap-2 self-start md:self-auto"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            <span>Download the full menu (PDF)</span>
          </a>
        </div>

        {/* Category Tabs + Dietary Filter */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-sand">
          <div role="tablist" aria-label="Menu categories" className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
            {MENU_CATEGORIES.map((cat) => {
              const isActive = cat === activeCategory;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap min-h-[44px] transition-colors border ${
                    isActive
                      ? 'bg-pine text-warmwhite border-pine'
                      : 'bg-warmwhite text-charcoal border-sand hover:border-pine/50 hover:text-pine'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <div
            className="inline-flex items-center gap-1.5 bg-sand-light p-1 rounded-full border border-sand self-start"
            role="group"
            aria-label="Filter by dietary preference"
          >
            {[
              { id: 'all', label: 'All' },
              { id: 'veg', label: 'Veg', mark: 'diet-mark--veg' },
              { id: 'non-veg', label: 'Non-Veg', mark: 'diet-mark--nonveg' },
            ].map((opt) => {
              const active = dietFilter === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setDietFilter(opt.id)}
                  className={`px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-semibold min-h-[38px] inline-flex items-center gap-1.5 transition-colors ${
                    active ? 'bg-pine text-warmwhite' : 'text-charcoal hover:text-pine'
                  }`}
                >
                  {opt.mark && <span className={`diet-mark ${opt.mark}`} aria-hidden="true" />}
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Menu Items Grid */}
        <div className="mt-7 grid grid-cols-1 md:grid-cols-2 gap-4" role="tabpanel" aria-live="polite">
          {filteredItems.length === 0 ? (
            <div className="col-span-full bg-sand-light/60 border border-sand rounded-2xl p-8 text-center text-charcoal/75">
              No {dietFilter === 'non-veg' ? 'non-vegetarian' : 'vegetarian'} sample items in {activeCategory}. Check the full PDF menu for all options.
            </div>
          ) : (
            filteredItems.map((item) => (
              <div
                key={`${item.category}-${item.name}`}
                className="bg-sand-light/45 hover:bg-sand-light/85 transition-colors rounded-2xl p-5 border border-sand flex items-start gap-3.5"
              >
                <span
                  className={`diet-mark mt-1 ${item.veg ? 'diet-mark--veg' : 'diet-mark--nonveg'}`}
                  title={item.veg ? 'Vegetarian' : 'Non-Vegetarian'}
                  aria-label={item.veg ? 'Vegetarian' : 'Non-Vegetarian'}
                />
                <div>
                  <h3 className="font-serif text-lg sm:text-xl text-pine leading-snug">{item.name}</h3>
                  <p className="text-sm text-charcoal/80 mt-1 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))
          )}
        </div>

        <p className="mt-6 text-xs text-charcoal/65 text-center sm:text-left">
          Sample highlights shown above. Please download the full PDF menu or ask your server for seasonal specials and allergen information.
        </p>
      </div>
    </section>
  );
}
