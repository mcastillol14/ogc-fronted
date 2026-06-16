import { Leaf, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import { getCategoryAccent } from '../../constants/catalog';
import { formatCurrency, formatPercent } from '../../utils/formatters';

export default function ProductCard({ product }) {
  const accent = getCategoryAccent(product.category);

  return (
    <Link className={`product-card product-card--${accent}`} to={`/productos/${product.id}`}>
      <div className="product-card__media">
        <img src={product.image} alt={product.name} />
        <span className="product-badge">{product.badge}</span>
        {!product.inStock && <span className="product-stock-overlay">Sin stock</span>}
      </div>

      <div className="product-card__body">
        <div className="product-card__meta">
          <span className="category-chip">{product.category}</span>
          <span className="rating-chip">
            <Star size={12} />
            {product.stock.toFixed(1)} kg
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