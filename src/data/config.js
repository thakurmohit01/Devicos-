/* -------------------------------------------------------------------
   1. GOOGLE APPS SCRIPT WEB APP URL
   Replace with your deployed Google Apps Script Web App URL.
   While left as this placeholder, form submission runs in demo mode.
   ------------------------------------------------------------------- */
export const SCRIPT_URL = "PASTE_GOOGLE_APPS_SCRIPT_WEB_APP_URL_HERE";

/* -------------------------------------------------------------------
   2. BUSINESS CONFIGURATION
   ------------------------------------------------------------------- */
export const CONFIG = {
  NAME: "The Devicos – Restaurant & D Lounge Bar",
  SHORT_NAME: "The Devicos",
  CUISINE: "Indian, Chinese and Continental, with a full bar",
  SINCE: "1970",
  ADDRESS: "5, Mall Road, Vijaya Bank, The Mall, Shimla, Himachal Pradesh 171001",
  PHONE_DISPLAY: "+91 98162 85000",
  PHONE_TEL: "tel:+919816285000",
  WHATSAPP_NUMBER: "919816285000",
  INSTAGRAM: "https://www.instagram.com/thedevicos/",
  FACEBOOK: "https://www.facebook.com/thedevicos/",
  MENU_PDF: "https://www.devicos.com/menu-devicos.pdf",
  MAPS_URL: "https://www.google.com/maps/search/?api=1&query=The+Devicos+Mall+Road+Shimla",
  OPEN_TIME: "10:30", // confirm with owner
  LAST_SEATING: "21:30", // confirm with owner
  RATING: 4.5, // verify on Google listing
  REVIEW_COUNT: 3900, // verify on Google listing
  PRICE_RANGE: "₹200–1,200 per person",
  EVENT_TYPES: [
    {
      name: "Birthday Parties",
      description:
        "Warm group seating, customisable multi-cuisine spreads, and joyful celebrations on Mall Road.",
    },
    {
      name: "Anniversary",
      description:
        "Intimate tables, soft evening lighting, and thoughtful hospitality for milestone dates.",
    },
    {
      name: "Kitty Parties",
      description:
        "Relaxed daytime gatherings with lively conversation, starters, and comforting mains.",
    },
    {
      name: "Holiday/Themed Parties",
      description:
        "Festive hill-station get-togethers tailored for seasonal trips and family reunions.",
    },
    {
      name: "Corporate Meetings",
      description:
        "Welcoming hospitality for team lunches, client dinners, and off-site dining in central Shimla.",
    },
    {
      name: "Wine Pairing Dinners",
      description:
        "Curated multi-course evenings pairing our kitchen’s plates with selections from our full bar.",
    },
  ],
};

/* -------------------------------------------------------------------
   3. IMAGES (Unsplash placeholders — swap in client's own photos here)
   ------------------------------------------------------------------- */
export const IMAGES = {
  hero: {
    src: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=1600&q=80",
    alt: "Freshly prepared Indian fine-dining dishes served at The Devicos on Mall Road, Shimla",
  },
  story: {
    src: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1000&q=80",
    alt: "Warm sunlit dining atmosphere welcoming friends and families at The Devicos",
  },
  restaurant: [
    {
      src: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1000&q=80",
      alt: "Warm wooden dining room interiors with inviting lighting",
    },
    {
      src: "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1000&q=80",
      alt: "Split-level restaurant seating arranged for small and large tables",
    },
    {
      src: "https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=1000&q=80",
      alt: "Family-friendly table setting in the main dining hall",
    },
    {
      src: "https://images.unsplash.com/photo-1544148103-0773bf10d330?auto=format&fit=crop&w=1000&q=80",
      alt: "Freshly plated multi-cuisine dishes ready for the table",
    },
    {
      src: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1000&q=80",
      alt: "Artisan Continental plate served with seasonal garnishes",
    },
    {
      src: "https://images.unsplash.com/photo-1590846406792-0adc7f938f1d?auto=format&fit=crop&w=1000&q=80",
      alt: "Cozy wooden dining corner with hill-station warmth",
    },
    {
      src: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1000&q=80",
      alt: "Abundant spread of Indian, Chinese and Continental dishes",
    },
  ],
  lounge: [
    {
      src: "https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=900&q=80",
      alt: "Evening ambiance inside D Lounge Bar with warm glowing lights",
    },
    {
      src: "https://images.unsplash.com/photo-1470337458703-46ad1756a187?auto=format&fit=crop&w=900&q=80",
      alt: "Backlit bar shelves and glassware ready for evening service",
    },
    {
      src: "https://images.unsplash.com/photo-1572116469696-31de0f17cc34?auto=format&fit=crop&w=900&q=80",
      alt: "Relaxed lounge seating for unhurried night-time conversations",
    },
    {
      src: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=900&q=80",
      alt: "Evening drinks poured at the bar counter in a cozy setting",
    },
  ],
  banquet: [
    {
      src: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=900&q=80",
      alt: "Banquet dining setup prepared for private celebrations",
    },
    {
      src: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=900&q=80",
      alt: "Long celebration table styled for family gatherings and parties",
    },
    {
      src: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=900&q=80",
      alt: "Evening event hospitality and warm table lighting",
    },
    {
      src: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=900&q=80",
      alt: "Festive celebration ambiance for birthdays and anniversaries",
    },
  ],
};

/* -------------------------------------------------------------------
   4. SAMPLE MENU DATA
   NOTE: Replace these realistic sample items with exact dishes,
   descriptions and pricing from https://www.devicos.com/menu-devicos.pdf
   ------------------------------------------------------------------- */
export const MENU_CATEGORIES = [
  "Starters",
  "Mains",
  "Breads & Rice",
  "Chinese",
  "Continental",
  "Desserts",
];

export const MENU_ITEMS = [
  // Starters (5)
  { category: "Starters", name: "Tandoori Paneer Tikka", veg: true, desc: "Char-grilled cottage cheese marinated in hung curd, Kashmiri chilli and roasted cumin." },
  { category: "Starters", name: "Dahi Ke Kebab", veg: true, desc: "Crisp golden patties of spiced hung yoghurt, coriander and ginger served with mint chutney." },
  { category: "Starters", name: "Hara Bhara Kebab", veg: true, desc: "Pan-seared spinach, green pea and potato medallions seasoned with toasted garam masala." },
  { category: "Starters", name: "Murgh Malai Tikka", veg: false, desc: "Tender chicken morsels steeped in cream, green cardamom and white pepper, roasted in the tandoor." },
  { category: "Starters", name: "Mutton Seekh Kebab", veg: false, desc: "Hand-minced spiced lamb skewers finished over glowing charcoal with onion rings." },

  // Mains (5)
  { category: "Mains", name: "Dal Devicos Makhani", veg: true, desc: "Slow-simmered black lentils finished overnight with tomato puree, butter and cream." },
  { category: "Mains", name: "Paneer Lababdar", veg: true, desc: "Soft cottage cheese simmered in a velvety spiced tomato, cashew and fenugreek gravy." },
  { category: "Mains", name: "Kadhai Subzi", veg: true, desc: "Seasonal hill vegetables tossed with crushed coriander seeds, bell peppers and ginger juliennes." },
  { category: "Mains", name: "Classic Butter Chicken", veg: false, desc: "Tandoor-roasted chicken tikka folded into a rich, lightly smoked tomato and butter sauce." },
  { category: "Mains", name: "Rara Gosht", veg: false, desc: "North Indian slow-braised mutton cooked with spiced minced lamb and whole aromatics." },

  // Breads & Rice (5)
  { category: "Breads & Rice", name: "Garlic Butter Naan", veg: true, desc: "Clay-oven leavened flatbread brushed with roasted garlic and melted butter." },
  { category: "Breads & Rice", name: "Pudina Lachha Paratha", veg: true, desc: "Flaky, multi-layered whole wheat flatbread dusted with crushed dried mint." },
  { category: "Breads & Rice", name: "Subz Dum Biryani", veg: true, desc: "Fragrant aged basmati rice layered with spiced seasonal vegetables, saffron and mint." },
  { category: "Breads & Rice", name: "Jeera Basmati Pulao", veg: true, desc: "Fluffy long-grain basmati rice tempered with crackling cumin seeds and whole bay leaf." },
  { category: "Breads & Rice", name: "Murgh Dum Biryani", veg: false, desc: "Aromatic saffron basmati rice slow-cooked on dum with marinated chicken and caramelised onions." },

  // Chinese (5)
  { category: "Chinese", name: "Crispy Honey Chilli Potato", veg: true, desc: "Crunchy potato fingers glazed in toasted sesame, chilli garlic and wild honey." },
  { category: "Chinese", name: "Veg Hakka Noodles", veg: true, desc: "Wok-tossed noodles with julienned cabbage, carrots, spring onions and light soy." },
  { category: "Chinese", name: "Chilli Paneer Dry / Gravy", veg: true, desc: "Golden cottage cheese tossed with bell peppers, green chillies and savoury soy glaze." },
  { category: "Chinese", name: "Chicken Manchurian", veg: false, desc: "Crisp chicken dumplings simmered in an aromatic ginger, garlic and coriander soy sauce." },
  { category: "Chinese", name: "Schezwan Chicken Fried Rice", veg: false, desc: "Smoky wok-fried rice with shredded chicken, crisp vegetables and house Schezwan pepper sauce." },

  // Continental (5)
  { category: "Continental", name: "Creamy Mushroom Penne", veg: true, desc: "Al dente penne tossed in a roasted garlic, button mushroom and herb cream sauce." },
  { category: "Continental", name: "Baked Vegetable Au Gratin", veg: true, desc: "Garden vegetables folded into nutmeg béchamel and baked under a golden cheese crust." },
  { category: "Continental", name: "Classic Margherita Flatbread", veg: true, desc: "Thin-crust stone-baked flatbread topped with San Marzano style tomato sauce, mozzarella and basil." },
  { category: "Continental", name: "Herb-Grilled Chicken Sizzler", veg: false, desc: "Juicy rosemary-marinated chicken breast served sizzling with pepper jus, mash and sautéed greens." },
  { category: "Continental", name: "Classic Chicken Stroganoff", veg: false, desc: "Tender chicken strips and mushrooms in a velvety paprika-sour cream sauce with buttered herb rice." },

  // Desserts (5)
  { category: "Desserts", name: "Warm Gulab Jamun", veg: true, desc: "Melt-in-the-mouth khoya dumplings soaked in warm cardamom and rosewater syrup." },
  { category: "Desserts", name: "Sizzling Walnut Brownie", veg: true, desc: "Rich chocolate walnut brownie served on a hot skillet with vanilla bean ice cream." },
  { category: "Desserts", name: "Shahi Phirni", veg: true, desc: "Chilled saffron and pistachio ground-rice pudding set in traditional earthen bowls." },
  { category: "Desserts", name: "Shimla Apple Crumble", veg: true, desc: "Warm cinnamon-spiced Himachal apples baked under a buttery oat streusel with custard." },
  { category: "Desserts", name: "Classic Tiramisu", veg: true, desc: "Espresso-soaked sponge layered with whipped mascarpone and a dusting of dark cocoa." },
];
