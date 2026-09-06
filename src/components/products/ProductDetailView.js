import { ArrowLeft, BadgePercent, CalendarDays, Leaf, Minus, Package2, Plus } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../../hooks/useCart';
import { formatCurrency, formatDate, formatPercent, formatStock } from '../../utils/formatters';
import ProductCard from './ProductCard';

export default function ProductDetailView({ product, relatedProducts }) {
  const { addItem } = useCart();
  const [quantity, setQuantity] = useState(1);

  function handleAddToCart() {
    addItem(product, quantity);
    setQuantity(1);
  }

  return (
    <div className="detail-page">
      <div className="detail-page__breadcrumbs">
        <Link to="/productos" className="text-link text-link--muted">
          <ArrowLeft size={16} />
          Volver al catálogo
        </Link>
      </div>

      <section className="detail-hero">
        <div className="detail-hero__media">
          <img src={product.image} alt={product.name} />
        </div>

        <div className="detail-hero__content surface-card">
          <div className="detail-headline">
            <span className="category-chip">{product.category}</span>
            <h1>{product.name}</h1>
            <p>{product.description}</p>
          </div>

          <div className="price-line">
            <strong>{formatCurrency(product.price)}</strong>
            <span>{product.weight}</span>
          </div>

          {product.inStock ? (
            <div className="detail-add-to-cart">
              <div className="qty-stepper">
                <button
                  type="button"
                  onClick={() => setQuantity((current) => Math.max(1, current - 1))}
                  aria-label="Quitar una unidad"
                >
                  <Minus size={14} />
                </button>
                <span>{quantity}</span>
                <button type="button" onClick={() => setQuantity((current) => current + 1)} aria-label="Añadir una unidad">
                  <Plus size={14} />
                </button>
              </div>
              <button className="button button--primary" type="button" onClick={handleAddToCart}>
                Añadir al carrito
              </button>
            </div>
          ) : (
            <div className="detail-add-to-cart">
              <span className="stock-pill">Agotado</span>
            </div>
          )}

          <div className="detail-grid">
            <article className="detail-metric">
              <Leaf size={18} />
              <div>
                <span>THC</span>
                <strong>{formatPercent(product.thcPercentage)}</strong>
              </div>
            </article>
            <article className="detail-metric">
              <Leaf size={18} />
              <div>
                <span>CBD</span>
                <strong>{formatPercent(product.cbdPercentage)}</strong>
              </div>
            </article>
            <article className="detail-metric">
              <Package2 size={18} />
              <div>
                <span>Stock disponible</span>
                <strong>{formatStock(product.stock, product.stockUnit, 2)}</strong>
              </div>
            </article>
            <article className="detail-metric">
              <BadgePercent size={18} />
              <div>
                <span>Delta HC</span>
                <strong>{formatPercent(product.deltaHcPercentage)}</strong>
              </div>
            </article>
          </div>

          <div className="detail-timeline">
            <div>
              <CalendarDays size={16} />
              <span>Creado: {formatDate(product.createdAt)}</span>
            </div>
            <div>
              <CalendarDays size={16} />
              <span>Actualizado: {formatDate(product.updatedAt)}</span>
            </div>
          </div>
        </div>
      </section>

      <section className="content-section">
        <div className="section-heading">
          <p className="eyebrow">También te puede interesar</p>
          <h2>Más productos del mismo universo OG</h2>
        </div>
        <div className="product-grid">
          {relatedProducts.map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
        </div>
      </section>
    </div>
  );
}