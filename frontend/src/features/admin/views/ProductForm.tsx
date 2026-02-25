import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

import { useCategories } from "../../categories/hooks/useCategories";
import { useCreateProduct } from "../../products/hooks/useCreateProduct";

export const ProductForm = () => {
  const navigate = useNavigate();

  // 1. Hook para leer categorías
  const { data: categories } = useCategories();

  // 2. Hook para mutación (le pasamos la función para navegar al terminar)
  const { mutate: addProduct, isPending } = useCreateProduct(() => {
    navigate("/admin");
  });

  // 3. Estado local del formulario
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: "",
    stock_actual: "",
    category_id: "", 
    image_url: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Transformamos los datos al formato que espera tu API (FormData en este caso)
    const payload = new FormData();
    payload.append("name", formData.name);
    payload.append("description", formData.description);
    payload.append("price", formData.price);
    payload.append("stock_actual", formData.stock_actual);
    payload.append("stock_minimo", "5"); // O lo puedes agregar al form state luego
    payload.append("category_id", formData.category_id);
    payload.append("image_url", formData.image_url); 

    addProduct(payload);
  };

  return (
    <div className="max-w-4xl px-4 py-10 mx-auto sm:px-6 lg:px-8">
      
      {/* Cabecera y botón de retroceso */}
      <div className="mb-8">
        <Link 
          to="/admin" 
          className="inline-flex items-center mb-4 text-sm font-medium text-gray-500 transition-colors group hover:text-blue-600"
        >
          <svg className="w-5 h-5 mr-2 transition-transform transform group-hover:-translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path></svg>
          Volver al Panel
        </Link>
        <h1 className="text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
          Crear Nuevo Producto
        </h1>
        <p className="mt-2 text-lg text-gray-500">
          Añade un nuevo artículo al catálogo de tu tienda.
        </p>
      </div>

      <div className="p-6 bg-white border border-gray-100 shadow-sm sm:p-10 rounded-3xl">
        <form onSubmit={handleSubmit} className="space-y-8">
          
          {/* Fila 1: Nombre */}
          <div>
            <label className="block mb-2 text-sm font-bold text-gray-700">Nombre del Producto</label>
            <input
              type="text"
              name="name"
              required
              placeholder="Ej: Auriculares Inalámbricos Sony"
              value={formData.name}
              onChange={handleChange}
              className="w-full px-5 py-3 text-gray-900 transition-colors border border-gray-200 bg-gray-50 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white"
            />
          </div>

          {/* Fila 2: Descripción */}
          <div>
            <label className="block mb-2 text-sm font-bold text-gray-700">Descripción</label>
            <textarea
              name="description"
              required
              rows={4}
              placeholder="Describe las características principales del producto..."
              value={formData.description}
              onChange={handleChange}
              className="w-full px-5 py-3 text-gray-900 transition-colors border border-gray-200 resize-none bg-gray-50 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white"
            />
          </div>

          {/* Fila 3: Precio y Stock */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div>
              <label className="block mb-2 text-sm font-bold text-gray-700">Precio ($)</label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 flex items-center pl-4 font-bold text-gray-500">$</span>
                <input
                  type="number"
                  name="price"
                  step="0.01"
                  min="0"
                  required
                  placeholder="0.00"
                  value={formData.price}
                  onChange={handleChange}
                  className="w-full py-3 pl-10 pr-5 text-gray-900 transition-colors border border-gray-200 bg-gray-50 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white"
                />
              </div>
            </div>
            
            <div>
              <label className="block mb-2 text-sm font-bold text-gray-700">Stock Inicial</label>
              <input
                type="number"
                name="stock_actual"
                min="0"
                required
                placeholder="Ej: 50"
                value={formData.stock_actual}
                onChange={handleChange}
                className="w-full px-5 py-3 text-gray-900 transition-colors border border-gray-200 bg-gray-50 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white"
              />
            </div>
          </div>

          {/* Fila 4: Categoría e Imagen */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div>
              <label className="block mb-2 text-sm font-bold text-gray-700">Categoría</label>
              <div className="relative">
                <select 
                  name="category_id"
                  value={formData.category_id}
                  onChange={handleChange}
                  required
                  className="w-full px-5 py-3 text-gray-900 transition-colors border border-gray-200 cursor-pointer appearance-none bg-gray-50 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white"
                >
                  <option value="" disabled>Selecciona una categoría...</option>
                  {categories?.map((cat) => (
                    <option key={cat.id} value={cat.id}>{cat.name}</option>
                  ))}
                </select>
                <div className="absolute inset-y-0 right-0 flex items-center px-4 pointer-events-none text-gray-500">
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 20 20"><path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" /></svg>
                </div>
              </div>
            </div>

            <div>
              <label className="block mb-2 text-sm font-bold text-gray-700">
                URL de la Imagen <span className="font-normal text-gray-400">(Opcional)</span>
              </label>
              <input
                type="text"
                name="image_url"
                placeholder="https://ejemplo.com/foto.jpg"
                value={formData.image_url}
                onChange={handleChange}
                className="w-full px-5 py-3 text-gray-900 transition-colors border border-gray-200 bg-gray-50 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white"
              />
            </div>
          </div>

          {/* Fila 5: Botones de Acción */}
          <div className="flex flex-col gap-4 pt-6 mt-8 border-t border-gray-100 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={() => navigate("/admin")}
              className="px-8 py-3 font-bold text-gray-700 transition-colors bg-white border border-gray-300 rounded-xl hover:bg-gray-50"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={isPending}
              className="px-8 py-3 font-bold text-white transition-all transform bg-blue-600 shadow-sm rounded-xl hover:bg-blue-700 hover:-translate-y-0.5 hover:shadow-md disabled:bg-gray-400 disabled:transform-none disabled:shadow-none"
            >
              {isPending ? "Guardando producto..." : "Crear Producto"}
            </button>
          </div>

        </form>
      </div>
    </div>
  );
};