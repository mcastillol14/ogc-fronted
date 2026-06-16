import { resolveProductVisual } from '../../constants/catalog';
import { apiRequest } from '../http/httpClient';

const CATALOG_CACHE_KEY = 'ogc-products-catalog-v1';

let catalogCache = null;
let catalogInFlightPromise = null;

function mapProduct(product) {
  const visual = resolveProductVisual(product?.name);

  return {
    id: product.id,
    name: product.name,
    description: product.description || 'Producto premium OG Canna.',
    price: Number(product.price || 0),
    cbdPercentage: Number(product.cbdPercentage || 0),
    thcPercentage: Number(product.thcPercentage || 0),
    ohTenPercentage: Number(product.ohTenPercentage || 0),
    msPercentage: Number(product.msPercentage || 0),
    nano10Percentage: Number(product.nano10Percentage || 0),
    deltaHcPercentage: Number(product.deltaHcPercentage || 0),
    stock: Number(product.stock || 0),
    inStock: Number(product.stock || 0) > 0 && product.active !== false,
    active: product.active !== false,
    category: visual.category,
    image: visual.image,
    badge: visual.badge,
    weight: visual.weight,
    createdAt: product.createdAt,
    updatedAt: product.updatedAt,
  };
}

function readCachedCatalogFromSession() {
  if (typeof window === 'undefined') {
    return null;
  }

  try {
    const raw = window.sessionStorage.getItem(CATALOG_CACHE_KEY);

    if (!raw) {
      return null;
    }

    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : null;
  } catch (error) {
    return null;
  }
}

function writeCachedCatalogToSession(catalog) {
  if (typeof window === 'undefined') {
    return;
  }

  try {
    window.sessionStorage.setItem(CATALOG_CACHE_KEY, JSON.stringify(catalog));
  } catch (error) {
    // Ignore quota/security errors in private mode or restricted contexts.
  }
}

function findInCatalogById(productId) {
  if (!catalogCache) {
    return null;
  }

  const normalizedId = Number(productId);
  return catalogCache.find((item) => Number(item.id) === normalizedId) || null;
}

export const productApi = {
  async listProducts() {
    if (catalogCache) {
      return catalogCache;
    }

    const sessionCachedCatalog = readCachedCatalogFromSession();

    if (sessionCachedCatalog) {
      catalogCache = sessionCachedCatalog;
      return catalogCache;
    }

    if (catalogInFlightPromise) {
      return catalogInFlightPromise;
    }

    catalogInFlightPromise = apiRequest('/api/products')
      .then((products) => {
        catalogCache = Array.isArray(products) ? products.map(mapProduct) : [];
        writeCachedCatalogToSession(catalogCache);
        return catalogCache;
      })
      .finally(() => {
        catalogInFlightPromise = null;
      });

    return catalogInFlightPromise;
  },

  async getProduct(productId) {
    const catalogProduct = findInCatalogById(productId);

    if (catalogProduct) {
      return catalogProduct;
    }

    const product = await apiRequest(`/api/products/${productId}`);
    return mapProduct(product);
  },

  preloadProducts() {
    return this.listProducts();
  },

  clearCatalogCache() {
    catalogCache = null;
    catalogInFlightPromise = null;

    if (typeof window !== 'undefined') {
      window.sessionStorage.removeItem(CATALOG_CACHE_KEY);
    }
  },
};