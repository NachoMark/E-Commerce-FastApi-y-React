import { Navigate, Outlet } from 'react-router-dom';
import { useSelector } from 'react-redux';
import type { RootState } from '../store';

export const AdminRoute = () => {
  // Leemos el estado completo de autenticación
  const { isAuthenticated, isAdmin } = useSelector((state: RootState) => state.auth);

  // 1. Si ni siquiera ha iniciado sesión, lo mandamos al login
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  // 2. Si inició sesión, pero NO es administrador, lo mandamos de vuelta a la tienda
  if (!isAdmin) {
    alert("Acceso denegado: No tienes permisos de administrador.");
    return <Navigate to="/" replace />;
  }

  // 3. Si es administrador, le abrimos la puerta al componente hijo (<Outlet />)
  return <Outlet />;
};