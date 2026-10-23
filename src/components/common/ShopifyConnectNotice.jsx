import { ShieldCheck } from 'lucide-react';

/** Backend responde 424 mientras la app no esté instalada en la tienda de Shopify. */
export function isShopifyNotConnected(error) {
  return error?.status === 424;
}

export default function ShopifyConnectNotice() {
  return (
    <div className="surface-card table-card connect-notice">
      <ShieldCheck size={28} />
      <h3>Datos de Shopify no disponibles todavía</h3>
      <p className="muted-copy">
        La app de la tienda aún no está instalada en Shopify. Cuando lo esté, el stock, las ventas y el dashboard se
        cargarán automáticamente.
      </p>
    </div>
  );
}
