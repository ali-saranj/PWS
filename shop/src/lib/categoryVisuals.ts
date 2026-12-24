import {
  UtensilsCrossed,
  Flame,
  Beef,
  Apple,
  Salad,
  Sandwich,
  Cookie,
  Package,
  Milk,
  Drumstick,
  Layers,
  type LucideIcon,
} from 'lucide-react';

export interface CategoryVisual {
  imageSrc?: string;
  fallbackIcon: LucideIcon;
}

const categoryImageMap: Record<string, string> = {
  // PWS categories
  burgers: '/images/categories/burgers.png',
  burger: '/images/categories/burgers.png',
  berger: '/images/categories/burgers.png',
  bergers: '/images/categories/burgers.png',
  hamburger: '/images/categories/burgers.png',
  hamburgers: '/images/categories/burgers.png',
  pickles: '/images/categories/pickles.png',
  'pickled-vegetables': '/images/categories/pickled-vegetables.png',
  olives: '/images/categories/olives.png',
  'tomato-paste': '/images/categories/tomato-paste.png',
  cheese: '/images/categories/cheese.png',
  corn: '/images/categories/corn.png',
  'semi-prepared-potatoes': '/images/categories/semi-prepared-potatoes.png',
  'sauces-condiments': '/images/categories/sauces-condiments.png',
  'sausages-deli-meats': '/images/categories/sausages-deli-meats.png',

  // Legacy & alias slugs
  'pickles-condiments': '/images/categories/pickles.png',
  sauces: '/images/categories/sauces-condiments.png',
  'sausage-hotdog': '/images/categories/sausages-deli-meats.png',
  'sausages-hotdogs': '/images/categories/sausages-deli-meats.png',
  'sausages-coldcuts': '/images/categories/sausages-deli-meats.png',
  'ham-coldcuts': '/images/categories/sausages-deli-meats.png',
  'cold-cuts-deli': '/images/categories/sausages-deli-meats.png',
  'turkey-ham': '/images/categories/sausages-deli-meats.png',
  'beef-ham': '/images/categories/sausages-deli-meats.png',
  'dairy-cheese': '/images/categories/cheese.png',
  dairy: '/images/categories/cheese.png',
};

const categoryFallbackIconMap: Record<string, LucideIcon> = {
  burgers: Beef,
  burger: Beef,
  berger: Beef,
  bergers: Beef,
  hamburger: Beef,
  hamburgers: Beef,
  'sausages-deli-meats': Flame,
  'sausages-hotdogs': Flame,
  'sausage-hotdog': Flame,
  'sausages-coldcuts': Flame,
  'turkey-ham': Drumstick,
  'cold-cuts-deli': UtensilsCrossed,
  'ham-coldcuts': UtensilsCrossed,
  'beef-ham': Beef,
  pickles: Apple,
  'pickles-condiments': Apple,
  'pickled-vegetables': Apple,
  olives: Apple,
  'tomato-paste': Salad,
  sauces: Salad,
  'sauces-condiments': Salad,
  'sandwich-bread': Sandwich,
  bread: Sandwich,
  'chips-snacks': Cookie,
  'snacks-chips': Cookie,
  'semi-prepared-potatoes': Cookie,
  corn: Package,
  'canned-goods': Package,
  'canned-food': Package,
  cheese: Milk,
  'dairy-cheese': Milk,
  dairy: Milk,
};

export function getCategoryVisual(slug?: string): CategoryVisual {
  const normalized = slug?.trim().toLowerCase() || '';
  return {
    imageSrc: normalized ? categoryImageMap[normalized] : undefined,
    fallbackIcon: (normalized && categoryFallbackIconMap[normalized]) || Layers,
  };
}
