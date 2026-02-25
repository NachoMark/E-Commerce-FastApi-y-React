import { Link } from "react-router-dom";
import { useOrders } from "../hooks/useOrders";

export const MyOrders = () => {
  const { data: orders, isLoading, isError } = useOrders();
  // Estado de carga premium (haciendo juego con el carrito)
  if (isLoading)
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh]">
        <div className="w-12 h-12 mb-4 border-4 border-blue-200 rounded-full border-t-blue-600 animate-spin"></div>
        <p className="text-xl font-medium text-gray-500">
          Buscando tu historial... 📦
        </p>
      </div>
    );

  // Estado de error rediseñado
  if (isError)
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] px-4">
        <div className="max-w-md p-8 text-center bg-red-50 border border-red-100 rounded-3xl">
          <span className="block mb-4 text-4xl">❌</span>
          <h3 className="text-xl font-semibold text-red-600">
            No pudimos cargar tus órdenes
          </h3>
          <p className="mt-2 text-red-500">
            Por favor, intenta recargar la página en unos momentos.
          </p>
        </div>
      </div>
    );

  return (
    <div className="max-w-4xl px-4 py-10 mx-auto sm:px-6 lg:px-8">
      {/* Cabecera de la página */}
      <div className="mb-10">
        <h1 className="text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
          Mis Órdenes
        </h1>
        <p className="mt-2 text-lg text-gray-500">
          Revisa el historial de todas tus compras recientes.
        </p>
      </div>

      {!orders || orders.length === 0 ? (
        // Estado vacío premium
        <div className="flex flex-col items-center justify-center p-12 text-center border border-dashed bg-gray-50 border-gray-300 rounded-3xl">
          <span className="block mb-6 text-6xl">🛍️</span>
          <h3 className="mb-2 text-2xl font-bold text-gray-900">
            Aún no tienes compras
          </h3>
          <p className="mb-8 text-gray-500">
            Tu historial está vacío. ¡Es un gran momento para estrenarlo!
          </p>
          <Link
            to="/"
            className="px-8 py-3 font-bold text-white transition-all bg-blue-600 rounded-xl hover:bg-blue-700 hover:-translate-y-1 hover:shadow-lg"
          >
            Ir al Catálogo
          </Link>
        </div>
      ) : (
        // Lista de Órdenes
        <div className="space-y-8">
          {orders.map((order) => (
            <div
              key={order.id}
              className="overflow-hidden transition-shadow bg-white border border-gray-100 shadow-sm rounded-3xl hover:shadow-md"
            >
              {/* Cabecera de la tarjeta de la orden */}
              <div className="flex flex-col items-start justify-between gap-4 p-6 bg-gray-50 border-b border-gray-100 sm:flex-row sm:items-center">
                <div>
                  <p className="text-sm font-semibold tracking-wide text-gray-500 uppercase">
                    Orden #{order.id}
                  </p>
                  <p className="mt-1 text-lg font-bold text-gray-900">
                    {new Date(order.created_at).toLocaleDateString("es-ES", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </p>
                </div>

                <div className="flex flex-col items-start w-full sm:items-end sm:w-auto">
                  <p className="text-2xl font-extrabold tracking-tight text-blue-600">
                    ${(order.total_amount || 0).toFixed(2)}
                  </p>
                  <div className="inline-flex items-center px-3 py-1 mt-2 bg-green-100 border border-green-200 rounded-full">
                    <span className="w-1.5 h-1.5 mr-2 bg-green-500 rounded-full"></span>
                    <span className="text-xs font-bold tracking-wider text-green-700 uppercase">
                      {order.status}
                    </span>
                  </div>
                </div>
              </div>

              {/* Detalles de los artículos */}
              {order.items && order.items.length > 0 && (
                <div className="p-6">
                  <h4 className="mb-4 text-xs font-bold tracking-wider text-gray-400 uppercase">
                    Artículos en esta orden
                  </h4>
                  <ul className="space-y-3">
                    {order.items.map((item) => (
                      <li
                        key={item.id}
                        className="flex items-center justify-between p-3 transition-colors bg-white border border-gray-100 rounded-xl hover:bg-gray-50"
                      >
                        <div className="flex items-center gap-3">
                          <div className="flex items-center justify-center w-10 h-10 font-bold text-blue-600 bg-blue-100 rounded-lg">
                            {item.quantity}x
                          </div>
                          <div>
                            <p className="text-sm font-medium text-gray-900">
                              Producto #{item.product_id}
                            </p>
                            <p className="text-xs text-gray-500">
                              ${(item.unit_price || 0).toFixed(2)} c/u
                            </p>
                          </div>
                        </div>
                        <div className="text-sm font-bold text-gray-900">
                          ${((item.unit_price || 0) * item.quantity).toFixed(2)}
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
