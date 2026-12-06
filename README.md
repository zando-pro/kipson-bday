# Jen Craftz 💜

A mobile-first online shop for **Jen Craftz** handmade crafts. Customers browse products, add them to a cart and place the order on **WhatsApp**. There is no online payment: delivery charges and payment are confirmed in the WhatsApp chat.

Built with React, Vite, Tailwind CSS, Framer Motion and lucide-react. There is no backend: all products live in one file.

---

## Features

- English / Tamil toggle (EN | தமிழ்), remembered on the customer's phone
- Product grid with category chips, search and sorting (price, newest)
- Product details with image carousel, colour choice, quantity, "Personalise it" text and a reference-image link
- Cart and wishlist, saved on the customer's phone (localStorage)
- Checkout form with friendly validation (10-digit phone, 6-digit pincode, all Indian states)
- **Place Order on WhatsApp**: opens WhatsApp with the full order pre-filled and an order ID like `JC-20261206-4821`
- Custom order request form that also sends to WhatsApp
- Testimonials, FAQ, floating WhatsApp button, link preview tags for WhatsApp and Instagram

---

## Run it on your computer

You need [Node.js](https://nodejs.org) 20 or newer.

```bash
npm install      # first time only
npm run dev      # starts the site at http://localhost:5173
```

Other commands:

```bash
npm run build    # makes the final site in the dist/ folder
npm run preview  # previews that final build at http://localhost:4173
```

---

## Folder structure

```
├── index.html              ← page title, SEO and link-preview (Open Graph) tags
├── vercel.json             ← Vercel settings
├── public/
│   ├── favicon.svg         ← browser tab icon
│   └── logo.svg            ← text logo as a file
└── src/
    ├── data/
    │   ├── products.js     ← ⭐ ALL PRODUCTS, categories, hero and about photos
    │   ├── i18n.js         ← ⭐ all website text in English and Tamil
    │   └── site.js         ← ⭐ WhatsApp number, Instagram link, reviews, states
    ├── components/         ← page sections (Navbar, Hero, Shop, Cart…)
    │   └── ui/             ← small reusable pieces (Logo, buttons, fields…)
    ├── context/            ← cart, wishlist and language memory
    ├── lib/                ← order ID, WhatsApp message and form checks
    ├── App.jsx             ← puts all the sections together
    └── index.css           ← brand colours and fonts
```

---

## Adding & editing products

Open **`src/data/products.js`**. Each product looks like this:

```js
{
  id: 'resin-name-keychain',            // unique, lowercase-with-dashes
  name: { en: 'Resin Name Keychain', ta: 'பெயர் ரெசின் கீசெயின்' },
  description: { en: 'A cute keychain…', ta: 'உங்கள் பெயர்…' },
  price: 199,                            // rupees, no ₹ sign or commas
  category: 'resin',                     // resin | crochet | hampers | frames | jewellery | candles
  images: [
    'https://images.unsplash.com/photo-…',   // first image = cover photo
    '/images/keychain-2.jpg',                  // or your own photo (see below)
  ],
  colors: [
    { en: 'Purple', ta: 'ஊதா', hex: '#8E44AD' },
    { en: 'Pink', ta: 'இளஞ்சிவப்பு', hex: '#FF6FB5' },
  ],                                     // use [] if there is no colour choice
  customisable: true,                    // true shows the "Personalise it" box
  badge: 'new',                          // 'bestseller', 'new' or null
  inStock: true,                         // false shows "Out of Stock"
  addedOn: '2026-11-28',                 // used for "Newest" sorting
},
```

- **Add a product:** copy an existing one, paste it inside the `products` list, then give it a new `id` and change the details.
- **Remove a product:** delete its whole `{ … },` block.
- **Mark as sold out:** set `inStock: false`.
- **Change a price:** edit `price`. The cart and WhatsApp message update automatically.

### Changing images

**Option A: your own photos (recommended)**

1. Create a folder `public/images/` and put your photos in it (e.g. `keychain-1.jpg`).
2. In `products.js`, use `'/images/keychain-1.jpg'` in the `images` list.
3. Square photos around 900×900 px, under 300 KB, look best and load fast.

**Option B: an online image link.** Paste any full `https://…` image link.

If an image link is broken, the site shows a pink "Jen Craftz" placeholder instead of a blank box.

The **hero collage** photos (`heroImages`), the **Our Story** photo (`aboutImage`) and the **category** photos (`categories`) are also in `products.js`.

### Changing text, WhatsApp number or Instagram

- Any wording on the site, in English and Tamil: **`src/data/i18n.js`**
- WhatsApp number, Instagram link, customer reviews: **`src/data/site.js`**

> The 6 reviews in `site.js` are samples. Replace them with real reviews from your customers before going live.

---

## Deploy to Vercel (free)

### 1. Push your code to GitHub

```bash
git add .
git commit -m "Update products"
git push origin main
```

### 2. Import the project on Vercel (first time only)

1. Go to **[vercel.com](https://vercel.com)** and choose **Continue with GitHub**. Sign in with the GitHub account that owns this repository.
2. Click **Add New… → Project**.
3. Find **`kipson-bday`** in the list and click **Import**.
4. Vercel detects **Vite** automatically. Leave the settings as they are:
   - Build Command: `npm run build`
   - Output Directory: `dist`
5. Click **Deploy**. In about a minute you get a live link like `https://kipson-bday.vercel.app`.

### 3. Every update after that

Just push to `main`. Vercel rebuilds and updates the live site automatically.

### 4. Make the WhatsApp / Instagram link preview perfect

When you share your link, WhatsApp shows the image set in `index.html` (`og:image`). After your first deploy:

1. Make a 1200×630 px image (e.g. your logo on a pink background) and save it as `public/og-image.jpg`.
2. In `index.html`, change both `og:image` and `twitter:image` to your full link, for example
   `https://kipson-bday.vercel.app/og-image.jpg`.
3. Push again. WhatsApp may cache old previews for a while.

### Optional: your own domain

In Vercel, open the project → **Settings → Domains** → add `jencraftz.in` (or similar) and follow the DNS steps shown.
