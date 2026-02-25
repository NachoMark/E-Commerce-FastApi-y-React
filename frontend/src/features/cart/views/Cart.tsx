import { Link } from "react-router-dom";
import type { Product } from "../../products/types";
import { useCart } from "../hooks/useCart";
import { useProducts } from "../../products/hooks/useProducts";
import { useCheckout } from "../hooks/useCheckout";
export const Cart = () => {
  const { mutate: handleCheckout, isPending: isCheckingOut } = useCheckout();
  const { data: cartItems, isLoading: loadingCart } = useCart();
  const { data: products, isLoading: loadingProducts } = useProducts();
  if (loadingCart || loadingProducts)
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh]">
        <div className="w-12 h-12 mb-4 border-4 border-blue-200 rounded-full border-t-blue-600 animate-spin"></div>
        <p className="text-xl font-medium text-gray-500">
          Preparando tu carrito...
        </p>
      </div>
    );

  let total = 0;
  const cartDetails = cartItems?.map((item) => {
    const product = products?.find((p: Product) => p.id === item.product_id);
    if (product) {
      total += product.price * item.quantity;
    }
    return { ...item, product };
  });

  return (
    <div className="max-w-5xl px-4 py-10 mx-auto sm:px-6 lg:px-8">
      <div className="mb-10">
        <h1 className="text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
          Tu Carrito de Compras
        </h1>
        <p className="mt-2 text-lg text-gray-500">
          Revisa tus productos antes de finalizar el pago.
        </p>
      </div>

      {!cartDetails || cartDetails.length === 0 ? (
        <div className="flex flex-col items-center justify-center p-12 text-center border border-dashed bg-gray-50 border-gray-300 rounded-3xl">
          <span className="block mb-6 text-6xl">🛒</span>
          <h3 className="mb-2 text-2xl font-bold text-gray-900">
            Tu carrito está vacío
          </h3>
          <p className="mb-8 text-gray-500">
            ¡Parece que aún no has agregado nada! Explora nuestro catálogo para
            encontrar productos increíbles.
          </p>
          <Link
            to="/"
            className="px-8 py-3 font-bold text-white transition-all bg-blue-600 rounded-xl hover:bg-blue-700 hover:-translate-y-1 hover:shadow-lg"
          >
            Explorar Catálogo
          </Link>
        </div>
      ) : (
        <div className="overflow-hidden bg-white border border-gray-100 shadow-sm rounded-3xl">
          <ul className="divide-y divide-gray-100">
            {cartDetails.map((item) => (
              <li
                key={item.id}
                className="flex flex-col p-6 transition-colors sm:flex-row sm:items-center hover:bg-gray-50 gap-6"
              >
                <div className="shrink-0 w-24 h-24 overflow-hidden bg-gray-100 border border-gray-200 rounded-2xl">
                  <img
                    src={
                      item.product?.image_url
                    }
                    alt={item.product?.name}
                    className="object-cover w-full h-full"
                  />
                </div>

                <div className="flex-1">
                  <h3 className="text-xl font-bold text-gray-900">
                    {item.product?.name || "Producto desconocido"}
                  </h3>
                  <div className="flex items-center mt-2 text-sm text-gray-500">
                    <span className="px-2 py-1 bg-gray-100 rounded-lg">
                      Cantidad:{" "}
                      <strong className="text-gray-900">{item.quantity}</strong>
                    </span>
                  </div>
                </div>

                <div className="text-right">
                  <p className="text-2xl font-extrabold tracking-tight text-blue-600">
                    ${((item.product?.price || 0) * item.quantity).toFixed(2)}
                  </p>
                  <p className="text-sm text-gray-400">
                    ${item.product?.price?.toFixed(2)} c/u
                  </p>
                </div>
              </li>
            ))}
          </ul>

          <div className="flex flex-col items-center justify-between p-8 border-t border-gray-100 bg-gray-50 sm:flex-row gap-6">
            <div className="text-center sm:text-left">
              <p className="text-sm font-medium text-gray-500 uppercase tracking-wider">
                Total a pagar
              </p>
              <p className="text-4xl font-extrabold tracking-tight text-gray-900">
                ${total.toFixed(2)}
              </p>
            </div>

            <button
              // 🔴 USAMOS LA FUNCIÓN Y EL ESTADO DEL HOOK
              onClick={() => handleCheckout()}
              disabled={isCheckingOut}
              className="flex items-center justify-center w-full sm:w-auto px-10 py-4 text-lg font-bold text-white transition-all transform bg-green-600 rounded-2xl hover:bg-green-700 hover:-translate-y-1 hover:shadow-lg disabled:bg-gray-400 disabled:transform-none disabled:shadow-none"
            >
              {isCheckingOut ? (
                <>
                  <svg
                    className="w-5 h-5 mr-3 text-white animate-spin"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    ></circle>
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    ></path>
                  </svg>
                  Procesando Pago...
                </>
              ) : (
                <>
                  <svg
                    className="w-6 h-6 mr-2"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z"
                    ></path>
                  </svg>
                  Finalizar Compra
                </>
              )}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
