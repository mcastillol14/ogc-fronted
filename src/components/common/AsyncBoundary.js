export function LoadingState({ title = 'Cargando experiencia premium...' }) {
  return (
    <div className="status-panel">
      <div className="status-spinner" />
      <h2>{title}</h2>
      <p>Estamos consultando la API para renderizar la vista con datos reales.</p>
    </div>
  );
}

export function ErrorState({ title = 'No se pudo cargar la vista', message, action }) {
  return (
    <div className="status-panel status-panel--error">
      <h2>{title}</h2>
      <p>{message || 'La API no respondió como esperábamos. Revisa el backend o vuelve a intentarlo.'}</p>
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