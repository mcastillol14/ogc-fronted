import { Leaf, Plus, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import { getCategoryAccent } from '../../constants/catalog';
import { useCart } from '../../hooks/useCart';
import { formatCurrency, formatPercent, formatStock } from '../../utils/formatters';

export default function ProductCard({ product }) {
  const accent = getCategoryAccent(product.category);
  const { addItem } = useCart();

  function handleAddToCart(event) {
    event.preventDefault();
    event.stopPropagation();
    addItem(product);
  }

  return (
    <Link className={`product-card product-card--${accent}`} to={`/productos/${product.id}`}>
      <div className="product-card__media">
        <img src={product.image} alt={product.name} />
        {!product.inStock && <span className="product-stock-overlay">Sin stock</span>}
        {product.inStock && (
          <button
            className="icon-button product-card__add"
            type="button"
            onClick={handleAddToCart}
            aria-label={`Añadir ${product.name} al carrito`}
          >
            <Plus size={16} />
          </button>
        )}
      </div>

      <div className="product-card__body">
        <div className="product-card__meta">
          <span className="category-chip">{product.category}</span>
          <span className="rating-chip">
            <Star size={12} />
            {formatStock(product.stock, product.stockUnit)}
          </span>
        </div>

        <h3>{product.name}</h3>
        <p>{product.description}</p>

        <div className="compound-row">
          <span>
            <Leaf size={12} />
            THC {formatPercent(product.thcPercentage)}
          </span>
          <span>
            <Leaf size={12} />
            CBD {formatPercent(product.cbdPercentage)}
          </span>
        </div>

        <div className="product-card__footer">
          <div>
            <strong>{formatCurrency(product.price)}</strong>
            <small>{product.weight}</small>
          </div>
          <span className={`stock-pill${product.inStock ? ' is-available' : ''}`}>
            {product.inStock ? 'Disponible' : 'Agotado'}
          </span>
        </div>
      </div>
    </Link>
  );
}