/*
  ============================================================
  TheWatchgirl Brand — SITE CONTENT
  Edit the lists below to change what shows on the site.
  Keep the commas and quote marks exactly as they are.
  ============================================================
*/

/* ---------- 0. HERO PHOTOS ----------
   Your own pictures for the background of the top section.
   Put them in images/hero/ and list them here, e.g.
     ["images/hero/1.jpg", "images/hero/2.jpg"]
   With more than one, they fade from one to the next.
   Leave it empty [] to show the drawn gold watch instead.
*/
window.TWG_HERO_PHOTOS = [];

/* ---------- 1. COLLECTIONS ----------
   The four options under "Explore all our collections".
   id is used in links (e.g. #shop-watches), so keep it short.
*/
window.TWG_COLLECTIONS = [
  { id: "watches",    label: "Shop watches" },
  { id: "moissanite", label: "Shop moissanite accessories" },
  { id: "eyewear",    label: "Shop eyewears" },
  { id: "boxes",      label: "Shop watch boxes" }
];

/* ---------- 2. SHOP ----------
   collection: one of the ids above.
   code: the product code clients paste into Ask Watch Girl.
         Keep each one different, e.g. TWB-W01, TWB-W02, TWB-M01.
   tag: a short line shown above the name.
   price: e.g. "₦85,000", or "" to show "Ask for price".
   image: put the photo in images/products/ and write its path,
          or leave "" to show a plain placeholder.
*/
window.TWG_PRODUCTS = [
  {
    code: "TWB-W01",
    collection: "watches",
    name: "AP x Swatch Royal Pop",
    note: "The full collection, all 8 colorways. Ask which ones are still available.",
    tag: "Collection",
    price: "",
    image: ""
  },
  {
    code: "TWB-W02",
    collection: "watches",
    name: "Everyday & Dress Watches",
    note: "Quartz and automatic pieces for work, church, owambe and everything in between.",
    tag: "Everyday",
    price: "",
    image: ""
  },
  {
    code: "TWB-E01",
    collection: "eyewear",
    name: "Eyewear",
    note: "Frames and sunglasses, picked with the same eye we use for watches.",
    tag: "Frames and sunglasses",
    price: "",
    image: ""
  },
  {
    code: "TWB-B01",
    collection: "boxes",
    name: "TheWatchgirl Watch Box",
    note: "Our branded box to keep your watches dust-free, scratch-free and beautifully displayed.",
    tag: "Watch storage",
    price: "",
    image: ""
  }
];

/* ---------- 3. CAROUSELS & WATCH TALKS ----------
   One entry per carousel post you have shared.
   slides: the images of that carousel, in order, e.g.
     ["images/carousels/water-resistance/1.jpg",
      "images/carousels/water-resistance/2.jpg"]
   Leave slides empty [] to show a placeholder card.
   link: optional link to the original TikTok or Instagram post.
*/
window.TWG_CAROUSELS = [
  {
    title: "Water resistant is not waterproof",
    caption: "What the 30m, 50m and 100m on your dial really mean.",
    slides: [],
    link: ""
  },
  {
    title: "Case, crown, dial: know your watch",
    caption: "The parts of a watch, explained simply.",
    slides: [],
    link: ""
  },
  {
    title: "Strap or bracelet?",
    caption: "Leather, rubber, metal: which one fits your lifestyle.",
    slides: [],
    link: ""
  },
  {
    title: "How to store your watches",
    caption: "Why a good watch box protects your investment.",
    slides: [],
    link: ""
  },
  {
    title: "Quartz vs automatic",
    caption: "Battery or movement? How to choose.",
    slides: [],
    link: ""
  }
];

/* ---------- 4. QUESTIONS & ANSWERS ----------
   When a client sends you a question, add it here with your answer.
   Newest at the top.
*/
window.TWG_QA = [
  {
    q: "Can I swim with my watch?",
    a: "Look at the water resistance on the case back or dial. 30m means splashes only, like washing your hands. 50m is fine for a quick dip, and 100m or more is what you want for swimming. And remember, no watch is waterproof, only water resistant. Never press the crown or buttons while it's wet.",
    category: "Care"
  },
  {
    q: "What is the difference between quartz and automatic?",
    a: "A quartz watch runs on a battery, keeps very accurate time and needs little attention. An automatic watch is powered by the movement of your wrist, so if you don't wear it for a day or two it may stop and need winding. Quartz is easy; automatic is for people who love the craft.",
    category: "Buying"
  },
  {
    q: "How should I store my watches?",
    a: "Keep them in a box, away from direct sun, moisture and magnets like phone speakers. Don't toss them together in a drawer, because cases and crystals scratch each other. That's exactly why we made TheWatchgirl Watch Box.",
    category: "Care"
  },
  {
    q: "Do you deliver outside my state?",
    a: "Yes, we deliver across Nigeria. Send us a message on WhatsApp with your location and we'll tell you the delivery fee and timeline.",
    category: "Orders"
  }
];
