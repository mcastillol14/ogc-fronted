import { useEffect } from 'react';
import { BrowserRouter } from 'react-router-dom';
import AppRouter from '../routes/AppRouter';
import { productApi } from '../services/api/productApi';
import { AuthProvider } from '../store/AuthContext';

function App() {
  useEffect(() => {
    productApi.preloadProducts().catch(() => {
    });
  }, []);

  return (
    <AuthProvider>
      <BrowserRouter>
        <AppRouter />
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
