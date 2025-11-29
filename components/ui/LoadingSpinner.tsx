import React from 'react';

export const LoadingSpinner: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#FFF8F0] flex flex-col items-center justify-center p-4">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#7D1C1C]"></div>
      <p className="mt-4 text-[#7D1C1C] font-serif italic text-lg">
        Preparando a fornada da Nonna Lu...
      </p>
    </div>
  );
};
