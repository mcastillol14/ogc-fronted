import { useEffect, useState } from 'react';
import { useAuth } from '../../hooks/useAuth';
import { customerApi } from '../../services/api/customerApi';
import { formatRole } from '../../utils/formatters';
import { LoadingState } from '../common/AsyncBoundary';

export default function CustomersPanel() {
  const { token } = useAuth();
  const [customers, setCustomers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [pendingId, setPendingId] = useState(null);

  useEffect(() => {
    customerApi
      .listCustomers(token)
      .then(setCustomers)
      .catch((requestError) => setError(requestError))
      .finally(() => setIsLoading(false));
  }, [token]);

  async function toggleAdmin(customer) {
    const nextRole = customer.role === 'ADMIN' ? 'CUSTOMER' : 'ADMIN';
    setPendingId(customer.id);
    try {
      const updated = await customerApi.changeRole(customer.id, nextRole, token);
      setCustomers((current) => current.map((item) => (item.id === updated.id ? updated : item)));
    } catch (requestError) {
      setError(requestError);
    } finally {
      setPendingId(null);
    }
  }

  if (isLoading) {
    return <LoadingState title="Cargando clientes..." />;
  }

  if (error) {
    return <p className="muted-copy">No pudimos cargar los clientes: {error.message}</p>;
  }

  return (
    <article className="surface-card table-card">
      <h3>Clientes</h3>
      <div className="table-shell">
        <table>
          <thead>
            <tr>
              <th>Nombre</th>
              <th>Email</th>
              <th>Rol</th>
              <th>Admin</th>
            </tr>
          </thead>
          <tbody>
            {customers.map((customer) => (
              <tr key={customer.id}>
                <td>{`${customer.name} ${customer.lastName}`}</td>
                <td>{customer.email}</td>
                <td>{formatRole(customer.role)}</td>
                <td>
                  <button
                    className="button button--ghost"
                    type="button"
                    disabled={pendingId === customer.id}
                    onClick={() => toggleAdmin(customer)}
                  >
                    {customer.role === 'ADMIN' ? 'Quitar admin' : 'Marcar como admin'}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </article>
  );
}
