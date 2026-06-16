const PRODUCT_VISUAL_MAP = {
  'og kush': {
    category: 'Flores',
    image: '/products/og-kush.png',
    badge: 'Best Seller',
    weight: '3.5 g',
  },
  'purple haze': {
    category: 'Flores',
    image: '/products/purple-haze.png',
    badge: 'Nuevo',
    weight: '3.5 g',
  },
  'blue dream': {
    category: 'Flores',
    image: '/products/blue-dream.png',
    badge: 'Fresh Drop',
    weight: '3.5 g',
  },
  'gelato': {
    category: 'Flores',
    image: '/products/gelato.png',
    badge: 'Top Shelf',
    weight: '3.5 g',
  },
  'live resin': {
    category: 'Extractos',
    image: '/products/live-resin.png',
    badge: 'Premium',
    weight: '1 g',
  },
  shatter: {
    category: 'Extractos',
    image: '/products/shatter.png',
    badge: 'Crystal',
    weight: '1 g',
  },
  wax: {
    category: 'Extractos',
    image: '/products/wax.png',
    badge: 'Sin Stock',
    weight: '1 g',
  },
  brownie: {
    category: 'Comestibles',
    image: '/products/brownie.png',
    badge: 'Popular',
    weight: '1 ud',
  },
  gummies: {
    category: 'Comestibles',
    image: '/products/gummies.png',
    badge: 'Calm',
    weight: '10 unid',
  },
  crema: {
    category: 'Topicos',
    image: '/products/cream.png',
    badge: 'CBD',
    weight: '100 ml',
  },
  grinder: {
    category: 'Accesorios',
    image: '/products/grinder.png',
    badge: 'OG Tools',
    weight: '62 mm',
  },
  papel: {
    category: 'Accesorios',
    image: '/products/raw-papers.png',
    badge: 'Classic',
    weight: '50 hojas',
  },
};

function normalize(value = '') {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

export function resolveProductVisual(productName) {
  const normalizedName = normalize(productName);

  const matchedKey = Object.keys(PRODUCT_VISUAL_MAP).find((key) => normalizedName.includes(key));

  return (
    PRODUCT_VISUAL_MAP[matchedKey] || {
      category: 'Flores',
      image: '/products/og-kush.png',
      badge: 'OG Selection',
      weight: '3.5 g',
    }
  );
}

export function getCategoryAccent(category) {
  switch (category) {
    case 'Flores':
      return 'gold';
    case 'Extractos':
      return 'violet';
    case 'Comestibles':
      return 'amber';
    case 'Topicos':
      return 'emerald';
    case 'Accesorios':
      return 'slate';
    default:
      return 'gold';
  }
}