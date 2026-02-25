import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useProduct } from '../hooks/useProducts';
import { useAddToCart } from '../../cart/hooks/useAddToCart'; // 🔴 1. Importamos el hook

export const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [quantity, setQuantity] = useState(1);

  // 🔴 2. Usamos nuestros Custom Hooks limpios
  const { data: product, isLoading, isError } = useProduct(Number(id));
  const { mutate: addProductToCart, isPending } = useAddToCart();

  if (isLoading) return (
    <div className="flex flex-col items-center justify-center min-h-[60vh]">
      <div className="w-12 h-12 mb-4 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin"></div>
      <p className="text-xl font-medium text-gray-500">Cargando detalles...</p>
    </div>
  );

  if (isError || !product) return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] px-4">
      <div className="max-w-md p-8 text-center bg-red-50 border border-red-100 rounded-2xl">
        <span className="block mb-4 text-4xl">😕</span>
        <h3 className="text-xl font-semibold text-red-600">Producto no encontrado</h3>
        <p className="mt-2 text-red-500">Parece que el producto que buscas no existe o ha sido eliminado.</p>
        <button onClick={() => navigate('/')} className="mt-6 font-medium text-blue-600 hover:underline">
          Volver al catálogo
        </button>
      </div>
    </div>
  );

  const handleDecrease = () => setQuantity(q => (q > 1 ? q - 1 : 1));
  const handleIncrease = () => setQuantity(q => (q < product.stock_actual ? q + 1 : q));

  const handleAddToCart = () => {
    // 🔴 3. Disparamos la mutación pasando el ID y la cantidad seleccionada
    addProductToCart({ product_id: product.id, quantity });
  };

  return (
    <div className="max-w-7xl px-4 py-10 mx-auto sm:px-6 lg:px-8">
      
      {/* Botón de retroceso moderno */}
      <button 
        onClick={() => navigate(-1)} 
        className="inline-flex items-center mb-8 text-sm font-medium text-gray-500 transition-colors group hover:text-blue-600"
      >
        <svg className="w-5 h-5 mr-2 transition-transform transform group-hover:-translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path></svg>
        Volver al catálogo
      </button>

      <div className="flex flex-col gap-12 lg:flex-row">
        
        {/* Lado izquierdo: Imagen */}
        <div className="w-full lg:w-1/2">
          <div className="flex items-center justify-center p-4 relative overflow-hidden border border-gray-100 bg-gray-50 rounded-3xl sm:p-8">
             <img 
              src={product.image_url || 'https://via.placeholder.com/600'} 
              alt={product.name} 
              className="object-contain w-full h-auto transition-transform duration-500 max-h-125 drop-shadow-xl hover:scale-105"
            />
            <span className="absolute px-3 py-1 text-xs font-bold tracking-wider text-gray-600 uppercase bg-white rounded-full shadow-sm top-6 left-6">
              Destacado
            </span>
          </div>
        </div>

        {/* Lado derecho: Detalles y Controles */}
        <div className="flex flex-col justify-center w-full lg:w-1/2 lg:pl-8">
          
          <h1 className="mb-4 text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl">
            {product.name}
          </h1>
          
          <div className="flex items-baseline mb-8">
            <p className="text-4xl font-bold tracking-tight text-blue-600">
              ${product.price.toFixed(2)}
            </p>
            <span className="ml-2 text-sm font-medium text-gray-500">/ unidad</span>
          </div>
          
          <div className="mb-8 prose prose-blue">
            <p className="text-lg leading-relaxed text-gray-600">
              {product.description || 'Este producto no cuenta con una descripción detallada por el momento.'}
            </p>
          </div>

          <div className="mb-8">
            {product.stock_actual > 0 ? (
              <div className="inline-flex items-center px-4 py-2 border border-green-200 bg-green-50 rounded-full">
                <span className="w-2 h-2 mr-2 bg-green-500 rounded-full animate-pulse"></span>
                <p className="text-sm font-semibold text-green-700">
                  En stock ({product.stock_actual} disponibles)
                </p>
              </div>
            ) : (
              <div className="inline-flex items-center px-4 py-2 border border-red-200 bg-red-50 rounded-full">
                <span className="w-2 h-2 mr-2 bg-red-500 rounded-full"></span>
                <p className="text-sm font-semibold text-red-700">Agotado temporalmente</p>
              </div>
            )}
          </div>

          {/* Selector de Cantidad y Botón de Compra */}
          {product.stock_actual > 0 && (
            <div className="flex flex-col items-stretch gap-4 pt-6 border-t border-gray-100 sm:flex-row">
              
              {/* Control de cantidad */}
              <div className="flex items-center justify-between w-full p-1 bg-white border-2 border-gray-200 sm:w-auto rounded-2xl">
                <button 
                  onClick={handleDecrease} 
                  className="p-3 text-gray-500 transition-colors hover:text-blue-600 hover:bg-blue-50 rounded-xl"
                  aria-label="Disminuir"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 12H4"></path></svg>
                </button>
                <span className="w-16 text-xl font-bold text-center text-gray-900">
                  {quantity}
                </span>
                <button 
                  onClick={handleIncrease} 
                  className="p-3 text-gray-500 transition-colors hover:text-blue-600 hover:bg-blue-50 rounded-xl"
                  aria-label="Aumentar"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4"></path></svg>
                </button>
              </div>
              
              {/* Botón de Agregar (Usando isPending) */}
              <button 
                onClick={handleAddToCart}
                disabled={isPending}
                className="flex items-center justify-center flex-1 px-8 py-4 text-lg font-bold text-white transition-all transform bg-blue-600 shadow-sm rounded-2xl hover:bg-blue-700 hover:shadow-lg hover:-translate-y-1 disabled:bg-gray-400 disabled:transform-none disabled:shadow-none"
              >
                {isPending ? (
                  <>
                    <svg className="w-5 h-5 mr-3 text-white animate-spin" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                    Agregando...
                  </>
                ) : (
                  <>
                    <svg className="w-6 h-6 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"></path></svg>
                    Agregar al carrito
                  </>
                )}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};