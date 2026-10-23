import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <div className="status-panel">
      <h2>Ruta no encontrada</h2>
      <p>La página que buscas no existe.</p>
      <Link className="button button--primary" to="/">
        Volver al inicio
      </Link>
    </div>
  );
}