import React from 'react';
import { Settings, ShoppingBag, Plus } from 'lucide-react';
import { Product, Config, ThemeId } from '@/types';
import { Theme, THEMES } from '@/config/themes';
import { ProductListItem } from './ProductListItem';
import { ProductForm } from './ProductForm';
import { Modal } from './ui/Modal';

interface AdminDashboardProps {
  products: Product[];
  config: Config;
  theme: Theme;
  editingProduct: Product | null;
  isAddingNew: boolean;
  onConfigUpdate: (newConfig: Partial<Config>) => void;
  onToggleAvailability: (product: Product) => void;
  onEditProduct: (product: Product) => void;
  onDeleteProduct: (id: string) => void;
  onSaveProduct: (e: React.FormEvent<HTMLFormElement>) => void;
  onCancelEdit: () => void;
  onAddNew: () => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  products,
  config,
  theme,
  editingProduct,
  isAddingNew,
  onConfigUpdate,
  onToggleAvailability,
  onEditProduct,
  onDeleteProduct,
  onSaveProduct,
  onCancelEdit,
  onAddNew
}) => {
  return (
    <div className="animate-fade-in">
      {/* PAINEL DE CONTROLE RÁPIDO */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        {/* Configuration Panel */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-orange-100">
          <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
            <Settings size={18}/> Configurações da Loja
          </h3>
          
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">
                Tema da Loja
              </label>
              <select 
                value={config.theme} 
                onChange={(e) => onConfigUpdate({ theme: e.target.value as ThemeId })}
                className="w-full p-2 border rounded bg-gray-50 text-gray-800 focus:ring-2 ring-red-200 outline-none transition-all"
              >
                {Object.values(THEMES).map(t => (
                  <option key={t.id} value={t.id}>{t.label}</option>
                ))}
              </select>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">
                  Data Limite
                </label>
                <input 
                  type="date" 
                  value={config.deadlineDate} 
                  onChange={(e) => onConfigUpdate({ deadlineDate: e.target.value })}
                  className="w-full p-2 border rounded bg-gray-50"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">
                  Título do Evento
                </label>
                <input 
                  type="text" 
                  value={config.deadlineText} 
                  onChange={(e) => onConfigUpdate({ deadlineText: e.target.value })}
                  className="w-full p-2 border rounded bg-gray-50"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Product Count Card */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-orange-100 flex flex-col justify-center items-center text-center">
          <div className="p-4 bg-green-100 rounded-full mb-3 text-green-700">
            <ShoppingBag size={32} />
          </div>
          <h3 className="text-2xl font-bold text-gray-800">{products.length}</h3>
          <p className="text-gray-500">Produtos no Catálogo</p>
          <button 
            onClick={onAddNew}
            className={`mt-4 w-full py-2 px-4 ${theme.colors.primary} text-white rounded-lg flex items-center justify-center gap-2 hover:opacity-90`}
          >
            <Plus size={18} /> Adicionar Novo Produto
          </button>
        </div>
      </div>

      {/* LISTA DE PRODUTOS ADMIN */}
      <div className="bg-white rounded-xl shadow-sm border border-orange-100 overflow-hidden">
        <div className="p-4 bg-gray-50 border-b border-gray-100 flex justify-between items-center">
          <h3 className="font-bold text-gray-700">Gerenciar Estoque</h3>
        </div>
        <div className="divide-y divide-gray-100">
          {products.map(product => (
            <ProductListItem
              key={product.id}
              product={product}
              theme={theme}
              onToggleAvailability={onToggleAvailability}
              onEdit={onEditProduct}
              onDelete={onDeleteProduct}
            />
          ))}
        </div>
      </div>

      {/* MODAL FOR ADD/EDIT */}
      {(editingProduct || isAddingNew) && (
        <Modal 
          title={editingProduct ? "Editar Produto" : "Novo Produto"} 
          onClose={onCancelEdit}
          theme={theme}
        >
          <ProductForm
            product={editingProduct}
            theme={theme}
            onSubmit={onSaveProduct}
            onCancel={onCancelEdit}
          />
        </Modal>
      )}
    </div>
  );
};
