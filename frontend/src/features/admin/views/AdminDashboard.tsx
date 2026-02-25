import { Link } from "react-router-dom";
import type { Product } from "../../products/types";

// Importamos los Custom Hooks
import { useProducts } from "../../products/hooks/useProducts";
import { useDeleteProduct } from "../../products/hooks/useDeleteProduct";

export const AdminDashboard = () => {
  // 1. Usamos el hook de productos
  const { data: products, isLoading } = useProducts();

  // 2. Usamos el hook de borrado
  const { mutate: deleteProductMutation } = useDeleteProduct();

  const handleDelete = (id: number, name: string) => {
    if (
      window.confirm(
        `¿Estás seguro de que deseas eliminar el producto "${name}"? Esta acción no se puede deshacer.`,
      )
    ) {
      deleteProductMutation(id);
    }
  };

  if (isLoading)
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh]">
        <div className="w-12 h-12 mb-4 border-4 border-blue-200 rounded-full border-t-blue-600 animate-spin"></div>
        <p className="text-xl font-medium text-gray-500">
          Cargando panel de control...
        </p>
      </div>
    );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Cabecera del Dashboard */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 mb-10">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
            Panel de Administración
          </h1>
          <p className="mt-2 text-lg text-gray-500">
            Gestiona tu inventario, precios y categorías.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Link
            to="/admin/categories"
            className="flex items-center px-5 py-2.5 text-sm font-bold text-indigo-700 transition-colors bg-indigo-50 border border-indigo-100 rounded-xl hover:bg-indigo-100"
          >
            <svg
              className="w-5 h-5 mr-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 002-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
              ></path>
            </svg>
            Categorías
          </Link>
          <Link
            to="/admin/new-product"
            className="flex items-center px-5 py-2.5 text-sm font-bold text-white transition-all transform bg-blue-600 rounded-xl hover:bg-blue-700 hover:-translate-y-0.5 hover:shadow-md"
          >
            <svg
              className="w-5 h-5 mr-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M12 4v16m8-8H4"
              ></path>
            </svg>
            Nuevo Producto
          </Link>
          <Link
            to="/admin/orders"
            className="flex items-center px-5 py-2.5 text-sm font-bold text-emerald-700 transition-colors bg-emerald-50 border border-emerald-100 rounded-xl hover:bg-emerald-100"
          >
            <svg
              className="w-5 h-5 mr-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
              ></path>
            </svg>
            Ventas
          </Link>
        </div>
      </div>

      {/* Tabla de Productos */}
      <div className="overflow-hidden bg-white border border-gray-100 shadow-sm rounded-3xl">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-4 text-xs font-bold tracking-wider text-left text-gray-500 uppercase">
                  ID
                </th>
                <th className="px-6 py-4 text-xs font-bold tracking-wider text-left text-gray-500 uppercase">
                  Producto
                </th>
                <th className="px-6 py-4 text-xs font-bold tracking-wider text-left text-gray-500 uppercase">
                  Precio
                </th>
                {/* 🔴 Ajustamos títulos de Stock */}
                <th className="px-6 py-4 text-xs font-bold tracking-wider text-left text-gray-500 uppercase">
                  Stock Actual
                </th>
                <th className="px-6 py-4 text-xs font-bold tracking-wider text-left text-gray-500 uppercase">
                  Stock Mín.
                </th>
                <th className="px-6 py-4 text-xs font-bold tracking-wider text-right text-gray-500 uppercase">
                  Acciones
                </th>
              </tr>
            </thead>

            <tbody className="bg-white divide-y divide-gray-100">
              {products?.map((product: Product) => {

                const minStock = product.stock_minimo || 0;
                const isOutOfStock = product.stock_actual <= 0;
                const isLowStock =
                  !isOutOfStock && product.stock_actual <= minStock;
                const isHealthy = product.stock_actual > minStock;

                return (
                  <tr
                    key={product.id}
                    className="transition-colors hover:bg-gray-50"
                  >
                    <td className="px-6 py-5 text-sm font-medium text-gray-500 whitespace-nowrap">
                      #{product.id}
                    </td>

                    <td className="px-6 py-5 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="shrink-0 w-10 h-10 bg-gray-100 rounded-lg overflow-hidden border border-gray-200">
                          <img
                            src={
                              product.image_url ||
                              "https://via.placeholder.com/40"
                            }
                            alt=""
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="ml-4">
                          <div className="text-sm font-bold text-gray-900 truncate max-w-50 sm:max-w-75">
                            {product.name}
                          </div>
                        </div>
                      </div>
                    </td>

                    <td className="px-6 py-5 text-sm font-bold text-gray-700 whitespace-nowrap">
                      ${product.price.toFixed(2)}
                    </td>

                    {/*  Columna de Stock Actual con 3 estados dinámicos */}
                    <td className="px-6 py-5 whitespace-nowrap">
                      <span
                        className={`inline-flex items-center px-3 py-1.5 rounded-full text-xs font-bold border transition-colors
                          ${isHealthy ? "bg-green-50 border-green-200 text-green-800" : ""}
                          ${isLowStock ? "bg-orange-50 border-orange-200 text-orange-800" : ""}
                          ${isOutOfStock ? "bg-red-50 border-red-200 text-red-800" : ""}
                        `}
                      >
                        {/* Puntito de color */}
                        <span
                          className={`w-2 h-2 mr-2 rounded-full
                            ${isHealthy ? "bg-green-500" : ""}
                            ${isLowStock ? "bg-orange-500 animate-pulse" : ""}
                            ${isOutOfStock ? "bg-red-500" : ""}
                          `}
                        ></span>
                        {product.stock_actual} ud
                        {isLowStock && (
                          <span
                            className="ml-1.5 text-orange-600"
                            title="¡Stock bajo! Necesita reposición"
                          >
                            ⚠️
                          </span>
                        )}
                      </span>
                    </td>

                    {/* 🔴 NUEVA Columna: Stock Mínimo */}
                    <td className="px-6 py-5 text-sm font-medium text-gray-500 whitespace-nowrap">
                      {minStock} ud.
                    </td>

                    <td className="px-6 py-5 text-sm font-medium text-right whitespace-nowrap">
                      <div className="flex items-center justify-end gap-3">
                        <Link
                          to={`/admin/edit-product/${product.id}`}
                          className="p-2 text-blue-600 transition-colors bg-blue-50 rounded-lg hover:bg-blue-100 hover:text-blue-800"
                          title="Editar Producto"
                        >
                          <svg
                            className="w-5 h-5"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth="2"
                              d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                            ></path>
                          </svg>
                        </Link>
                        <button
                          onClick={() => handleDelete(product.id, product.name)}
                          className="p-2 text-red-600 transition-colors bg-red-50 rounded-lg hover:bg-red-100 hover:text-red-800"
                          title="Eliminar Producto"
                        >
                          <svg
                            className="w-5 h-5"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth="2"
                              d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                            ></path>
                          </svg>
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Estado Vacío */}
        {products?.length === 0 && (
          <div className="flex flex-col items-center justify-center p-12 text-center">
            <span className="block mb-4 text-5xl">📦</span>
            <h3 className="mb-1 text-lg font-bold text-gray-900">
              No hay productos
            </h3>
            <p className="text-gray-500">
              Agrega tu primer producto al inventario para comenzar.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
