import { useEffect, useMemo, useState } from 'react';
import { EmptyState, ErrorState, LoadingState } from '../../components/common/AsyncBoundary';
import SalesDashboard from '../../components/dashboard/SalesDashboard';
import { useAuth } from '../../hooks/useAuth';
import { salesApi } from '../../services/api/salesApi';

function buildSalesSummary(sales) {
  const totalAmount = sales.reduce((accumulator, sale) => accumulator + Number(sale.totalAmount || 0), 0);
  const averageTicket = sales.length ? totalAmount / sales.length : 0;

  const monthlyIndex = sales.reduce((accumulator, sale) => {
    const date = new Date(sale.saleDate);
    const label = new Intl.DateTimeFormat('es-ES', { month: 'short' }).format(date);

    if (!accumulator[label]) {
      accumulator[label] = { label, amount: 0, count: 0 };
    }

    accumulator[label].amount += Number(sale.totalAmount || 0);
    accumulator[label].count += 1;

    return accumulator;
  }, {});

  const customerIndex = sales.reduce((accumulator, sale) => {
    const customerName = sale.customerName || `Cliente ${sale.customerId}`;

    if (!accumulator[customerName]) {
      accumulator[customerName] = { name: customerName, amount: 0 };
    }

    accumulator[customerName].amount += Number(sale.totalAmount || 0);
    return accumulator;
  }, {});

  return {
    totalSales: sales.length,
    totalAmount,
    averageTicket,
    monthlySales: Object.values(monthlyIndex),
    customerDistribution: Object.values(customerIndex).slice(0, 5),
    recentSales: [...sales].sort((left, right) => new Date(right.saleDate) - new Date(left.saleDate)).slice(0, 8),
  };
}

export default function DashboardPage() {
  const { isAuthenticated, openAuthModal, session, token } = useAuth();
  const [sales, setSales] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function loadSales() {
      if (!isAuthenticated) {
        setIsLoading(false);
        return;
      }

      setIsLoading(true);
      setError(null);

      try {
        const nextSales = await salesApi.listSales(token);
        setSales(Array.isArray(nextSales) ? nextSales : []);
      } catch (requestError) {
        setError(requestError);
      } finally {
        setIsLoading(false);
      }
    }

    loadSales();
  }, [isAuthenticated, token]);

  const summary = useMemo(() => buildSalesSummary(sales), [sales]);

  if (!isAuthenticated) {
    return (
      <EmptyState
        title="Dashboard protegido"
        message="La API requiere JWT para consultar ventas. Inicia sesión para intentar consumir /api/sales con tu rol actual."
        action={
          <button className="button button--primary" type="button" onClick={() => openAuthModal('login')}>
            Abrir acceso
          </button>
        }
      />
    );
  }

  if (isLoading) {
    return <LoadingState title="Consultando ventas desde /api/sales..." />;
  }

  if (error?.status === 403 && session?.role === 'CUSTOMER') {
    return (
      <EmptyState
        title="Tu rol no expone listado de ventas"
        message="La documentación de la API permite GET /api/sales solo para ADMIN y VENDOR. El dashboard queda preparado para activarse en cuanto exista un endpoint de listado para CUSTOMER."
      />
    );
  }

  if (error) {
    return <ErrorState title="No pudimos cargar el dashboard" message={error.message} />;
  }

  if (!sales.length) {
    return <EmptyState title="Sin ventas disponibles" message="La API respondió correctamente, pero todavía no hay ventas para representar." />;
  }

  return (
    <div className="page-stack">
      <section className="section-heading section-heading--page">
        <p className="eyebrow">Analítica</p>
        <h1>Dashboard profesional</h1>
        <p>El diseño premium ahora vive sobre datos reales de ventas.</p>
      </section>
      <SalesDashboard summary={summary} />
    </div>
  );
}