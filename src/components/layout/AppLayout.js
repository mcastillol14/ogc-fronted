import { Outlet } from 'react-router-dom';
import AuthModal from '../common/AuthModal';
import Navbar from './Navbar';

export default function AppLayout() {
  return (
    <div className="app-frame">
      <Navbar />
      <AuthModal />
      <main className="page-shell">
        <Outlet />
      </main>
    </div>
  );
}