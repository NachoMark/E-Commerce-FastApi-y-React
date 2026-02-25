import { useAddToCart } from '../../cart/hooks/useAddToCart'; 
import type { Product } from '../types';
import { Link } from 'react-router-dom';

interface Props {
  product: Product;
}

export const ProductCard = ({ product }: Props) => {

  const { mutate, isPending } = useAddToCart();

  return (
    <div className="flex flex-col overflow-hidden transition-all duration-300 bg-white border border-gray-100 rounded-2xl shadow-sm hover:shadow-xl hover:-translate-y-1 group">
      
      <Link to={`/product/${product.id}`} className="relative block overflow-hidden bg-gray-50 aspect-square">
        {product.stock_actual <= 0 && (
          <span className="absolute z-10 px-3 py-1 text-xs font-bold tracking-wider text-white uppercase bg-red-500 rounded-full shadow-sm top-3 left-3">
            Agotado
          </span>
        )}
        <img 
          src={product.image_url} 
          alt={product.name} 
          className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-105" 
        />
      </Link>
      
      <div className="flex flex-col flex-1 p-5">
        <Link to={`/product/${product.id}`} className="block mb-1">
          <h3 className="text-lg font-bold text-gray-900 truncate transition-colors hover:text-blue-600">
            {product.name}
          </h3>
        </Link>
        <p className="mb-4 text-sm text-gray-500 line-clamp-2 min-h-10">
          {product.description || 'Sin descripción disponible.'}
        </p>
        
        <div className="mt-auto">
          <div className="flex items-center justify-between mb-4">
            <span className="text-2xl font-extrabold tracking-tight text-blue-600">
              ${product.price.toFixed(2)}
            </span>
            <span className="text-xs font-medium text-gray-400 bg-gray-100 px-2 py-1 rounded-md">
              Stock: {product.stock_actual}
            </span>
          </div>
          
          <button 
            onClick={() => mutate({ product_id: product.id })}
            disabled={product.stock_actual <= 0 || isPending}
            className="flex items-center justify-center w-full px-4 py-2.5 text-sm font-bold text-white transition-all bg-blue-600 rounded-xl hover:bg-blue-700 active:scale-95 disabled:bg-gray-100 disabled:text-gray-400 disabled:active:scale-100 disabled:cursor-not-allowed"
          >
            {isPending ? (
               <>
                 <svg className="w-4 h-4 mr-2 animate-spin" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                 Agregando...
               </>
            ) : product.stock_actual > 0 ? (
               <>
                 <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"></path></svg>
                 Agregar
               </>
            ) : (
              'Sin Stock'
            )}
          </button>
        </div>
      </div>
    </div>
  );
};