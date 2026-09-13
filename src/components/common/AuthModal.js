import { useEffect, useMemo, useState } from 'react';
import { Eye, EyeOff, KeyRound, Lock, Mail, Phone, ShieldCheck, User, X } from 'lucide-react';
import { APP_CONFIG } from '../../constants/appConfig';
import { useAuth } from '../../hooks/useAuth';

function goToStaffLogin() {
  window.location.href = `${APP_CONFIG.apiBaseUrl}/shopify/staff/login`;
}

const INITIAL_REGISTER_FORM = {
  name: '',
  lastName: '',
  email: '',
  password: '',
  phoneNumber: '',
  address: '',
  city: '',
  zipCode: '',
};

export default function AuthModal() {
  const {
    authMode,
    closeAuthModal,
    confirmPasswordReset,
    isAuthModalOpen,
    login,
    openAuthModal,
    register,
    requestPasswordReset,
  } = useAuth();

  const [mode, setMode] = useState(authMode);
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [isConfirmPasswordVisible, setIsConfirmPasswordVisible] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedback, setFeedback] = useState(null);
  const [loginForm, setLoginForm] = useState({ email: '', password: '' });
  const [registerForm, setRegisterForm] = useState(INITIAL_REGISTER_FORM);
  const [resetRequestEmail, setResetRequestEmail] = useState('');
  const [resetConfirmForm, setResetConfirmForm] = useState({ customerId: '', resetToken: '', newPassword: '' });

  useEffect(() => {
    if (isAuthModalOpen) {
      setMode(authMode);
      setFeedback(null);
    }
  }, [authMode, isAuthModalOpen]);

  const registerName = useMemo(() => `${registerForm.name} ${registerForm.lastName}`.trim(), [registerForm]);

  if (!isAuthModalOpen) {
    return null;
  }

  async function handleLoginSubmit(event) {
    event.preventDefault();
    setIsSubmitting(true);
    setFeedback(null);

    try {
      await login(loginForm);
    } catch (error) {
      setFeedback({ type: 'error', message: error.message });
    } finally {
      setIsSubmitting(false);
    }
  }

  async function handleRegisterSubmit(event) {
    event.preventDefault();
    setIsSubmitting(true);
    setFeedback(null);

    try {
      await register(registerForm);
    } catch (error) {
      setFeedback({ type: 'error', message: error.message });
    } finally {
      setIsSubmitting(false);
    }
  }

  async function handleResetRequestSubmit(event) {
    event.preventDefault();
    setIsSubmitting(true);
    setFeedback(null);

    try {
      const response = await requestPasswordReset(resetRequestEmail);
      setMode('reset-confirm');
      setFeedback({
        type: 'success',
        message: response?.message || 'Si el correo existe, recibirás un email de Shopify con un enlace.',
      });
    } catch (error) {
      setFeedback({ type: 'error', message: error.message });
    } finally {
      setIsSubmitting(false);
    }
  }

  async function handleResetConfirmSubmit(event) {
    event.preventDefault();
    setIsSubmitting(true);
    setFeedback(null);

    try {
      await confirmPasswordReset(resetConfirmForm);
      setMode('login');
      setFeedback({ type: 'success', message: 'Contraseña actualizada. Inicia sesión con la nueva clave.' });
    } catch (error) {
      setFeedback({ type: 'error', message: error.message });
    } finally {
      setIsSubmitting(false);
    }
  }

  function renderFeedback() {
    if (!feedback) {
      return null;
    }

    return <div className={`auth-feedback auth-feedback--${feedback.type}`}>{feedback.message}</div>;
  }

  return (
    <div className="modal-root" role="dialog" aria-modal="true" aria-label="Autenticación OGC">
      <button className="modal-backdrop" onClick={closeAuthModal} aria-label="Cerrar autenticación" />
      <section className="auth-modal">
        <div className="auth-modal__header">
          <div className="brand-mark brand-mark--large">
            <img src="/logo.png" alt="OG Canna" />
          </div>
          <button className="icon-button" onClick={closeAuthModal} aria-label="Cerrar modal">
            <X size={18} />
          </button>
          <p className="eyebrow">Acceso seguro</p>
          <h2>OG Canna</h2>
          <p className="muted-copy">
            {mode === 'login' && 'Inicia sesión para acceder a tu experiencia premium.'}
            {mode === 'register' && 'Regístrate con tus datos para crear tu cuenta.'}
            {mode === 'reset-request' && 'Solicita un enlace de recuperación por email.'}
            {mode === 'reset-confirm' && 'Confirma el cambio con el enlace que te llegó por email.'}
          </p>
        </div>

        <div className="auth-tabs">
          <button className={mode === 'login' ? 'is-active' : ''} onClick={() => setMode('login')}>
            Iniciar sesión
          </button>
          <button className={mode === 'register' ? 'is-active' : ''} onClick={() => setMode('register')}>
            Registrarse
          </button>
        </div>

        {renderFeedback()}

        {mode === 'login' && (
          <form className="auth-form" onSubmit={handleLoginSubmit}>
            <label className="field">
              <span>Correo electrónico</span>
              <div className="field-control">
                <Mail size={16} />
                <input
                  type="email"
                  required
                  value={loginForm.email}
                  onChange={(event) => setLoginForm((current) => ({ ...current, email: event.target.value }))}
                  placeholder="tu@correo.com"
                />
              </div>
            </label>

            <label className="field">
              <span>Contraseña</span>
              <div className="field-control">
                <Lock size={16} />
                <input
                  type={isPasswordVisible ? 'text' : 'password'}
                  required
                  value={loginForm.password}
                  onChange={(event) => setLoginForm((current) => ({ ...current, password: event.target.value }))}
                  placeholder="Segura123"
                />
                <button
                  className="icon-button"
                  type="button"
                  onClick={() => setIsPasswordVisible((current) => !current)}
                  aria-label="Mostrar contraseña"
                >
                  {isPasswordVisible ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </label>

            <div className="auth-form__actions">
              <button className="text-link" type="button" onClick={() => setMode('reset-request')}>
                ¿Olvidaste tu contraseña?
              </button>
            </div>

            <button className="button button--primary" type="submit" disabled={isSubmitting}>
              {isSubmitting ? 'Validando acceso...' : 'Entrar'}
            </button>

            <button className="button button--ghost auth-staff-button" type="button" onClick={goToStaffLogin}>
              <ShieldCheck size={16} />
              ¿Eres del equipo? Entrar con Shopify
            </button>
          </form>
        )}

        {mode === 'register' && (
          <form className="auth-form" onSubmit={handleRegisterSubmit}>
            <div className="field-grid field-grid--two">
              <label className="field">
                <span>Nombre</span>
                <div className="field-control">
                  <User size={16} />
                  <input
                    value={registerForm.name}
                    onChange={(event) => setRegisterForm((current) => ({ ...current, name: event.target.value }))}
                    placeholder="Juan"
                    required
                  />
                </div>
              </label>
              <label className="field">
                <span>Apellidos</span>
                <div className="field-control">
                  <User size={16} />
                  <input
                    value={registerForm.lastName}
                    onChange={(event) => setRegisterForm((current) => ({ ...current, lastName: event.target.value }))}
                    placeholder="García"
                    required
                  />
                </div>
              </label>
            </div>

            <div className="field-grid field-grid--two">
              <label className="field">
                <span>Email</span>
                <div className="field-control">
                  <Mail size={16} />
                  <input
                    type="email"
                    value={registerForm.email}
                    onChange={(event) => setRegisterForm((current) => ({ ...current, email: event.target.value }))}
                    placeholder="juan@example.com"
                    required
                  />
                </div>
              </label>
              <label className="field">
                <span>Teléfono</span>
                <div className="field-control">
                  <Phone size={16} />
                  <input
                    value={registerForm.phoneNumber}
                    onChange={(event) => setRegisterForm((current) => ({ ...current, phoneNumber: event.target.value }))}
                    placeholder="+34612345678"
                    required
                  />
                </div>
              </label>
            </div>

            <div className="field-grid field-grid--two">
              <label className="field">
                <span>Ciudad</span>
                <div className="field-control">
                  <KeyRound size={16} />
                  <input
                    value={registerForm.city}
                    onChange={(event) => setRegisterForm((current) => ({ ...current, city: event.target.value }))}
                    placeholder="Madrid"
                  />
                </div>
              </label>
              <label className="field">
                <span>Código postal</span>
                <div className="field-control">
                  <KeyRound size={16} />
                  <input
                    value={registerForm.zipCode}
                    onChange={(event) => setRegisterForm((current) => ({ ...current, zipCode: event.target.value }))}
                    placeholder="28001"
                  />
                </div>
              </label>
            </div>

            <label className="field">
              <span>Dirección</span>
              <div className="field-control">
                <KeyRound size={16} />
                <input
                  value={registerForm.address}
                  onChange={(event) => setRegisterForm((current) => ({ ...current, address: event.target.value }))}
                  placeholder="Calle Mayor 1"
                />
              </div>
            </label>

            <label className="field">
              <span>Contraseña</span>
              <div className="field-control">
                <Lock size={16} />
                <input
                  type={isConfirmPasswordVisible ? 'text' : 'password'}
                  value={registerForm.password}
                  onChange={(event) => setRegisterForm((current) => ({ ...current, password: event.target.value }))}
                  placeholder="Segura123"
                  required
                  minLength={8}
                />
                <button
                  className="icon-button"
                  type="button"
                  onClick={() => setIsConfirmPasswordVisible((current) => !current)}
                  aria-label="Mostrar contraseña"
                >
                  {isConfirmPasswordVisible ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </label>

            <div className="auth-footnote">
              <strong>{registerName || 'Tu nueva cuenta'}</strong>
              <span>Debe cumplir la política de contraseña: mínimo 8 caracteres, mayúscula, minúscula y número.</span>
            </div>

            <button className="button button--primary" type="submit" disabled={isSubmitting}>
              {isSubmitting ? 'Creando cuenta...' : 'Crear cuenta'}
            </button>
          </form>
        )}

        {mode === 'reset-request' && (
          <form className="auth-form" onSubmit={handleResetRequestSubmit}>
            <label className="field">
              <span>Correo electrónico</span>
              <div className="field-control">
                <Mail size={16} />
                <input
                  type="email"
                  required
                  value={resetRequestEmail}
                  onChange={(event) => setResetRequestEmail(event.target.value)}
                  placeholder="juan@example.com"
                />
              </div>
            </label>

            <button className="button button--primary" type="submit" disabled={isSubmitting}>
              {isSubmitting ? 'Enviando...' : 'Enviar enlace de recuperación'}
            </button>
          </form>
        )}

        {mode === 'reset-confirm' && (
          <form className="auth-form" onSubmit={handleResetConfirmSubmit}>
            <p className="muted-copy">
              Revisa tu correo: Shopify te envió un enlace de recuperación. Pega aquí los datos de ese enlace.
            </p>
            <label className="field">
              <span>Id de cliente</span>
              <div className="field-control">
                <KeyRound size={16} />
                <input
                  required
                  value={resetConfirmForm.customerId}
                  onChange={(event) =>
                    setResetConfirmForm((current) => ({ ...current, customerId: event.target.value }))
                  }
                />
              </div>
            </label>
            <label className="field">
              <span>Token</span>
              <div className="field-control">
                <KeyRound size={16} />
                <input
                  required
                  value={resetConfirmForm.resetToken}
                  onChange={(event) =>
                    setResetConfirmForm((current) => ({ ...current, resetToken: event.target.value }))
                  }
                />
              </div>
            </label>
            <label className="field">
              <span>Nueva contraseña</span>
              <div className="field-control">
                <Lock size={16} />
                <input
                  type={isPasswordVisible ? 'text' : 'password'}
                  required
                  minLength={8}
                  value={resetConfirmForm.newPassword}
                  onChange={(event) =>
                    setResetConfirmForm((current) => ({ ...current, newPassword: event.target.value }))
                  }
                />
                <button className="icon-button" type="button" onClick={() => setIsPasswordVisible((current) => !current)}>
                  {isPasswordVisible ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </label>
            <button className="button button--primary" type="submit" disabled={isSubmitting}>
              {isSubmitting ? 'Actualizando contraseña...' : 'Confirmar cambio'}
            </button>
          </form>
        )}

        <div className="auth-modal__footer">
          <button className="text-link" type="button" onClick={() => openAuthModal('login')}>
            Volver a inicio de sesión
          </button>
        </div>
      </section>
    </div>
  );
}
