import React from 'react';
import { Product, Config } from '@/types';
import { Theme } from '@/config/themes';
import { ProductCard } from './ProductCard';

interface ClientPortfolioProps {
  products: Product[];
  config: Config;
  theme: Theme;
}

export const ClientPortfolio: React.FC<ClientPortfolioProps> = ({
  products,
  config,
  theme
}) => {
  const availableProducts = products.filter(p => p.available);
  
  // Extract event name from deadline text
  const eventName = config.deadlineText.includes('Encomendas') 
    ? config.deadlineText.replace('Encomendas de ', '') 
    : config.deadlineText;

  return (
    <div className="animate-fade-in">
      {/* Título da Seção */}
      <div className="text-center mb-10 relative">
        <span className={`absolute top-1/2 left-0 w-full h-px ${theme.colors.primary} opacity-20 transform -translate-y-1/2 z-0`}></span>
        <h2 className={`relative inline-block px-6 bg-[#FFF8F0] ${theme.colors.primaryText} font-serif text-3xl italic z-10`}>
          Cardápio de {eventName}
        </h2>
      </div>

      {/* GRID DE PRODUTOS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {availableProducts.map(product => (
          <ProductCard
            key={product.id}
            product={product}
            theme={theme}
          />
        ))}
      </div>

      {/* AVISO DE PAGAMENTO */}
      <div className="mt-16 text-center max-w-2xl mx-auto">
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-orange-100">
          <h4 className={`font-serif text-xl ${theme.colors.primaryText} mb-4`}>
            Informações Importantes
          </h4>
          <p className="text-gray-600 mb-2">
            Deverá ser feito o pagamento de <strong>50% do valor</strong> ao realizar a encomenda e os outros 50% na entrega.
          </p>
          <p className="text-gray-500 text-sm italic">
            Produtos artesanais, exclusivos, feitos com amor de vó.
          </p>
        </div>
      </div>

      {/* RODAPÉ */}
      <footer className="mt-16 border-t border-orange-200 py-8 text-center text-gray-500 text-sm">
        <div className="flex items-center justify-center gap-2 mb-2 opacity-50">
          <theme.icon size={24} />
        </div>
        <p>&copy; 2025 Nonna Lu Biscoitos Artesanais.</p>
        <p className="text-xs mt-1">Desenvolvido com carinho.</p>
      </footer>
    </div>
  );
};
