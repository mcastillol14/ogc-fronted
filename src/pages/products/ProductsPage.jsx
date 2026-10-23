import { Search } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { EmptyState, ErrorState, LoadingState } from '../../components/common/AsyncBoundary';
import ProductCard from '../../components/products/ProductCard';
import { productApi } from '../../services/api/productApi';

export default function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('Todos');
  const [query, setQuery] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function loadProducts() {
      setIsLoading(true);
      setError(null);

      try {
        const nextProducts = await productApi.listProducts();
        setProducts(nextProducts);
      } catch (requestError) {
        setError(requestError);
      } finally {
        setIsLoading(false);
      }
    }

    loadProducts();
  }, []);

  const categories = useMemo(() => {
    const unique = new Set(products.map((product) => product.category).filter(Boolean));
    return Array.from(unique).sort();
  }, [products]);

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesCategory = selectedCategory === 'Todos' || product.category === selectedCategory;
      const normalizedQuery = query.trim().toLowerCase();
      const matchesQuery =
        !normalizedQuery ||
        product.name.toLowerCase().includes(normalizedQuery) ||
        product.description.toLowerCase().includes(normalizedQuery);

      return matchesCategory && matchesQuery;
    });
  }, [products, query, selectedCategory]);

  if (isLoading) {
    return <LoadingState title="Cargando catálogo..." />;
  }

  if (error) {
    return <ErrorState message={error.message} />;
  }

  return (
    <div className="page-stack">
      <section className="catalog-hero surface-card">
        <p className="eyebrow">Catálogo exclusivo</p>
        <h1>Nuestra selección premium</h1>
        <p>Filtra por categoría o busca por nombre para encontrar justo lo que necesitas.</p>
      </section>

      <section className="filters-panel">
        <label className="search-field">
          <Search size={16} />
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Buscar productos..." />
        </label>

        <div className="category-row">
          {['Todos', ...categories].map((category) => (
            <button
              key={category}
              className={`category-pill${selectedCategory === category ? ' is-active' : ''}`}
              onClick={() => setSelectedCategory(category)}
              type="button"
            >
              {category}
            </button>
          ))}
        </div>
      </section>

      {filteredProducts.length === 0 ? (
        <EmptyState
          title="No hay productos para esos filtros"
          message="Prueba con otra categoría o cambia el término de búsqueda."
        />
      ) : (
        <section className="product-grid">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </section>
      )}
    </div>
  );
}