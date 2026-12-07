export type BagFilterGroup = 'all' | 'work' | 'school-travel' | 'everyday';

export interface BagCategory {
  id: string;
  name: string;
  shortLabel: string;
  filterGroup: Exclude<BagFilterGroup, 'all'>;
  audience: string;
  priceNote: string;
  tagline: string;
  description: string;
  highlights: string[];
  popularStyles: string[];
  imagePath?: string;
  svgVariant?: 'gym' | 'sling';
  featuredLayout?: 'wide' | 'standard' | 'specialty';
}

export const SHOP_INFO = {
  name: 'Quality Bags',
  yearsInBusiness: 11,
  address: '54, Veer Savarkar Market, Rajwada, Indore (M.P.)',
  shortAddress: '54, Veer Savarkar Market, Rajwada, Indore',
  phoneDisplay: '+91-7415770053',
  phoneHref: 'tel:+917415770053',
  whatsappNumber: '917415770053',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=54+Veer+Savarkar+Market+Rajwada+Indore+Madhya+Pradesh',
  heroImage: '/src/assets/images/hero_quality_bags_collection_1796645250502.jpg',
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${SHOP_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const BAG_CATEGORIES: BagCategory[] = [
  {
    id: 'ladies-handbags',
    name: "Ladies' Handbags",
    shortLabel: 'Ladies',
    filterGroup: 'everyday',
    audience: 'Everyday & Festive',
    priceNote: 'Price varies by size & finish',
    tagline: 'Structured totes, shoulder bags, and occasion clutches.',
    description:
      'Designed for daily errands, office wear, and festive gatherings. Crafted with clean stitching, sturdy metal hardware, and well-organized inner pockets.',
    highlights: [
      'Structured totes & everyday shoulder bags',
      'Party clutches & bridal gifting options',
      'Smooth zippers and durable lining',
    ],
    popularStyles: ['Everyday Tote', 'Shoulder Bag', 'Crossbody Purse', 'Festive Clutch'],
    imagePath: '/src/assets/images/cat_ladies_handbags_1796645250299.jpg',
    featuredLayout: 'wide',
  },
  {
    id: 'office-laptop-bags',
    name: 'Office & Laptop Bags',
    shortLabel: 'Office & Laptop',
    filterGroup: 'work',
    audience: 'Working Professionals',
    priceNote: 'Price varies by laptop size & material',
    tagline: 'Padded protection with executive polish for daily commutes.',
    description:
      'Built to carry 14-inch to 16-inch laptops safely alongside chargers, diaries, and files. Comfortable shoulder straps and reinforced handles for long workdays.',
    highlights: [
      'Cushioned laptop sleeve (up to 16")',
      'Organized document & charger pockets',
      'Water-resistant fabric & leatherette options',
    ],
    popularStyles: ['Executive Briefcase', 'Messenger Bag', 'Slim Laptop Sleeve', 'Work Backpack'],
    imagePath: '/src/assets/images/cat_office_laptop_bags_1796645250771.jpg',
    featuredLayout: 'wide',
  },
  {
    id: 'school-college-bags',
    name: 'School & College Bags',
    shortLabel: 'School & College',
    filterGroup: 'school-travel',
    audience: 'Students & Kids',
    priceNote: 'Price varies by capacity & grade',
    tagline: 'Tough multi-compartment bags built for heavy textbooks.',
    description:
      'Ergonomic padded back support and bar-tacked shoulder straps made to handle daily school and college loads all year without tearing.',
    highlights: [
      '3 to 4 spacious zip compartments',
      'Side water-bottle & lunch sleeves',
      'Reinforced stitching for heavy books',
    ],
    popularStyles: ['Primary School Bag', 'High School Pack', 'College Daypack', 'Tuition Bag'],
    imagePath: '/src/assets/images/cat_school_college_bags_1796645250745.jpg',
    featuredLayout: 'standard',
  },
  {
    id: 'travel-luggage-bags',
    name: 'Travel & Luggage Bags',
    shortLabel: 'Travel & Luggage',
    filterGroup: 'school-travel',
    audience: 'Family & Business Travel',
    priceNote: 'Price varies by cabin/check-in size',
    tagline: 'Reliable trolley suitcases and spacious family duffels.',
    description:
      'Smooth-rolling 4-wheel trolleys, expandable soft luggage, and heavy-duty travel bags ready for weekend getaways, train journeys, or family weddings.',
    highlights: [
      'Cabin, medium & large family sizes',
      '360° smooth spinner wheels & sturdy handles',
      'Expandable packing compartments',
    ],
    popularStyles: ['Cabin Trolley', 'Check-in Suitcase', 'Family Duffle', 'Overnight Weekender'],
    imagePath: '/src/assets/images/cat_travel_luggage_bags_1796645252026.jpg',
    featuredLayout: 'standard',
  },
  {
    id: 'backpacks',
    name: 'Backpacks',
    shortLabel: 'Backpacks',
    filterGroup: 'work',
    audience: 'All Ages & Commuters',
    priceNote: 'Price varies by capacity & features',
    tagline: 'Versatile everyday carry for city commutes and short trips.',
    description:
      'Lightweight, water-repellent backpacks suitable for coaching classes, office commutes, bike rides, and weekend travel—practical storage at honest prices.',
    highlights: [
      'Breathable padded back mesh',
      'Quick-access front utility pocket',
      'Weather-resistant outer fabric',
    ],
    popularStyles: ['Minimal Commuter', 'Tech Backpack', 'Unisex Daypack', 'Travel Rucksack'],
    imagePath: '/src/assets/images/cat_backpacks_everyday_1796645251020.jpg',
    featuredLayout: 'standard',
  },
  {
    id: 'gym-bags',
    name: 'Gym Bags',
    shortLabel: 'Gym Bags',
    filterGroup: 'everyday',
    audience: 'Fitness & Sports',
    priceNote: 'Price varies by size & compartment type',
    tagline: 'Compact cylindrical and duffle packs with dedicated shoe space.',
    description:
      'Easy-to-clean sports and gym bags with ventilated side pockets, sturdy shoulder straps, and smart separation for shoes, towels, and shakers.',
    highlights: [
      'Separate footwear / damp gear pocket',
      'Lightweight wipe-clean material',
      'Detachable padded shoulder strap',
    ],
    popularStyles: ['Sports Duffle', 'Barrel Gym Bag', 'Shoe-Pocket Pack', 'Kit Bag'],
    svgVariant: 'gym',
    featuredLayout: 'specialty',
  },
  {
    id: 'sling-bags',
    name: 'Sling Bags for Gents & Ladies',
    shortLabel: 'Sling Bags',
    filterGroup: 'everyday',
    audience: 'Gents & Ladies',
    priceNote: 'Price varies by material & style',
    tagline: 'Hands-free crossbody carry for essentials on the move.',
    description:
      'Neat, compact sling bags tailored for both gents and ladies—ideal for carrying phones, wallets, keys, sunglasses, and travel documents securely.',
    highlights: [
      'Dedicated gents & ladies silhouettes',
      'Adjustable crossbody strap',
      'Multiple secure inner & outer zips',
    ],
    popularStyles: ['Gents Crossbody', 'Ladies Sling Purse', 'Travel Passport Sling', 'Casual Chest Bag'],
    svgVariant: 'sling',
    featuredLayout: 'specialty',
  },
];

export const FILTER_TABS: { id: BagFilterGroup; label: string }[] = [
  { id: 'all', label: 'All 7 Categories' },
  { id: 'everyday', label: 'Ladies, Gym & Sling' },
  { id: 'work', label: 'Office & Backpacks' },
  { id: 'school-travel', label: 'School & Travel' },
];
