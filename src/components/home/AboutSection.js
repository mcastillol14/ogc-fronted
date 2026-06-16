const VALUE_CARDS = [
  {
    title: 'Selección premium',
    description:
      'Cada producto mostrado en el catálogo usa el look premium del diseño de referencia, pero ahora consulta el backend real.',
  },
  {
    title: 'Autenticación JWT',
    description:
      'El flujo de acceso consume registro, verificación, login y recuperación de contraseña con los contratos descritos en la API.',
  },
  {
    title: 'Arquitectura limpia',
    description:
      'La app queda separada por páginas, componentes, servicios, store, hooks y utilidades para que puedas escalarla sin mezclar capas.',
  },
  {
    title: 'Preparada para crecer',
    description:
      'Productos, perfil y dashboard ya están conectados a la base de endpoints disponible, con estados de carga, error y vacío.',
  },
];

export default function AboutSection() {
  return (
    <section className="content-section">
      <div className="section-heading">
        <p className="eyebrow">Arquitectura y experiencia</p>
        <h2>Una base visual sólida para consumir la API OGC</h2>
      </div>

      <div className="value-grid">
        {VALUE_CARDS.map((card) => (
          <article className="value-card" key={card.title}>
            <span className="value-card__icon" />
            <h3>{card.title}</h3>
            <p>{card.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}