import type {
  CustomerReview,
  Order,
  Poster,
  PosterCategory,
  PosterSize,
} from '../types/store';

export const STORE_INFO = {
  name: 'PosterVault',
  city: 'Gujranwala, Pakistan',
  whatsappDisplay: '+92 349 1595901',
  whatsappNumber: '923491595901',
  whatsappUrl: 'https://wa.me/923491595901',
  whatsappNote: 'WhatsApp only — not for normal calls',
  email: 'phantomvelvet12@gmail.com',
  deliveryCharge: 300,
} as const;

export const CATEGORIES: PosterCategory[] = [
  'Supercars',
  'Superhero Art',
  'Anime Art',
  'Sports',
  'Quotes',
  'Nature',
];

export const SIZE_SPECS: Record<
  PosterSize,
  { label: string; dimensions: string; hint: string }
> = {
  A4: {
    label: 'A4',
    dimensions: '21 × 29.7 cm (8.3 × 11.7 in)',
    hint: 'Ideal for desks & paired gallery sets',
  },
  A3: {
    label: 'A3',
    dimensions: '29.7 × 42 cm (11.7 × 16.5 in)',
    hint: 'Most popular bedroom & studio size',
  },
  A2: {
    label: 'A2',
    dimensions: '42 × 59.4 cm (16.5 × 23.4 in)',
    hint: 'Bold statement centerpiece frame',
  },
};

export const CATEGORY_COVERS: Record<
  PosterCategory,
  { imageUrl: string; subtitle: string }
> = {
  Supercars: {
    imageUrl: '/src/assets/images/poster_supercar_gt_1797512113984.jpg',
    subtitle: 'Track icons & precision machines',
  },
  'Superhero Art': {
    imageUrl: '/src/assets/images/poster_superhero_vigilante_1797512114107.jpg',
    subtitle: 'Noir ink & storm-lit vigilantes',
  },
  'Anime Art': {
    imageUrl: '/src/assets/images/poster_anime_ronin_1797512114181.jpg',
    subtitle: 'Atmospheric worlds & midnight ronin',
  },
  Sports: {
    imageUrl: '/src/assets/images/poster_sports_stadium_1797512115031.jpg',
    subtitle: 'Floodlit arenas & iconic circuits',
  },
  Quotes: {
    imageUrl: '/src/assets/images/poster_quotes_monolith_1797512114972.jpg',
    subtitle: 'Stoic typography & focus prints',
  },
  Nature: {
    imageUrl: '/src/assets/images/poster_nature_karakoram_1797512116345.jpg',
    subtitle: 'Karakoram peaks & elevation maps',
  },
};

export const INITIAL_POSTERS: Poster[] = [
  {
    id: 'pv-supercar-obsidian-gt',
    title: 'Obsidian Apex GT',
    category: 'Supercars',
    imageUrl: '/src/assets/images/poster_supercar_gt_1797512113984.jpg',
    description:
      'Matte carbon hypercar study photographed inside a rain-slicked studio with razor-sharp electric-blue rim reflections. Printed on heavyweight 260gsm archival luster paper and sealed inside a deep matte-black fiberwood frame with shatter-resistant clear acrylic.',
    prices: { A4: 1500, A3: 2200, A2: 3200 },
    featured: true,
    createdAt: '2026-11-10T09:00:00.000Z',
  },
  {
    id: 'pv-supercar-v12-blueprint',
    title: 'V12 Aero Blueprint',
    category: 'Supercars',
    imageUrl: 'art://v12-blueprint',
    description:
      'Technical side-elevation aerodynamic schematic rendered in hairline silver and electric blue over deep matte carbon. Built for engineering-minded setups and minimalist study walls, framed cleanly by hand in Gujranwala.',
    prices: { A4: 1500, A3: 2200, A2: 3200 },
    featured: false,
    createdAt: '2026-11-11T09:00:00.000Z',
  },
  {
    id: 'pv-superhero-stormwatch',
    title: 'Stormwatch Vigilante',
    category: 'Superhero Art',
    imageUrl: '/src/assets/images/poster_superhero_vigilante_1797512114107.jpg',
    description:
      'High-contrast gothic graphic-novel print capturing a lone dark vigilante above a lightning-lit skyline. Rich ink blacks and crisp storm highlights paired with a recessed matte frame ready to hang straight out of the box.',
    prices: { A4: 1500, A3: 2200, A2: 3200 },
    featured: true,
    createdAt: '2026-11-12T09:00:00.000Z',
  },
  {
    id: 'pv-superhero-nocturne-signal',
    title: 'Nocturne Signal',
    category: 'Superhero Art',
    imageUrl: 'art://nocturne-signal',
    description:
      'Art-deco neo-noir illustration of twin searchlight beams cutting through low storm clouds above a shadowed metropolis. Sharp vector geometry printed at 300 DPI with zero pixel grain.',
    prices: { A4: 1500, A3: 2200, A2: 3200 },
    featured: false,
    createdAt: '2026-11-13T09:00:00.000Z',
  },
  {
    id: 'pv-anime-crescent-ronin',
    title: 'Crescent Ronin',
    category: 'Anime Art',
    imageUrl: '/src/assets/images/poster_anime_ronin_1797512114181.jpg',
    description:
      'A wandering ronin crosses a misty wooden bridge beneath a luminous crescent moon, framed by drifting azure embers and warm amber lantern light. Archival pigment inks preserve deep indigo gradients without fading.',
    prices: { A4: 1500, A3: 2200, A2: 3200 },
    featured: true,
    createdAt: '2026-11-14T09:00:00.000Z',
  },
  {
    id: 'pv-anime-midnight-torii',
    title: 'Midnight Torii',
    category: 'Anime Art',
    imageUrl: 'art://midnight-torii',
    description:
      'Contemporary ukiyo-e inspired print depicting a crimson shrine gate suspended over layered indigo waves and drifting moonlight. Clean, balanced composition crafted to pair seamlessly with warm or cool room lighting.',
    prices: { A4: 1500, A3: 2200, A2: 3200 },
    featured: false,
    createdAt: '2026-11-15T09:00:00.000Z',
  },
  {
    id: 'pv-sports-floodlights',
    title: 'Under the Floodlights',
    category: 'Sports',
    imageUrl: '/src/assets/images/poster_sports_stadium_1797512115031.jpg',
    description:
      'Solitary match-night silhouette framed against blazing stadium towers slicing through drifting evening mist. A restrained, cinematic tribute to late-night competition and focus.',
    prices: { A4: 1500, A3: 2200, A2: 3200 },
    featured: true,
    createdAt: '2026-11-16T09:00:00.000Z',
  },
  {
    id: 'pv-sports-apex-circuit',
    title: 'Apex Circuit 01',
    category: 'Sports',
    imageUrl: 'art://apex-circuit',
    description:
      'Minimalist racing-line diagram charting sweeping high-speed chicanes and braking zones across a matte asphalt grid. Finished with subtle sector coordinates and framed behind glare-reducing acrylic.',
    prices: { A4: 1500, A3: 2200, A2: 3200 },
    featured: false,
    createdAt: '2026-11-17T09:00:00.000Z',
  },
  {
    id: 'pv-quotes-discipline',
    title: 'Discipline Monolith',
    category: 'Quotes',
    imageUrl: '/src/assets/images/poster_quotes_monolith_1797512114972.jpg',
    description:
      'Brutalist basalt monolith illuminated by a single blade of skylight, paired with crisp editorial typography: "Discipline outlasts motivation." Designed for workspaces that prize calm, steady execution.',
    prices: { A4: 1500, A3: 2200, A2: 3200 },
    featured: true,
    quoteOverlay: {
      line1: 'Discipline outlasts',
      line2: 'motivation.',
      caption: 'Build daily — No shortcuts',
    },
    createdAt: '2026-11-18T09:00:00.000Z',
  },
  {
    id: 'pv-quotes-build-quiet',
    title: 'Build in Quiet',
    category: 'Quotes',
    imageUrl: 'art://build-quiet',
    description:
      'Swiss-grid typographic print balancing sharp monochrome proportions with a quiet electric-blue index rule. Printed on crisp uncoated matte stock so every letterform stays velvety and legible from across the room.',
    prices: { A4: 1500, A3: 2200, A2: 3200 },
    featured: false,
    createdAt: '2026-11-19T09:00:00.000Z',
  },
  {
    id: 'pv-nature-karakoram',
    title: 'Karakoram Blue Hour',
    category: 'Nature',
    imageUrl: '/src/assets/images/poster_nature_karakoram_1797512116345.jpg',
    description:
      'Towering snow-dusted Karakoram granite spire catching the final sliver of twilight alpenglow above layered slate mist. Celebrates the raw stillness of northern Pakistan in a timeless gallery-framed format.',
    prices: { A4: 1500, A3: 2200, A2: 3200 },
    featured: true,
    createdAt: '2026-11-20T09:00:00.000Z',
  },
  {
    id: 'pv-nature-k2-contour',
    title: 'K2 Contour 8611m',
    category: 'Nature',
    imageUrl: 'art://k2-contour',
    description:
      'Precision topographic elevation lines tracing the savage ridge of K2 (Chhogori) at 35.8800° N, 76.5151° E. Deep obsidian backdrop with finely stepped slate-blue contour rings and summit elevation marking.',
    prices: { A4: 1500, A3: 2200, A2: 3200 },
    featured: false,
    createdAt: '2026-11-21T09:00:00.000Z',
  },
];

export const SEED_ORDERS: Order[] = [
  {
    id: 'seed-order-1001',
    orderNumber: 'PV-1001',
    customerName: 'Usman Mahmood',
    phone: '0300 4189234',
    address: 'House 28, Block D, Johar Town',
    city: 'Lahore',
    notes: 'Please call before arriving after 5 PM.',
    items: [
      {
        posterId: 'pv-supercar-obsidian-gt',
        title: 'Obsidian Apex GT',
        size: 'A3',
        unitPrice: 2200,
        quantity: 1,
        lineTotal: 2200,
        imageUrl: '/src/assets/images/poster_supercar_gt_1797512113984.jpg',
      },
    ],
    subtotal: 2200,
    deliveryCharge: 300,
    total: 2500,
    paymentMethod: 'Cash on Delivery',
    status: 'Delivered',
    createdAt: '2026-12-11T14:20:00.000Z',
  },
  {
    id: 'seed-order-1002',
    orderNumber: 'PV-1002',
    customerName: 'Ayesha Siddiqui',
    phone: '+92 333 9821407',
    address: 'Apartment 4B, Street 19, Sector F-10/2',
    city: 'Islamabad',
    notes: 'Gift wrap if possible.',
    items: [
      {
        posterId: 'pv-nature-karakoram',
        title: 'Karakoram Blue Hour',
        size: 'A2',
        unitPrice: 3200,
        quantity: 1,
        lineTotal: 3200,
        imageUrl: '/src/assets/images/poster_nature_karakoram_1797512116345.jpg',
      },
      {
        posterId: 'pv-quotes-discipline',
        title: 'Discipline Monolith',
        size: 'A4',
        unitPrice: 1500,
        quantity: 1,
        lineTotal: 1500,
        imageUrl: '/src/assets/images/poster_quotes_monolith_1797512114972.jpg',
      },
    ],
    subtotal: 4700,
    deliveryCharge: 300,
    total: 5000,
    paymentMethod: 'Cash on Delivery',
    status: 'Confirmed',
    createdAt: '2026-12-15T10:05:00.000Z',
  },
];

export const CUSTOMER_REVIEWS: CustomerReview[] = [
  {
    id: 'rev-1',
    name: 'Usman Mahmood',
    city: 'Lahore',
    posterTitle: 'Obsidian Apex GT',
    size: 'A3',
    rating: 5,
    comment:
      'Packaging was solid with corner guards and bubble wrap. The matte black frame looks crisp above my desk and the print blacks are genuinely deep.',
  },
  {
    id: 'rev-2',
    name: 'Ayesha Siddiqui',
    city: 'Islamabad',
    posterTitle: 'Karakoram Blue Hour',
    size: 'A2',
    rating: 5,
    comment:
      'Ordered on WhatsApp confirmation and received my parcel in three days. The acrylic finish avoids harsh glare from my room window.',
  },
  {
    id: 'rev-3',
    name: 'Bilal Chaudhry',
    city: 'Karachi',
    posterTitle: 'Crescent Ronin',
    size: 'A3',
    rating: 5,
    comment:
      'Was unsure about shipping framed art from Gujranwala to Karachi, but both frames arrived spotless with zero scratches. Ordering two more next month.',
  },
];
