export interface NavItem {
  label: string;
  href: string;
}

export interface SocialLink {
  label: string;
  href: string;
  handle: string;
}

export interface MediaAsset {
  src: string;
  alt: string;
  objectPosition?: string;
}

export interface WeddingStory {
  id: string;
  index: string;
  couple: string;
  title: string;
  location: string;
  season: string;
  category: string;
  excerpt: string;
  narrative: string;
  image: MediaAsset;
  featured?: boolean;
}

export interface PhotographyService {
  index: string;
  title: string;
  summary: string;
  deliverables: string;
}

export interface PortfolioFrame {
  id: string;
  caption: string;
  category: string;
  layout: 'tall' | 'wide' | 'square' | 'portrait';
  image: MediaAsset;
}

/**
 * Centralized brand and placeholder contact configuration.
 * Update phone numbers, email, WhatsApp number and social handles here.
 */
export const BRAND_INFO = {
  name: 'VISHAL GRAPHICS',
  wordmarkPrimary: 'VISHAL',
  wordmarkSecondary: 'GRAPHICS',
  subtitle: 'WEDDING PHOTOGRAPHY & FILMS',
  tagline: 'Every Frame. A Forever Memory.',
  locationShort: 'Kumbakonam, Tamil Nadu',
  locationFull: 'Based in Kumbakonam, Tamil Nadu, India',
  coverageNote: 'Available across Tamil Nadu, South India & destinations worldwide.',
  email: 'hello@vishalgraphics.in',
  // Replace with your real 10-digit WhatsApp number including country code (e.g. '919876543210')
  whatsappNumber: '919000000000',
  whatsappDisplay: '+91 90000 00000',
  whatsappMessage:
    'Hello Vishal Graphics, we would love to enquire about wedding photography availability for our upcoming celebration.',
} as const;

export const WHATSAPP_URL = `https://wa.me/${BRAND_INFO.whatsappNumber}?text=${encodeURIComponent(
  BRAND_INFO.whatsappMessage
)}`;

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '#home' },
  { label: 'Stories', href: '#stories' },
  { label: 'Philosophy', href: '#philosophy' },
  { label: 'Services', href: '#services' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Contact', href: '#contact' },
];

export const SOCIAL_LINKS: SocialLink[] = [
  { label: 'Instagram', href: 'https://instagram.com/', handle: '@vishalgraphics' },
  { label: 'YouTube', href: 'https://youtube.com/', handle: 'Vishal Graphics Films' },
  { label: 'Facebook', href: 'https://facebook.com/', handle: 'Vishal Graphics Studio' },
  { label: 'WhatsApp', href: WHATSAPP_URL, handle: BRAND_INFO.whatsappDisplay },
];

/**
 * Centralized placeholder media registry.
 * Replace each `src` URL with your own final photographs when ready.
 * Every slot uses a distinct image URL to avoid visual repetition.
 */
export const SITE_MEDIA = {
  hero: {
    src: 'https://images.pexels.com/photos/35069916/pexels-photo-35069916/free-photo-of-traditional-indian-wedding-couple-embracing-outdoors.jpeg?auto=compress&cs=tinysrgb&w=2000',
    alt: 'Indian wedding couple embracing outdoors in traditional attire at golden hour',
    objectPosition: 'center 30%',
  } satisfies MediaAsset,

  philosophy: {
    src: 'https://images.pexels.com/photos/28941551/pexels-photo-28941551/free-photo-of-elegant-bride-in-traditional-attire-mirror-reflection.jpeg?auto=compress&cs=tinysrgb&w=1400',
    alt: 'Quiet mirror reflection of an Indian bride dressed in traditional silk and gold jewelry',
    objectPosition: 'center 25%',
  } satisfies MediaAsset,
} as const;

export const FEATURED_STORIES: WeddingStory[] = [
  {
    id: 'ananya-karthik',
    index: '01',
    couple: 'Ananya & Karthik',
    title: 'Dawn Under Temple Bells',
    location: 'Kumbakonam, Tamil Nadu',
    season: 'Margazhi 2026',
    category: 'Traditional Muhurtham',
    excerpt:
      'Jasmine garlands, morning sunlight filtering through teak pillars, and the hush just before the knot was tied.',
    narrative:
      'Celebrated in an ancestral mandapam in the heart of Kumbakonam, Ananya and Karthik’s wedding moved effortlessly between sacred ritual and unscripted warmth. From quiet preparations at sunrise to the jubilant laughter of three generations gathered around the sacred fire, every frame preserves the rhythm and grace of a timeless Tamil muhurtham.',
    image: {
      src: 'https://images.pexels.com/photos/36180094/pexels-photo-36180094/free-photo-of-traditional-hindu-wedding-ceremony-with-sacred-fire.jpeg?auto=compress&cs=tinysrgb&w=1600',
      alt: 'Traditional Hindu wedding ceremony beside the glowing sacred fire',
      objectPosition: 'center 40%',
    },
    featured: true,
  },
  {
    id: 'divya-arjun',
    index: '02',
    couple: 'Divya & Arjun',
    title: 'Silk, Gold & Stillness',
    location: 'Thanjavur, Tamil Nadu',
    season: 'Thai 2026',
    category: 'Bridal & Couple Story',
    excerpt:
      'An intimate portrait-led celebration framed by heritage courtyards, warm brass lamps, and Kanjeevaram weaves.',
    narrative:
      'Against weathered lime walls and the soft amber glow of evening lamps in Thanjavur, Divya and Arjun chose a slow, intentional celebration. We focused on natural window light, delicate heirloom details, and fleeting glances shared in the quiet corridors between ceremonies.',
    image: {
      src: 'https://images.pexels.com/photos/32060316/pexels-photo-32060316/free-photo-of-elegant-south-asian-couple-in-traditional-attire.jpeg?auto=compress&cs=tinysrgb&w=1400',
      alt: 'South Asian wedding couple dressed in traditional silk attire',
      objectPosition: 'center 25%',
    },
  },
  {
    id: 'meera-siddharth',
    index: '03',
    couple: 'Meera & Siddharth',
    title: 'Petals & Laughter',
    location: 'Madurai, Tamil Nadu',
    season: 'Panguni 2026',
    category: 'Candid Celebration',
    excerpt:
      'Garland exchanges, teasing cousins, and the unmistakable joy of two families becoming one.',
    narrative:
      'Meera and Siddharth wanted photographs that felt just as alive as their wedding felt in the room. With a completely unobtrusive presence, we documented the spontaneous bursts of laughter, affectionate embraces, and colourful floral rituals from dawn until the last song of the evening.',
    image: {
      src: 'https://images.pexels.com/photos/22820942/pexels-photo-22820942.jpeg?auto=compress&cs=tinysrgb&w=1400',
      alt: 'Smiling Indian wedding couple wearing floral garlands in traditional attire',
      objectPosition: 'center 28%',
    },
  },
  {
    id: 'priya-vikram',
    index: '04',
    couple: 'Priya & Vikram',
    title: 'Evening of Heirlooms',
    location: 'Chennai, Tamil Nadu',
    season: 'Aavani 2026',
    category: 'Pre-Wedding & Reception',
    excerpt:
      'An editorial celebration honoring family legacy, soft candlelight, and modern elegance.',
    narrative:
      'Blending South Indian tradition with minimalist contemporary styling, Priya and Vikram’s celebration unfolded across three intimate evenings. The story balances composed fine-art portraits with raw documentary frames of proud parents, heirloom jewellery, and quiet anticipation.',
    image: {
      src: 'https://images.pexels.com/photos/20775588/pexels-photo-20775588/free-photo-of-newlyweds-sitting-in-traditional-clothing.jpeg?auto=compress&cs=tinysrgb&w=1400',
      alt: 'Newlywed couple seated together in traditional South Indian wedding clothing',
      objectPosition: 'center 30%',
    },
  },
];

export const PHOTOGRAPHY_SERVICES: PhotographyService[] = [
  {
    index: '01',
    title: 'Wedding Photography',
    summary:
      'Full-day documentary and fine-art coverage capturing rituals, family warmth, and unscripted emotion from dawn preparations through reception.',
    deliverables: 'Candid & traditional coverage · Curated online gallery · Archival fine-art album',
  },
  {
    index: '02',
    title: 'Cinematic Wedding Films',
    summary:
      'Story-driven wedding films woven with natural vows, temple music, laughter, and intentional pacing that feel like timeless cinema.',
    deliverables: 'Teaser film · Full narrative wedding film · Multi-camera audio capture',
  },
  {
    index: '03',
    title: 'Pre-Wedding Photography',
    summary:
      'Relaxed editorial sessions set amidst Tamil Nadu’s heritage architecture, quiet beaches, or golden groves — shaped around your chemistry.',
    deliverables: 'Location planning · Styling guidance · High-resolution portrait series',
  },
  {
    index: '04',
    title: 'Engagement Photography',
    summary:
      'Thoughtful coverage of your betrothal and ring exchange, preserving the excitement of both families uniting for the first time.',
    deliverables: 'Ceremony documentation · Couple portraits · Fast preview selection',
  },
  {
    index: '05',
    title: 'Family Portraits',
    summary:
      'Graceful, enduring portraits of parents, grandparents, and loved ones designed to be printed, framed, and treasured for generations.',
    deliverables: 'Directed group portraits · Natural-light candids · Print-ready finishing',
  },
];

export const PORTFOLIO_FRAMES: PortfolioFrame[] = [
  {
    id: 'frame-01',
    caption: 'Heritage Bridal Portrait',
    category: 'Bridal Editorial',
    layout: 'tall',
    image: {
      src: 'https://images.pexels.com/photos/38526712/pexels-photo-38526712/free-photo-of-traditional-indian-bride-in-historic-setting.jpeg?auto=compress&cs=tinysrgb&w=1400',
      alt: 'Traditional Indian bride standing inside a historic heritage archway',
      objectPosition: 'center 22%',
    },
  },
  {
    id: 'frame-02',
    caption: 'Vibrant Ceremony Moment',
    category: 'Wedding Couple',
    layout: 'wide',
    image: {
      src: 'https://images.pexels.com/photos/10454182/pexels-photo-10454182.jpeg?auto=compress&cs=tinysrgb&w=1400',
      alt: 'Traditional Indian wedding couple in vibrant attire during their ceremony',
      objectPosition: 'center 30%',
    },
  },
  {
    id: 'frame-03',
    caption: 'Heirloom Gold & Ornaments',
    category: 'Wedding Details',
    layout: 'square',
    image: {
      src: 'https://images.pexels.com/photos/29038003/pexels-photo-29038003/free-photo-of-elegant-traditional-indian-wedding-jewelry-display.jpeg?auto=compress&cs=tinysrgb&w=1200',
      alt: 'Traditional Indian bridal gold jewelry arranged with floral accents',
      objectPosition: 'center center',
    },
  },
  {
    id: 'frame-04',
    caption: 'Pre-Wedding Ritual Grace',
    category: 'Traditions',
    layout: 'portrait',
    image: {
      src: 'https://images.pexels.com/photos/29226150/pexels-photo-29226150/free-photo-of-south-asian-bride-during-pre-wedding-ritual.jpeg?auto=compress&cs=tinysrgb&w=1200',
      alt: 'South Asian bride smiling during a traditional pre-wedding ritual',
      objectPosition: 'center 25%',
    },
  },
  {
    id: 'frame-05',
    caption: 'Mehendi & Bridal Bangles',
    category: 'Details & Hands',
    layout: 'square',
    image: {
      src: 'https://images.pexels.com/photos/35263458/pexels-photo-35263458/free-photo-of-intricate-mehendi-and-jewelry-on-indian-bride-s-hand.jpeg?auto=compress&cs=tinysrgb&w=1200',
      alt: 'Intricate bridal mehendi patterns paired with gold bangles',
      objectPosition: 'center center',
    },
  },
  {
    id: 'frame-06',
    caption: 'Sacred Hands in Ritual',
    category: 'Candid Emotions',
    layout: 'wide',
    image: {
      src: 'https://images.pexels.com/photos/38259809/pexels-photo-38259809/free-photo-of-traditional-indian-wedding-ritual-with-henna.jpeg?auto=compress&cs=tinysrgb&w=1400',
      alt: 'Traditional Indian wedding ritual close-up featuring henna adorned hands',
      objectPosition: 'center center',
    },
  },
  {
    id: 'frame-07',
    caption: 'Kanjeevaram Silhouette',
    category: 'Bridal Portrait',
    layout: 'portrait',
    image: {
      src: 'https://images.pexels.com/photos/38773208/pexels-photo-38773208/free-photo-of-elegant-indian-bride-in-traditional-saree.jpeg?auto=compress&cs=tinysrgb&w=1200',
      alt: 'Elegant Indian bride draped in a traditional silk saree',
      objectPosition: 'center 20%',
    },
  },
  {
    id: 'frame-08',
    caption: 'Sacred Union',
    category: 'Tamil Ceremony',
    layout: 'square',
    image: {
      src: 'https://images.pexels.com/photos/10440233/pexels-photo-10440233.jpeg?auto=compress&cs=tinysrgb&w=1200',
      alt: 'Tamil wedding couple sharing a heartfelt ceremony moment',
      objectPosition: 'center 25%',
    },
  },
];
