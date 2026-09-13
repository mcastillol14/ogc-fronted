import { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { LoadingState, ErrorState } from '../../components/common/AsyncBoundary';
import { useAuth } from '../../hooks/useAuth';

export default function StaffCallbackPage() {
  const { applyToken } = useAuth();
  const navigate = useNavigate();
  const hasRun = useRef(false);

  useEffect(() => {
    if (hasRun.current) {
      return;
    }
    hasRun.current = true;

    const params = new URLSearchParams(window.location.hash.replace(/^#/, ''));
    const token = params.get('token');

    if (!token) {
      return;
    }

    applyToken(token);
    navigate('/admin', { replace: true });
  }, [applyToken, navigate]);

  if (!window.location.hash.includes('token=')) {
    return (
      <ErrorState message="No llegó ningún token de Shopify. Volvé a intentar el acceso de staff." />
    );
  }

  return <LoadingState title="Validando tu sesión de Shopify..." />;
}
