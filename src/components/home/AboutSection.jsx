const VALUE_CARDS = [
  {
    title: 'Flores con THC y CBD visibles',
    description: 'Cada producto indica sus porcentajes reales de THC y CBD para que compres sabiendo lo que llevas.',
    image: '/products/og-kush.png',
  },
  {
    title: 'Extractos y comestibles',
    description: 'Live resin, shatter, gummies y brownies: formatos premium para cada momento y cada forma de consumo.',
    image: '/products/live-resin.png',
  },
  {
    title: 'Accesorios y papel',
    description: 'Grinders y papel de liar de calidad para completar tu selección de tienda.',
    image: '/products/grinder.png',
  },
  {
    title: 'Pago seguro en Shopify',
    description: 'Finalizas la compra en el checkout de Shopify, con tu carrito siempre al día y el stock real de cada producto.',
    image: '/products/gelato.png',
  },
];

export default function AboutSection() {
  return (
    <section className="content-section">
      <div className="section-heading">
        <p className="eyebrow">Por qué elegirnos</p>
        <h2>Productos de cannabis con calidad y origen claros</h2>
      </div>

      <div className="value-grid">
        {VALUE_CARDS.map((card) => (
          <article className="value-card" key={card.title}>
            <img className="value-card__photo" src={card.image} alt="" loading="lazy" />
            <h3>{card.title}</h3>
            <p>{card.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}