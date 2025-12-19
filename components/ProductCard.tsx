import React from 'react';
import { Heart } from 'lucide-react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  return (
    <div className="bg-white rounded-lg p-2 group hover:shadow-xl transition-shadow duration-300">
      <div className="relative aspect-[4/5] rounded-md overflow-hidden mb-4 bg-gray-100">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          {product.badges?.map((badge, idx) => (
            <span
              key={idx}
              className={`${badge.color} text-white text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-wider`}
            >
              {badge.text}
            </span>
          ))}
        </div>

        {/* Wishlist Button */}
        <button className="absolute top-3 right-3 w-8 h-8 bg-white rounded-full flex items-center justify-center hover:bg-gray-50 transition shadow-sm">
          <Heart size={16} className="text-gray-600 hover:text-berna-red" />
        </button>
      </div>

      <div className="space-y-1">
        <span className="text-xs text-berna-red font-medium">{product.category}</span>
        <h3 className="font-bold text-gray-900 leading-tight group-hover:text-berna-red transition-colors">{product.name}</h3>
        <div className="flex items-center gap-2 pt-1">
          <span className="text-base font-bold text-berna-red">R$ {product.price.toFixed(2).replace('.', ',')}</span>
          {product.originalPrice && (
            <span className="text-sm text-gray-400 line-through">R$ {product.originalPrice.toFixed(2).replace('.', ',')}</span>
          )}
        </div>
      </div>

      <button className="w-full mt-4 bg-black text-white text-sm font-medium py-3 rounded hover:bg-gray-800 transition">
        Adicionar ao Carrinho
      </button>
    </div>
  );
};

export default ProductCard;