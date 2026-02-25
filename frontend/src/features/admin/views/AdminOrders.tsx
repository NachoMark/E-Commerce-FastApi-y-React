import { Link } from "react-router-dom";
import type { OrderItem } from "../../orders/types";

// 🔴 Importamos los Custom Hooks
import { useAdminOrders } from "../../orders/hooks/useAdminOrders";
import { useUpdateOrderStatus } from "../../orders/hooks/useUpdateOrderStatus";

export const AdminOrders = () => {
  // 🔴 Data Layer limpia
  const { data: orders, isLoading, isError } = useAdminOrders();
  const { mutate: changeStatus, isPending: isUpdating } = useUpdateOrderStatus();

  if (isLoading)
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh]">
        <div className="w-12 h-12 mb-4 border-4 border-emerald-200 rounded-full border-t-emerald-600 animate-spin"></div>
        <p className="text-xl font-medium text-gray-500">
          Cargando registro de ventas...
        </p>
      </div>
    );

  if (isError)
    return (
      <div className="flex flex-col items-center justify-center px-4 min-h-[60vh]">
        <div className="max-w-md p-8 text-center bg-red-50 border border-red-100 rounded-3xl">
          <span className="block mb-4 text-4xl">❌</span>
          <h3 className="text-xl font-semibold text-red-600">
            Error de conexión
          </h3>
          <p className="mt-2 text-red-500">
            No pudimos cargar las órdenes. Verifica tu conexión o tus permisos
            de administrador.
          </p>
        </div>
      </div>
    );

  return (
    <div className="max-w-7xl px-4 py-10 mx-auto sm:px-6 lg:px-8">
      {/* Cabecera */}
      <div className="mb-10">
        <Link
          to="/admin"
          className="inline-flex items-center mb-4 text-sm font-medium text-gray-500 transition-colors group hover:text-emerald-600"
        >
          <svg className="w-5 h-5 mr-2 transition-transform transform group-hover:-translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path>
          </svg>
          Volver al Panel Principal
        </Link>
        <h1 className="text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
          Registro de Ventas
        </h1>
        <p className="mt-2 text-lg text-gray-500">
          Supervisa los pedidos, identifica a los clientes y prepara los envíos.
        </p>
      </div>

      {/* Tabla de Órdenes */}
      <div className="overflow-hidden bg-white border border-gray-100 shadow-sm rounded-3xl">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-4 text-xs font-bold tracking-wider text-left text-gray-500 uppercase">Orden / Fecha</th>
                <th className="px-6 py-4 text-xs font-bold tracking-wider text-left text-gray-500 uppercase">Cliente</th>
                <th className="px-6 py-4 text-xs font-bold tracking-wider text-left text-gray-500 uppercase">Artículos Comprados</th>
                <th className="px-6 py-4 text-xs font-bold tracking-wider text-left text-gray-500 uppercase">Total</th>
                <th className="px-6 py-4 text-xs font-bold tracking-wider text-left text-gray-500 uppercase">Estado</th>
              </tr>
            </thead>

            <tbody className="bg-white divide-y divide-gray-100">
              {orders?.map((order: any) => (
                <tr key={order.id} className="transition-colors hover:bg-gray-50">
                  
                  {/* Columna: ID y Fecha */}
                  <td className="px-6 py-5 whitespace-nowrap">
                    <p className="text-sm font-bold text-gray-900">Orden #{order.id}</p>
                    <p className="mt-1 text-xs text-gray-500">
                      {new Date(order.created_at).toLocaleDateString("es-ES", {
                        month: "short", day: "numeric", hour: "2-digit", minute: "2-digit",
                      })}
                    </p>
                  </td>

                  {/* Columna: Cliente */}
                  <td className="px-6 py-5 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="flex items-center justify-center w-8 h-8 mr-3 text-blue-600 bg-blue-100 rounded-full">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path></svg>
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-gray-900">
                          {order.user?.email || `Usuario #${order.user_id}`}
                        </p>
                        {order.user?.full_name && (
                          <p className="text-xs text-gray-500">{order.user.full_name}</p>
                        )}
                      </div>
                    </div>
                  </td>

                  {/* Columna: Artículos */}
                  <td className="px-6 py-5">
                    {order.items && order.items.length > 0 ? (
                      <ul className="space-y-2">
                        {order.items.map((item: OrderItem) => (
                          <li key={item.id} className="flex items-start text-sm">
                            <span className="inline-flex items-center justify-center w-6 h-6 mr-2 text-xs font-bold shrink-0 text-emerald-700 bg-emerald-100 rounded-md">
                              {item.quantity}
                            </span>
                            <span className="text-gray-700">
                              { `Producto #${item.product_id}`}
                              <span className="block mt-0.5 text-xs text-gray-400">
                                ${(item.unit_price || 0).toFixed(2)} c/u
                              </span>
                            </span>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <span className="text-xs italic text-gray-400">Sin detalles</span>
                    )}
                  </td>

                  {/* Columna: Total */}
                  <td className="px-6 py-5 whitespace-nowrap">
                    <p className="text-lg font-extrabold text-indigo-600">
                      ${(order.total_amount || 0).toFixed(2)}
                    </p>
                  </td>

                  {/* Columna: Estado (Con el nuevo hook) */}
                  <td className="px-6 py-5 whitespace-nowrap">
                    <div className={`relative inline-flex items-center pl-3 pr-8 py-1 rounded-full text-xs font-bold uppercase tracking-wider border transition-colors cursor-pointer
                      ${order.status === "COMPLETADA" ? "bg-green-50 border-green-200 text-green-800 hover:bg-green-100"
                          : order.status === "PENDIENTE" ? "bg-yellow-50 border-yellow-200 text-yellow-800 hover:bg-yellow-100"
                          : "bg-gray-50 border-gray-200 text-gray-800 hover:bg-gray-100"
                      }`}
                    >
                      {order.status === "COMPLETADA" && <span className="w-1.5 h-1.5 mr-2 bg-green-500 rounded-full"></span>}
                      {order.status === "PENDIENTE" && <span className="w-1.5 h-1.5 mr-2 bg-yellow-500 rounded-full animate-pulse"></span>}
                      {order.status !== "COMPLETADA" && order.status !== "PENDIENTE" && <span className="w-1.5 h-1.5 mr-2 bg-gray-500 rounded-full"></span>}

                      <select
                        value={order.status}
                        onChange={(e) => {
                          if (window.confirm(`¿Cambiar estado de la Orden #${order.id} a ${e.target.value}?`)) {
                            // 🔴 Usamos la mutación importada
                            changeStatus({ id: order.id, status: e.target.value });
                          }
                        }}
                        disabled={isUpdating} // 🔴 Deshabilita si está cargando
                        className="font-bold uppercase bg-transparent border-none appearance-none cursor-pointer focus:outline-none focus:ring-0"
                      >
                        <option value="PENDIENTE" className="text-gray-900">PENDIENTE</option>
                        <option value="COMPLETADA" className="text-gray-900">COMPLETADA</option>
                        <option value="CANCELADA" className="text-gray-900">CANCELADA</option>
                      </select>

                      <div className="absolute inset-y-0 right-0 flex items-center pr-2 pointer-events-none">
                        <svg className="w-3 h-3 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M19 9l-7 7-7-7"></path></svg>
                      </div>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Estado Vacío */}
        {orders?.length === 0 && (
          <div className="flex flex-col items-center justify-center p-12 text-center">
            <span className="block mb-4 text-5xl">📊</span>
            <h3 className="mb-1 text-lg font-bold text-gray-900">Aún no hay ventas</h3>
            <p className="text-gray-500">Cuando los clientes realicen compras, aparecerán aquí con todos sus detalles.</p>
          </div>
        )}
      </div>
    </div>
  );
};