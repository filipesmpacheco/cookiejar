import React from 'react';
import { Product } from '@/types';
import { Theme } from '@/config/themes';
import { CATEGORIES } from '@/config/constants';

interface ProductFormProps {
  product: Product | null;
  theme: Theme;
  onSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
  onCancel: () => void;
}

export const ProductForm: React.FC<ProductFormProps> = ({
  product,
  theme,
  onSubmit,
  onCancel
}) => {
  const p: Partial<Product> = product || {};

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700">Nome do Produto</label>
        <input 
          required 
          name="title" 
          defaultValue={p.title || ''} 
          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-red-500 focus:ring-red-500 border p-2" 
        />
      </div>
      
      <div>
        <label className="block text-sm font-medium text-gray-700">Preço (R$)</label>
        <input 
          required 
          type="number" 
          step="0.01" 
          name="price" 
          defaultValue={p.price || 0} 
          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-red-500 focus:ring-red-500 border p-2" 
        />
      </div>
      
      <div>
        <label className="block text-sm font-medium text-gray-700">Descrição</label>
        <textarea 
          required 
          name="description" 
          defaultValue={p.description || ''} 
          rows={3} 
          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-red-500 focus:ring-red-500 border p-2" 
        />
      </div>
      
      <div>
        <label className="block text-sm font-medium text-gray-700">URL da Imagem</label>
        <input 
          required 
          name="image" 
          defaultValue={p.image || ''} 
          placeholder="https://..." 
          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-red-500 focus:ring-red-500 border p-2" 
        />
        <p className="text-xs text-gray-500 mt-1">Cole o link da imagem hospedada.</p>
      </div>
      
      <div>
        <label className="block text-sm font-medium text-gray-700">Categoria</label>
        <select 
          name="category" 
          defaultValue={p.category || 'Lembrancinhas'} 
          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-red-500 focus:ring-red-500 border p-2"
        >
          {CATEGORIES.map(cat => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
      </div>
      
      <div className="flex items-center gap-2 mt-4">
        <input 
          type="checkbox" 
          name="available" 
          id="avail" 
          defaultChecked={p.available !== false} 
          className="h-4 w-4 text-red-600 focus:ring-red-500 border-gray-300 rounded"
        />
        <label htmlFor="avail" className="text-sm text-gray-700">
          Disponível para venda imediata
        </label>
      </div>

      <div className="pt-4 flex gap-3">
        <button 
          type="button" 
          onClick={onCancel} 
          className="flex-1 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
        >
          Cancelar
        </button>
        <button 
          type="submit" 
          className={`flex-1 py-2 ${theme.colors.primary} text-white rounded-md hover:opacity-90`}
        >
          Salvar
        </button>
      </div>
    </form>
  );
};
