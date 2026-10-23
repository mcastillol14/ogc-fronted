import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { ErrorState, LoadingState } from '../../components/common/AsyncBoundary';
import ProductDetailView from '../../components/products/ProductDetailView';
import { productApi } from '../../services/api/productApi';

export default function ProductDetailPage() {
  const { productId } = useParams();
  const [product, setProduct] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function loadProduct() {
      setIsLoading(true);
      setError(null);

      try {
        const [selectedProduct, catalog] = await Promise.all([
          productApi.getProduct(productId),
          productApi.listProducts(),
        ]);

        setProduct(selectedProduct);
        setRelatedProducts(
          catalog
            .filter((item) => item.id !== selectedProduct.id && item.category === selectedProduct.category)
            .slice(0, 4),
        );
      } catch (requestError) {
        setError(requestError);
      } finally {
        setIsLoading(false);
      }
    }

    loadProduct();
  }, [productId]);

  if (isLoading) {
    return <LoadingState title="Consultando detalle del producto..." />;
  }

  if (error || !product) {
    return <ErrorState title="No pudimos cargar este producto" message={error?.message || 'Producto no encontrado.'} />;
  }

  return <ProductDetailView product={product} relatedProducts={relatedProducts} />;
}