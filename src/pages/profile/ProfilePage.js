import { Mail, MapPin, Phone, ShieldCheck, UserRound } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { formatRole } from '../../utils/formatters';
import { EmptyState, LoadingState } from '../../components/common/AsyncBoundary';

export default function ProfilePage() {
  const { isAuthenticated, isBootstrapping, openAuthModal, profile, session } = useAuth();

  if (isBootstrapping) {
    return <LoadingState title="Validando sesión..." />;
  }

  if (!isAuthenticated) {
    return (
      <EmptyState
        title="Necesitas iniciar sesión"
        message="La API protege el perfil con JWT. Abre el modal e inicia sesión para cargar tus datos reales."
        action={
          <button className="button button--primary" type="button" onClick={() => openAuthModal('login')}>
            Abrir acceso
          </button>
        }
      />
    );
  }

  return (
    <div className="page-stack">
      <section className="section-heading section-heading--page">
        <p className="eyebrow">Cuenta</p>
        <h1>Mi perfil</h1>
        <p>Vista alineada con el diseño premium y enlazada al token JWT activo.</p>
      </section>

      <section className="profile-layout">
        <article className="surface-card profile-summary">
          <div className="brand-mark brand-mark--profile">
            {profile?.avatarUrl ? <img src={profile.avatarUrl} alt={profile.name} /> : <img src="/placeholder-user.jpg" alt="Avatar" />}
          </div>
          <h2>{profile?.name || session?.username || 'Usuario OGC'}</h2>
          <p>{profile?.email || 'Email protegido por el backend'}</p>
          <span className="session-chip">
            <ShieldCheck size={14} />
            {formatRole(profile?.role || session?.role)}
          </span>
        </article>

        <article className="surface-card profile-details">
          <div className="detail-metric detail-metric--row">
            <UserRound size={18} />
            <div>
              <span>Nombre completo</span>
              <strong>{`${profile?.name || session?.username || 'Sin nombre'} ${profile?.lastName || ''}`.trim()}</strong>
            </div>
          </div>
          <div className="detail-metric detail-metric--row">
            <Mail size={18} />
            <div>
              <span>Correo electrónico</span>
              <strong>{profile?.email || 'No disponible'}</strong>
            </div>
          </div>
          <div className="detail-metric detail-metric--row">
            <Phone size={18} />
            <div>
              <span>Teléfono</span>
              <strong>{profile?.phoneNumber || 'No disponible'}</strong>
            </div>
          </div>
          <div className="detail-metric detail-metric--row">
            <MapPin size={18} />
            <div>
              <span>Ubicación</span>
              <strong>{[profile?.city, profile?.address].filter(Boolean).join(' · ') || 'No disponible'}</strong>
            </div>
          </div>
        </article>
      </section>
    </div>
  );
}