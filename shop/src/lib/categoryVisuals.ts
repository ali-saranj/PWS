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

const CATEGORY_IMAGE_VERSION = '2';
const catImg = (file: string) => `/images/categories/${file}?v=${CATEGORY_IMAGE_VERSION}`;

const categoryImageMap: Record<string, string> = {
  // PWS categories
  burgers: catImg('burgers.png'),
  burger: catImg('burgers.png'),
  berger: catImg('burgers.png'),
  bergers: catImg('burgers.png'),
  hamburger: catImg('burgers.png'),
  hamburgers: catImg('burgers.png'),
  pickles: catImg('pickles.png'),
  'pickled-vegetables': catImg('pickled-vegetables.png'),
  olives: catImg('olives.png'),
  'tomato-paste': catImg('tomato-paste.png'),
  cheese: catImg('cheese.png'),
  corn: catImg('corn.png'),
  'semi-prepared-potatoes': catImg('semi-prepared-potatoes.png'),
  'sauces-condiments': catImg('sauces-condiments.png'),
  'sausages-deli-meats': catImg('sausages-deli-meats.png'),

  // Legacy & alias slugs
  'pickles-condiments': catImg('pickles.png'),
  sauces: catImg('sauces-condiments.png'),
  'sausage-hotdog': catImg('sausages-deli-meats.png'),
  'sausages-hotdogs': catImg('sausages-deli-meats.png'),
  'sausages-coldcuts': catImg('sausages-deli-meats.png'),
  'ham-coldcuts': catImg('sausages-deli-meats.png'),
  'cold-cuts-deli': catImg('sausages-deli-meats.png'),
  'turkey-ham': catImg('sausages-deli-meats.png'),
  'beef-ham': catImg('sausages-deli-meats.png'),
  'dairy-cheese': catImg('cheese.png'),
  dairy: catImg('cheese.png'),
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
