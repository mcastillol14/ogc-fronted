const ACCENTS = ['gold', 'violet', 'amber', 'emerald', 'slate'];

// Color de acento estable por categoría (las categorías vienen de Shopify
// productType, así que no hay una lista fija que mapear a mano).
export function getCategoryAccent(category = '') {
  if (!category) {
    return ACCENTS[0];
  }

  let hash = 0;
  for (let i = 0; i < category.length; i += 1) {
    hash = (hash * 31 + category.charCodeAt(i)) % ACCENTS.length;
  }

  return ACCENTS[hash];
}
