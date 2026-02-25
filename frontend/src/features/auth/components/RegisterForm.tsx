import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

// 🔴 Importamos el Custom Hook
import { useRegister } from "../hooks/useRegister";

export const Register = () => {
  const navigate = useNavigate();

  // 1. Instanciamos el hook y definimos la redirección en caso de éxito
  const { mutate: register, isPending } = useRegister(() => {
    navigate("/login");
  });

  // 2. Estado unificado del formulario
  const [formData, setFormData] = useState({
    full_name: "",
    email: "",
    password: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    register(formData);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] px-4 py-12 sm:px-6 lg:px-8">
      {/* Tarjeta de Registro Premium */}
      <div className="w-full max-w-md p-8 bg-white border border-gray-100 shadow-xl rounded-3xl sm:p-10">
        
        {/* Cabecera y Avatar */}
        <div className="mb-10 text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 mb-6 text-blue-600 bg-blue-50 rounded-full">
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z"></path>
            </svg>
          </div>
          <h2 className="text-3xl font-extrabold tracking-tight text-gray-900">
            Crear Cuenta
          </h2>
          <p className="mt-2 text-sm text-gray-500">
            Únete a nuestra tienda y empieza a comprar.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          
          {/* Input: Nombre Completo */}
          <div>
            <label className="block mb-2 text-sm font-bold text-gray-700">
              Nombre Completo
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none text-gray-400">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>
                </svg>
              </div>
              <input
                type="text"
                name="full_name"
                required
                placeholder="Ej: Juan Pérez"
                value={formData.full_name}
                onChange={handleChange}
                className="w-full py-3 pl-11 pr-5 text-gray-900 transition-colors bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white"
              />
            </div>
          </div>

          {/* Input: Correo Electrónico */}
          <div>
            <label className="block mb-2 text-sm font-bold text-gray-700">
              Correo Electrónico
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none text-gray-400">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207"></path>
                </svg>
              </div>
              <input
                type="email"
                name="email"
                required
                placeholder="tu@email.com"
                value={formData.email}
                onChange={handleChange}
                className="w-full py-3 pl-11 pr-5 text-gray-900 transition-colors bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white"
              />
            </div>
          </div>

          {/* Input: Contraseña */}
          <div>
            <label className="block mb-2 text-sm font-bold text-gray-700">
              Contraseña
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none text-gray-400">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path>
                </svg>
              </div>
              <input
                type="password"
                name="password"
                required
                minLength={6}
                placeholder="••••••••"
                value={formData.password}
                onChange={handleChange}
                className="w-full py-3 pl-11 pr-5 text-gray-900 transition-colors bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white"
              />
            </div>
            <p className="mt-2 text-xs text-gray-500">
              Debe contener al menos 6 caracteres.
            </p>
          </div>

          {/* Botón de Submit */}
          <button
            type="submit"
            disabled={isPending}
            className="flex items-center justify-center w-full px-8 py-3.5 text-lg font-bold text-white transition-all transform bg-blue-600 rounded-xl hover:bg-blue-700 hover:-translate-y-0.5 hover:shadow-lg disabled:bg-gray-400 disabled:transform-none disabled:shadow-none"
          >
            {isPending ? (
              <>
                <svg className="w-5 h-5 mr-3 text-white animate-spin" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Creando cuenta...
              </>
            ) : (
              "Registrarme"
            )}
          </button>
        </form>

        {/* Link al Login */}
        <div className="pt-6 mt-8 text-center border-t border-gray-100">
          <p className="text-sm text-gray-600">
            ¿Ya tienes una cuenta?{" "}
            <Link
              to="/login"
              className="font-bold text-blue-600 transition-colors hover:text-blue-800 hover:underline"
            >
              Inicia sesión aquí
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};