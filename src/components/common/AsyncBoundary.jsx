export function LoadingState({ title = 'Cargando experiencia premium...' }) {
  return (
    <div className="status-panel">
      <div className="status-spinner" />
      <h2>{title}</h2>
      <p>Estamos preparando esta sección para ti.</p>
    </div>
  );
}

export function ErrorState({ title = 'No se pudo cargar la vista', message, action }) {
  return (
    <div className="status-panel status-panel--error">
      <h2>{title}</h2>
      <p>{message || 'Algo no salió como esperábamos. Vuelve a intentarlo en unos segundos.'}</p>
      {action}
    </div>
  );
}

export function EmptyState({ title, message, action }) {
  return (
    <div className="status-panel">
      <h2>{title}</h2>
      <p>{message}</p>
      {action}
    </div>
  );
}