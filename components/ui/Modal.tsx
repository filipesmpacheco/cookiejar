import React from 'react';
import { X } from 'lucide-react';
import { Theme } from '@/config/themes';

interface ModalProps {
  children: React.ReactNode;
  onClose: () => void;
  title: string;
  theme: Theme;
}

export const Modal: React.FC<ModalProps> = ({ children, onClose, title, theme }) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md max-h-[90vh] overflow-y-auto">
        <div className={`p-4 ${theme.colors.primary} flex justify-between items-center rounded-t-2xl`}>
          <h2 className="text-white font-bold text-lg">{title}</h2>
          <button 
            onClick={onClose} 
            className="text-white hover:bg-white/20 p-1 rounded-full transition-colors"
          >
            <X size={24} />
          </button>
        </div>
        <div className="p-6">
          {children}
        </div>
      </div>
    </div>
  );
};
