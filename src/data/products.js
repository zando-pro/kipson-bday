// ─────────────────────────────────────────────────────────────
//  JEN CRAFTZ: PRODUCT CATALOGUE
//  This is the only file you need to edit to add, change or
//  remove products. See README.md → "Adding & editing products".
// ─────────────────────────────────────────────────────────────
//
//  Product fields
//  ──────────────
//  id            unique text, lowercase-with-dashes (never reuse an old id)
//  name          { en: 'English name', ta: 'தமிழ் பெயர்' }
//  description   { en: '...', ta: '...' }
//  price         number in rupees, no ₹ sign or commas (e.g. 1499)
//  category      one of: resin, crochet, hampers, frames, jewellery, candles
//  images        list of image links; the first one is the cover photo.
//                Use any https:// link, or put a photo in /public/images
//                and write '/images/your-photo.jpg'
//  colors        list of { en, ta, hex } options; use [] for no colour choice
//  customisable  true shows the "Personalise it" box, false hides it
//  badge         'bestseller', 'new' or null
//  inStock       false shows "Out of Stock" and disables ordering
//  addedOn       'YYYY-MM-DD', used for "Newest" sorting
// ─────────────────────────────────────────────────────────────

export const categories = [
  {
    id: 'resin',
    image:
      'https://images.unsplash.com/photo-1544967082-d9d25d867d66?auto=format&fit=crop&w=600&q=75',
  },
  {
    id: 'crochet',
    image:
      'https://images.unsplash.com/photo-1584992236310-6edddc08acff?auto=format&fit=crop&w=600&q=75',
  },
  {
    id: 'hampers',
    image:
      'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=600&q=75',
  },
  {
    id: 'frames',
    image:
      'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=600&q=75',
  },
  {
    id: 'jewellery',
    image:
      'https://images.unsplash.com/photo-1611085583191-a3b181a88401?auto=format&fit=crop&w=600&q=75',
  },
  {
    id: 'candles',
    image:
      'https://images.unsplash.com/photo-1602874801007-bd458bb1b8b6?auto=format&fit=crop&w=600&q=75',
  },
];

// Reusable colour options
const C = {
  purple: { en: 'Purple', ta: 'ஊதா', hex: '#8E44AD' },
  pink: { en: 'Pink', ta: 'இளஞ்சிவப்பு', hex: '#FF6FB5' },
  lavender: { en: 'Lavender', ta: 'லாவெண்டர்', hex: '#C39BD3' },
  white: { en: 'White', ta: 'வெள்ளை', hex: '#FFFFFF' },
  gold: { en: 'Gold', ta: 'தங்கம்', hex: '#D4AF37' },
};

export const products = [
  // ── Resin Art ──────────────────────────────────────────────
  {
    id: 'resin-ocean-coasters',
    name: {
      en: 'Ocean Wave Resin Coasters (Set of 4)',
      ta: 'கடல் அலை ரெசின் கோஸ்டர்கள் (4 செட்)',
    },
    description: {
      en: 'Glossy resin coasters poured by hand with swirling colours, white foam waves and a touch of gold leaf. Heat-resistant and perfect for your coffee table. Add initials to make them yours.',
      ta: 'கையால் ஊற்றப்பட்ட பளபளப்பான ரெசின் கோஸ்டர்கள்: சுழலும் வண்ணங்கள், வெள்ளை நுரை அலைகள், தங்க இலை அலங்காரத்துடன். வெப்பத்தைத் தாங்கும், உங்கள் காபி மேசைக்கு ஏற்றது. உங்கள் முதலெழுத்துகளையும் சேர்க்கலாம்.',
    },
    price: 899,
    category: 'resin',
    images: [
      'https://images.unsplash.com/photo-1544967082-d9d25d867d66?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1452860606245-08befc0ff44b?auto=format&fit=crop&w=900&q=80',
    ],
    colors: [
      { en: 'Ocean Blue', ta: 'கடல் நீலம்', hex: '#3BA3C7' },
      { en: 'Purple Galaxy', ta: 'ஊதா கேலக்ஸி', hex: '#8E44AD' },
      { en: 'Rose Pink', ta: 'ரோஜா இளஞ்சிவப்பு', hex: '#FF6FB5' },
    ],
    customisable: true,
    badge: 'bestseller',
    inStock: true,
    addedOn: '2026-08-10',
  },
  {
    id: 'resin-name-keychain',
    name: { en: 'Resin Name Keychain', ta: 'பெயர் ரெசின் கீசெயின்' },
    description: {
      en: 'A cute keychain with your name or initials set in crystal-clear resin with dried flowers and shimmer. A sweet return gift or a little treat for yourself.',
      ta: 'உங்கள் பெயர் அல்லது முதலெழுத்துகளுடன், உலர்ந்த பூக்களும் மினுமினுப்பும் கொண்ட தெளிவான ரெசின் கீசெயின். ரிட்டர்ன் கிஃப்ட்டாகவோ உங்களுக்கே ஒரு சிறு பரிசாகவோ சிறந்தது.',
    },
    price: 199,
    category: 'resin',
    images: [
      'https://images.unsplash.com/photo-1597484661643-2f5fef640dd1?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1544967082-d9d25d867d66?auto=format&fit=crop&w=900&q=80',
    ],
    colors: [
      C.purple,
      C.pink,
      { en: 'Gold Flakes', ta: 'தங்கத் துகள்கள்', hex: '#D4AF37' },
      { en: 'Clear', ta: 'தெளிவு', hex: '#E8F4F8' },
    ],
    customisable: true,
    badge: 'new',
    inStock: true,
    addedOn: '2026-11-28',
  },

  // ── Crochet ────────────────────────────────────────────────
  {
    id: 'crochet-flower-bouquet',
    name: { en: 'Crochet Flower Bouquet', ta: 'குரோஷே பூங்கொத்து' },
    description: {
      en: 'A forever bouquet of hand-crocheted roses, tulips and daisies wrapped in kraft paper. These flowers never wilt, so your love lasts forever.',
      ta: 'கையால் பின்னப்பட்ட ரோஜா, டூலிப், டெய்சி பூக்களின் நிரந்தரப் பூங்கொத்து. இந்தப் பூக்கள் வாடாது, உங்கள் அன்பும் அப்படியே என்றும் நிலைக்கும்.',
    },
    price: 650,
    category: 'crochet',
    images: [
      'https://images.unsplash.com/photo-1526047932273-341f2a7631f9?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1584992236310-6edddc08acff?auto=format&fit=crop&w=900&q=80',
    ],
    colors: [C.pink, C.lavender, { en: 'Mixed Pastel', ta: 'கலவை வண்ணம்', hex: '#F7C6D9' }],
    customisable: true,
    badge: 'bestseller',
    inStock: true,
    addedOn: '2026-07-02',
  },
  {
    id: 'crochet-cosy-scarf',
    name: { en: 'Handmade Crochet Scarf', ta: 'கைவினை குரோஷே ஸ்கார்ஃப்' },
    description: {
      en: 'Soft, chunky and warm. This scarf is crocheted stitch by stitch in premium cotton-blend yarn. Lovely for chilly evenings and hill-station trips.',
      ta: 'மென்மையான, தடிமனான, கதகதப்பான ஸ்கார்ஃப். உயர்தர காட்டன் கலவை நூலில் ஒவ்வொரு தையலாகப் பின்னப்பட்டது. குளிர் மாலைகளுக்கும் மலைப் பயணங்களுக்கும் ஏற்றது.',
    },
    price: 1199,
    category: 'crochet',
    images: [
      'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1584992236310-6edddc08acff?auto=format&fit=crop&w=900&q=80',
    ],
    colors: [
      { en: 'Beige', ta: 'பழுப்பு', hex: '#D8C3A5' },
      C.lavender,
      { en: 'Blush Pink', ta: 'மென் இளஞ்சிவப்பு', hex: '#F8BBD0' },
    ],
    customisable: false,
    badge: null,
    inStock: true,
    addedOn: '2026-09-15',
  },

  // ── Gift Hampers ───────────────────────────────────────────
  {
    id: 'hamper-pink-surprise',
    name: { en: 'Pink Surprise Gift Hamper', ta: 'பிங்க் சர்ப்ரைஸ் பரிசுக் கூடை' },
    description: {
      en: 'A dreamy pink hamper with a resin keychain, a mini candle, chocolates, a crochet flower and a handwritten note. Wrapped beautifully and ready to gift.',
      ta: 'ரெசின் கீசெயின், சிறிய மெழுகுவர்த்தி, சாக்லேட்டுகள், குரோஷே பூ, கையால் எழுதிய வாழ்த்துக் குறிப்பு கொண்ட அழகான பிங்க் பரிசுக் கூடை. அழகாகப் பேக் செய்யப்பட்டு, பரிசளிக்கத் தயார்.',
    },
    price: 1499,
    category: 'hampers',
    images: [
      'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1607344645866-009c320b63e0?auto=format&fit=crop&w=900&q=80',
    ],
    colors: [],
    customisable: true,
    badge: 'bestseller',
    inStock: true,
    addedOn: '2026-10-05',
  },
  {
    id: 'hamper-birthday-love',
    name: { en: 'Birthday Love Hamper', ta: 'பிறந்தநாள் அன்புப் பரிசுக் கூடை' },
    description: {
      en: 'Everything for a birthday smile: a personalised name frame, a scented candle, a crochet keychain, chocolates and confetti, packed in a keepsake box.',
      ta: 'பிறந்தநாள் புன்னகைக்குத் தேவையான அனைத்தும்: பெயர் ஃபிரேம், வாசனை மெழுகுவர்த்தி, குரோஷே கீசெயின், சாக்லேட்டுகள், வண்ணக் காகிதத் துகள்கள், ஒரு நினைவுப் பெட்டியில்.',
    },
    price: 1999,
    category: 'hampers',
    images: [
      'https://images.unsplash.com/photo-1513201099705-a9746e1e201f?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1512909006721-3d6018887383?auto=format&fit=crop&w=900&q=80',
    ],
    colors: [
      { en: 'Pink Box', ta: 'பிங்க் பெட்டி', hex: '#FF6FB5' },
      { en: 'Purple Box', ta: 'ஊதா பெட்டி', hex: '#8E44AD' },
    ],
    customisable: true,
    badge: 'new',
    inStock: true,
    addedOn: '2026-12-01',
  },

  // ── Customised Frames ──────────────────────────────────────
  {
    id: 'frame-photo-collage',
    name: {
      en: 'Personalised Photo Collage Frame',
      ta: 'தனிப்பயன் புகைப்படக் கொலாஜ் ஃபிரேம்',
    },
    description: {
      en: 'Turn your favourite memories into a wall-worthy collage. Send us up to 9 photos on WhatsApp and we will design, print and frame it by hand.',
      ta: 'உங்களுக்குப் பிடித்த நினைவுகளை அழகான சுவர் கொலாஜாக மாற்றுங்கள். 9 புகைப்படங்கள் வரை வாட்ஸ்அப்பில் அனுப்புங்கள். நாங்கள் வடிவமைத்து, அச்சிட்டு, கையால் ஃபிரேம் செய்கிறோம்.',
    },
    price: 999,
    category: 'frames',
    images: [
      'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1513161455079-7dc1de15ef3e?auto=format&fit=crop&w=900&q=80',
    ],
    colors: [
      C.white,
      { en: 'Black', ta: 'கருப்பு', hex: '#222222' },
      { en: 'Natural Wood', ta: 'இயற்கை மரம்', hex: '#B08850' },
    ],
    customisable: true,
    badge: null,
    inStock: true,
    addedOn: '2026-06-20',
  },
  {
    id: 'frame-name-date',
    name: { en: 'Name & Date Memory Frame', ta: 'பெயர் & தேதி நினைவு ஃபிரேம்' },
    description: {
      en: 'A minimal frame with your names, a special date and a little line that means the world to you. Lovely for anniversaries, weddings and new arrivals.',
      ta: 'உங்கள் பெயர்கள், சிறப்பு தேதி, மனதுக்கு நெருக்கமான ஒரு வரி கொண்ட எளிய, அழகான ஃபிரேம். திருமண நாள், திருமணம், குழந்தை பிறப்புக்கு ஏற்றது.',
    },
    price: 549,
    category: 'frames',
    images: [
      'https://images.unsplash.com/photo-1513161455079-7dc1de15ef3e?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=900&q=80',
    ],
    colors: [C.white, C.gold],
    customisable: true,
    badge: 'new',
    inStock: true,
    addedOn: '2026-11-15',
  },

  // ── Handmade Jewellery ─────────────────────────────────────
  {
    id: 'jewellery-pressed-flower',
    name: { en: 'Pressed Flower Pendant Necklace', ta: 'உலர்ந்த பூ பதக்க நெக்லஸ்' },
    description: {
      en: 'Real pressed flowers sealed in resin and set in a dainty pendant. Each one is unique, just like the person who wears it.',
      ta: 'உண்மையான உலர்ந்த பூக்கள் ரெசினில் பதிக்கப்பட்ட நுட்பமான பதக்கம். ஒவ்வொன்றும் தனித்துவமானது, அணிபவரைப் போலவே.',
    },
    price: 449,
    category: 'jewellery',
    images: [
      'https://images.unsplash.com/photo-1611085583191-a3b181a88401?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=900&q=80',
    ],
    colors: [C.gold, { en: 'Silver', ta: 'வெள்ளி', hex: '#C0C0C0' }],
    customisable: false,
    badge: 'bestseller',
    inStock: true,
    addedOn: '2026-08-25',
  },
  {
    id: 'jewellery-kundan-set',
    name: { en: 'Handmade Kundan Necklace Set', ta: 'கைவினை குந்தன் நெக்லஸ் செட்' },
    description: {
      en: 'A festive necklace and earring set with kundan stones and pearl drops, strung by hand. Made for weddings, poojas and every celebration in between.',
      ta: 'குந்தன் கற்கள், முத்துத் தொங்கல்களுடன் கையால் கோர்க்கப்பட்ட பண்டிகை நெக்லஸ் & காதணி செட். திருமணம், பூஜை, எல்லாக் கொண்டாட்டங்களுக்கும் ஏற்றது.',
    },
    price: 1299,
    category: 'jewellery',
    images: [
      'https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=900&q=80',
    ],
    colors: [
      { en: 'Ruby Red', ta: 'மாணிக்கச் சிவப்பு', hex: '#B0174A' },
      { en: 'Emerald Green', ta: 'மரகதப் பச்சை', hex: '#1E7B55' },
    ],
    customisable: false,
    badge: null,
    inStock: true,
    addedOn: '2026-10-20',
  },

  // ── Candles & Decor ────────────────────────────────────────
  {
    id: 'candle-soy-jar',
    name: { en: 'Scented Soy Jar Candle', ta: 'வாசனை சோயா ஜார் மெழுகுவர்த்தி' },
    description: {
      en: 'Hand-poured soy wax candle in a reusable glass jar with a cotton wick. Burns clean for up to 30 hours and fills your room with a calm, cosy scent. Add a name to the label.',
      ta: 'மறுபயன்பாட்டுக் கண்ணாடி ஜாரில் கையால் ஊற்றப்பட்ட சோயா மெழுகுவர்த்தி. 30 மணி நேரம் வரை சுத்தமாக எரிந்து, உங்கள் அறையை அமைதியான நறுமணத்தால் நிரப்பும். லேபிளில் பெயரையும் சேர்க்கலாம்.',
    },
    price: 399,
    category: 'candles',
    images: [
      'https://images.unsplash.com/photo-1602874801007-bd458bb1b8b6?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1572726729207-a78d6feb18d7?auto=format&fit=crop&w=900&q=80',
    ],
    colors: [
      C.lavender,
      { en: 'Rose', ta: 'ரோஜா', hex: '#FF6FB5' },
      { en: 'Vanilla', ta: 'வெனிலா', hex: '#F3E5AB' },
    ],
    customisable: true,
    badge: 'new',
    inStock: true,
    addedOn: '2026-11-30',
  },
  {
    id: 'candle-tealight-set',
    name: {
      en: 'Floral Tealight Candles (Set of 4)',
      ta: 'பூ டீலைட் மெழுகுவர்த்திகள் (4 செட்)',
    },
    description: {
      en: 'Tiny tealights decorated with dried petals. Perfect for Diwali, dinner tables and calm evenings at home.',
      ta: 'உலர்ந்த பூ இதழ்களால் அலங்கரிக்கப்பட்ட சிறிய டீலைட் மெழுகுவர்த்திகள். தீபாவளி, இரவு உணவு மேசை, வீட்டில் அமைதியான மாலைகளுக்கு ஏற்றது.',
    },
    price: 149,
    category: 'candles',
    images: [
      'https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1572726729207-a78d6feb18d7?auto=format&fit=crop&w=900&q=80',
    ],
    colors: [C.pink, C.white],
    customisable: false,
    badge: null,
    inStock: false,
    addedOn: '2026-09-01',
  },
];

// Images used in the hero collage (top of the page)
export const heroImages = [
  'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1584992236310-6edddc08acff?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1602874801007-bd458bb1b8b6?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1611085583191-a3b181a88401?auto=format&fit=crop&w=600&q=80',
];

// Photo in the "Our Story" section
export const aboutImage =
  'https://images.unsplash.com/photo-1452860606245-08befc0ff44b?auto=format&fit=crop&w=900&q=80';
