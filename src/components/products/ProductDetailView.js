import { ArrowLeft, BadgePercent, CalendarDays, Leaf, Package2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { formatCurrency, formatDate, formatPercent } from '../../utils/formatters';
import ProductCard from './ProductCard';

export default function ProductDetailView({ product, relatedProducts }) {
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
          <span className="product-badge">{product.badge}</span>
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
                <span>Stock calculado</span>
                <strong>{product.stock.toFixed(2)} kg</strong>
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