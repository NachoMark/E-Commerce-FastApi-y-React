import { useState } from "react";
import { ProductCard } from "../components/ProductCard";
import type { Product } from "../types";

// 🔴 Importamos nuestros Custom Hooks limpios
import { useProducts } from "../hooks/useProducts";
import { useCategories } from "../../categories/hooks/useCategories";
import { useDebounce } from "../../../hooks/useDebounce";

export const ProductList = () => {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");

  //  Esperamos 500ms después de que el usuario deje de escribir
  const debouncedSearch = useDebounce(search, 500);

  const { data: categories } = useCategories();
  const { data: products, isLoading, isError } = useProducts(selectedCategory, debouncedSearch);

  return (
    <div className="max-w-7xl px-4 py-10 mx-auto sm:px-6 lg:px-8">
      
      {/* Cabecera */}
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
          Catálogo de Productos
        </h1>
        <p className="mt-2 text-lg text-gray-500">
          Encuentra exactamente lo que buscas con nuestros filtros rápidos.
        </p>
      </div>

      {/* Panel de Búsqueda y Filtros Premium */}
      <div className="p-4 mb-10 bg-white border border-gray-100 shadow-sm rounded-3xl">
        <div className="flex flex-col gap-4 md:flex-row">
          
          {/* Input de Búsqueda con ícono SVG */}
          <div className="relative flex-1">
            <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none text-gray-400">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
            </div>
            <input
              type="text"
              placeholder="Buscar productos por nombre..."
              className="w-full py-3 pl-12 pr-4 text-gray-700 transition-colors border border-gray-200 bg-gray-50 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          {/* Select de Categorías SVG */}
          <div className="relative md:w-72">
            <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none text-gray-400">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z"></path></svg>
            </div>
            <select
              className="w-full py-3 pl-12 pr-10 text-gray-700 transition-colors border border-gray-200 cursor-pointer bg-gray-50 rounded-xl appearance-none focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white"
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
            >
              <option value="">Todas las categorías</option>
              {categories?.map((cat) => (
                <option key={cat.id} value={cat.id.toString()}>
                  {cat.name}
                </option>
              ))}
            </select>
            {/* Flechita del select */}
            <div className="absolute inset-y-0 right-0 flex items-center px-4 pointer-events-none text-gray-500">
              <svg className="w-4 h-4 fill-current" viewBox="0 0 20 20">
                <path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Estados de Carga, Error y Vacío */}
      {isLoading ? (
        <div className="flex flex-col items-center justify-center py-20 min-h-[40vh]">
          <div className="w-12 h-12 mb-4 border-4 border-blue-200 rounded-full border-t-blue-600 animate-spin"></div>
          <p className="text-xl font-medium text-gray-500">
            Cargando el catálogo...
          </p>
        </div>
      ) : isError ? (
        <div className="px-6 py-16 text-center border border-red-100 bg-red-50 rounded-3xl">
          <span className="block mb-4 text-4xl">❌</span>
          <h3 className="text-xl font-semibold text-red-600">
            Ocurrió un error al cargar los productos.
          </h3>
          <p className="mt-2 text-red-500">
            Por favor, verifica tu conexión o intenta recargar la página.
          </p>
        </div>
      ) : products?.length === 0 ? (
        <div className="px-6 py-20 text-center border border-gray-300 border-dashed bg-gray-50 rounded-3xl">
          <span className="block mb-4 text-5xl">📦</span>
          <h3 className="text-xl font-semibold text-gray-900">
            No hay resultados
          </h3>
          <p className="mt-2 text-gray-500">
            No encontramos productos que coincidan con tu búsqueda o filtro actual.
          </p>
          <button 
            onClick={() => { setSearch(""); setSelectedCategory(""); }}
            className="px-6 py-2 mt-6 font-bold text-blue-600 transition-colors bg-blue-100 rounded-xl hover:bg-blue-200"
          >
            Limpiar Filtros
          </button>
        </div>
      ) : (
        /* Cuadrícula de Productos */
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {products?.map((product: Product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
};