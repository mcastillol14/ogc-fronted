import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <div className="status-panel">
      <h2>Ruta no encontrada</h2>
      <p>La sección que buscas no existe en el frontend principal.</p>
      <Link className="button button--primary" to="/">
        Volver al inicio
      </Link>
    </div>
  );
}