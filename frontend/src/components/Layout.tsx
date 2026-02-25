import { Outlet } from 'react-router-dom';
// import { Navbar } from './Navbar';

export const Layout = () => {
  return (
    <div className="min-h-screen bg-gray-50">      
      <main className="container px-4 py-8 mx-auto">
        <Outlet />
      {/* <Outlet /> es el "hueco" dinámico donde React Router inyectará la página actual */}
      </main>
    </div>
  );
};