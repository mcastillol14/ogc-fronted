import { EmptyState, LoadingState } from '../../components/common/AsyncBoundary';
import StockPanel from '../../components/admin/StockPanel';
import { useAuth } from '../../hooks/useAuth';

export default function AdminPage() {
  const { isAuthenticated, isBootstrapping, openAuthModal, session } = useAuth();

  if (isBootstrapping) {
    return <LoadingState title="Validando sesión..." />;
  }

  if (!isAuthenticated) {
    return (
      <EmptyState
        title="Necesitas iniciar sesión"
        message="Esta sección es solo para el equipo de administración de la tienda."
        action={
          <button className="button button--primary" type="button" onClick={() => openAuthModal('login')}>
            Abrir acceso
          </button>
        }
      />
    );
  }

  if (session?.role !== 'ADMIN') {
    return (
      <EmptyState
        title="Sección no disponible para tu cuenta"
        message="El panel de administración es solo para cuentas con rol de administrador."
      />
    );
  }

  return (
    <div className="page-stack">
      <section className="section-heading section-heading--page">
        <p className="eyebrow">Gestión de tienda</p>
        <h1>Panel de administración</h1>
        <p>Stock del catálogo, directo desde Shopify.</p>
      </section>

      <StockPanel />
    </div>
  );
}
