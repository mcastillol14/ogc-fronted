import { useState } from 'react';
import { EmptyState, LoadingState } from '../../components/common/AsyncBoundary';
import CustomersPanel from '../../components/admin/CustomersPanel';
import StockPanel from '../../components/admin/StockPanel';
import { useAuth } from '../../hooks/useAuth';

const TABS = [
  { id: 'stock', label: 'Stock' },
  { id: 'customers', label: 'Clientes' },
];

export default function AdminPage() {
  const { isAuthenticated, isBootstrapping, openAuthModal, session } = useAuth();
  const [activeTab, setActiveTab] = useState('stock');

  if (isBootstrapping) {
    return <LoadingState title="Validando sesión..." />;
  }

  if (!isAuthenticated) {
    return (
      <EmptyState
        title="Necesitas iniciar sesión"
        message="Esta sección es solo para administradores de la tienda."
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
        <p>Stock, clientes y permisos de administrador.</p>
      </section>

      <div className="auth-tabs admin-tabs">
        {TABS.map((tab) => (
          <button key={tab.id} className={activeTab === tab.id ? 'is-active' : ''} onClick={() => setActiveTab(tab.id)}>
            {tab.label}
          </button>
        ))}
      </div>

      {activeTab === 'stock' && <StockPanel />}
      {activeTab === 'customers' && <CustomersPanel />}
    </div>
  );
}
