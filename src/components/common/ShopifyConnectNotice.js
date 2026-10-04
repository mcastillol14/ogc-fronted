import { ShieldCheck } from 'lucide-react';
import { APP_CONFIG } from '../../constants/appConfig';

/** Backend responde 424 mientras la app de Shopify no esté instalada en la tienda. */
export function isShopifyNotConnected(error) {
  return error?.status === 424;
}

export default function ShopifyConnectNotice() {
  return (
    <div className="surface-card table-card connect-notice">
      <ShieldCheck size={28} />
      <h3>Conecta la tienda Shopify</h3>
      <p className="muted-copy">
        Para ver el stock, las ventas y el dashboard hay que autorizar la app en Shopify una sola vez. Entra con la
        cuenta de administrador de la tienda y continúa.
      </p>
      <a className="button button--primary" href={`${APP_CONFIG.apiBaseUrl}/shopify/install`}>
        Conectar con Shopify
      </a>
    </div>
  );
}
