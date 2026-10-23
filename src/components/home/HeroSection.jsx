import { ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function HeroSection() {
  const navigate = useNavigate();

  return (
    <section className="hero-panel">
      <div className="hero-panel__visuals" aria-hidden="true">
        <div className="hero-glow hero-glow--gold" />
        <div className="hero-glow hero-glow--violet" />
        <div className="hero-leaf hero-leaf--left">
          <img src="/leaf.png" alt="" />
        </div>
        <div className="hero-leaf hero-leaf--right">
          <img src="/leaf.png" alt="" />
        </div>
      </div>

      <div className="hero-panel__content">
        <div className="hero-logo">
          <img src="/logo.png" alt="OG Canna" />
        </div>
        <p className="eyebrow">Bienvenido a</p>
        <h1>
          OG <span>Canna</span>
        </h1>
        <p className="hero-copy">
          Selección premium de flores, extractos y comestibles, curada para quienes buscan calidad certificada en
          cada compra.
        </p>
        <div className="hero-actions">
          <button className="button button--primary button--hero" type="button" onClick={() => navigate('/productos')}>
            Ver catálogo
            <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </section>
  );
}