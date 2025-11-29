import React from 'react';
import { Settings, LogOut } from 'lucide-react';
import { Theme } from '@/config/themes';
import { ViewMode } from '@/types';

interface HeaderProps {
  view: ViewMode;
  setView: (view: ViewMode) => void;
  theme: Theme;
}

export const Header: React.FC<HeaderProps> = ({ view, setView, theme }) => {
  return (
    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md shadow-sm border-b border-orange-100">
      <div className="max-w-6xl mx-auto px-4 py-3 flex justify-between items-center">
        <div className="flex items-center gap-2 md:gap-4">
          {/* LOGO - Using styled text */}
          <div className="flex flex-col">
            <span className={`font-serif text-2xl md:text-3xl font-bold ${theme.colors.primaryText} leading-none`}>
              nonna lu
            </span>
            <span className="text-xs text-stone-500 tracking-widest uppercase">
              Biscoitos Artesanais
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {view === 'admin' ? (
            <button 
              onClick={() => setView('client')}
              className="flex items-center gap-2 px-4 py-2 text-sm bg-gray-200 hover:bg-gray-300 text-gray-800 rounded-full transition-colors"
            >
              <LogOut size={16} /> 
              <span className="hidden md:inline">Sair do Admin</span>
            </button>
          ) : (
            <button 
              onClick={() => setView('admin')}
              className={`flex items-center gap-2 px-4 py-2 text-sm ${theme.colors.primary} text-white rounded-full shadow-lg hover:opacity-90 transition-all`}
            >
              <Settings size={16} /> 
              <span className="hidden md:inline">Área do Vendedor</span>
            </button>
          )}
        </div>
      </div>
      
      {/* Decorative theme border */}
      <div className={`h-1 w-full ${theme.colors.primary}`}></div>
    </header>
  );
};
