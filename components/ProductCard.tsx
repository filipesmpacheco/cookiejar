import React from 'react';
import { ShoppingBag } from 'lucide-react';
import { Product } from '@/types';
import { Theme } from '@/config/themes';
import { WHATSAPP_NUMBER } from '@/config/constants';
import { formatMoney } from '@/lib/utils';

interface ProductCardProps {
  product: Product;
  theme: Theme;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, theme }) => {
  const whatsappMessage = `Olá! Gostaria de encomendar o produto: ${product.title}`;
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(whatsappMessage)}`;

  return (
    <div 
      className={`${theme.colors.cardBg} rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden group ${theme.decoration} flex flex-col`}
    >
      {/* Product Image */}
      <div className="h-64 overflow-hidden relative bg-gray-100">
        <img 
          src={product.image} 
          alt={product.title} 
          className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
          onError={(e) => { 
            (e.target as HTMLImageElement).src = 'https://placehold.co/400?text=Nonna+Lu'; 
          }}
        />
        <div className="absolute top-3 right-3 bg-white/90 backdrop-blur px-3 py-1 rounded-full shadow text-sm font-bold text-gray-800">
          {formatMoney(product.price)}
        </div>
      </div>

      {/* Card Content */}
      <div className="p-6 flex flex-col flex-1 relative">
        {/* Background Pattern decorativo */}
        <div className={`absolute inset-0 ${theme.colors.primary} ${theme.pattern} pointer-events-none`}></div>
        
        <div className="relative z-10 flex flex-col h-full">
          <div className="mb-auto">
            <span className="text-xs font-bold tracking-wider text-gray-400 uppercase mb-1 block">
              {product.category}
            </span>
            <h3 className={`text-xl font-serif font-bold ${theme.colors.primaryText} mb-2`}>
              {product.title}
            </h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              {product.description}
            </p>
          </div>
          
          <div className="mt-6 pt-4 border-t border-gray-100">
            <a 
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className={`w-full py-3 ${theme.colors.primary} bg-opacity-10 ${theme.colors.primaryText} rounded-xl font-bold hover:bg-opacity-20 transition-all flex items-center justify-center gap-2`}
            >
              <ShoppingBag size={18} /> Encomendar
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
