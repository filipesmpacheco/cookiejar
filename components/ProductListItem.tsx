import React from 'react';
import { Edit3, Trash2, ToggleLeft, ToggleRight } from 'lucide-react';
import { Product } from '@/types';
import { Theme } from '@/config/themes';
import { formatMoney } from '@/lib/utils';

interface ProductListItemProps {
  product: Product;
  theme: Theme;
  onToggleAvailability: (product: Product) => void;
  onEdit: (product: Product) => void;
  onDelete: (id: string) => void;
}

export const ProductListItem: React.FC<ProductListItemProps> = ({
  product,
  theme,
  onToggleAvailability,
  onEdit,
  onDelete
}) => {
  return (
    <div className="p-4 flex items-center gap-4 hover:bg-gray-50 transition-colors">
      {/* Product Thumbnail */}
      <div className="h-16 w-16 rounded-md bg-gray-200 overflow-hidden flex-shrink-0 border border-gray-200 relative">
        <img 
          src={product.image} 
          alt={product.title} 
          className="h-full w-full object-cover" 
          onError={(e) => { 
            (e.target as HTMLImageElement).src = 'https://placehold.co/100?text=Sem+Foto'; 
          }} 
        />
        {!product.available && (
          <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
            <span className="text-white text-[10px] font-bold">OFF</span>
          </div>
        )}
      </div>
      
      {/* Product Info */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <h4 className="font-bold text-gray-800 truncate">{product.title}</h4>
          <span className={`text-[10px] px-2 py-0.5 rounded-full ${
            product.available ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
          }`}>
            {product.available ? 'Visível' : 'Indisponível'}
          </span>
        </div>
        <p className="text-sm text-gray-500 truncate">{product.description}</p>
        <p className={`text-sm font-semibold ${theme.colors.primaryText}`}>
          {formatMoney(product.price)}
        </p>
      </div>

      {/* Action Buttons */}
      <div className="flex items-center gap-2">
        <button 
          onClick={() => onToggleAvailability(product)}
          title={product.available ? "Desativar Produto" : "Ativar Produto"}
          className={`p-2 rounded-full ${
            product.available 
              ? 'text-green-600 bg-green-50 hover:bg-green-100' 
              : 'text-gray-400 bg-gray-100 hover:bg-gray-200'
          }`}
        >
          {product.available ? <ToggleRight size={24} /> : <ToggleLeft size={24} />}
        </button>
        <button 
          onClick={() => onEdit(product)}
          className="p-2 text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-full"
        >
          <Edit3 size={18} />
        </button>
        <button 
          onClick={() => onDelete(product.id)}
          className="p-2 text-red-600 bg-red-50 hover:bg-red-100 rounded-full"
        >
          <Trash2 size={18} />
        </button>
      </div>
    </div>
  );
};
