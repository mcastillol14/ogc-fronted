import { useEffect, useState } from 'react';
import { useAuth } from '../../hooks/useAuth';
import { productApi } from '../../services/api/productApi';
import { formatCurrency, formatStock } from '../../utils/formatters';
import { LoadingState } from '../common/AsyncBoundary';
import ShopifyConnectNotice, { isShopifyNotConnected } from '../common/ShopifyConnectNotice';

export default function StockPanel() {
  const { token } = useAuth();
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function loadStock() {
      setIsLoading(true);
      setError(null);
      try {
        const productsData = await productApi.listAllProductsForAdmin(token);
        setProducts(productsData);
      } catch (requestError) {
        setError(requestError);
      } finally {
        setIsLoading(false);
      }
    }

    loadStock();
  }, [token]);

  if (isLoading) {
    return <LoadingState title="Cargando stock..." />;
  }

  if (error) {
    return isShopifyNotConnected(error) ? (
      <ShopifyConnectNotice />
    ) : (
      <p className="muted-copy">No pudimos cargar el stock: {error.message}</p>
    );
  }

  return (
    <div className="admin-panel-grid admin-panel-grid--single">
      <article className="surface-card table-card">
        <h3>Stock por producto</h3>
        <div className="table-shell">
          <table>
            <thead>
              <tr>
                <th>Producto</th>
                <th>Categoría</th>
                <th>Precio</th>
                <th>Stock</th>
                <th>Estado</th>
              </tr>
            </thead>
            <tbody>
              {products.map((product) => (
                <tr key={product.id}>
                  <td>{product.name}</td>
                  <td>{product.category}</td>
                  <td>{formatCurrency(product.price)}</td>
                  <td>{formatStock(product.stock, product.stockUnit, 3)}</td>
                  <td>
                    <span className={`stock-pill${product.inStock ? ' is-available' : ''}`}>
                      {!product.active ? 'Inactivo' : product.inStock ? 'Disponible' : 'Agotado'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </article>
    </div>
  );
}
