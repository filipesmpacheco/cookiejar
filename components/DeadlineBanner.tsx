import React from 'react';
import { Calendar, Phone } from 'lucide-react';
import { Theme } from '@/config/themes';
import { Config } from '@/types';
import { WHATSAPP_NUMBER } from '@/config/constants';
import { formatDate } from '@/lib/utils';

interface DeadlineBannerProps {
  config: Config;
  theme: Theme;
}

export const DeadlineBanner: React.FC<DeadlineBannerProps> = ({ config, theme }) => {
  const ThemeIcon = theme.icon;
  
  return (
    <div className="mb-8 md:mb-12">
      <div className={`rounded-2xl p-6 md:p-8 ${theme.colors.secondary} bg-opacity-10 border border-opacity-20 border-current relative overflow-hidden`}>
        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
          <div>
            <h2 className={`text-2xl md:text-3xl font-serif font-bold ${theme.colors.primaryText} mb-2`}>
              {config.deadlineText}
            </h2>
            <p className="text-gray-700 flex items-center justify-center md:justify-start gap-2 text-lg">
              <Calendar className={theme.colors.primaryText} />
              Encomendas até <span className="font-bold">{formatDate(config.deadlineDate)}</span>
            </p>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-sm uppercase tracking-wide text-gray-500 mb-1">Fale Conosco</span>
            <a 
              href={`https://wa.me/${WHATSAPP_NUMBER}`} 
              target="_blank" 
              rel="noreferrer" 
              className={`flex items-center gap-2 px-6 py-3 ${theme.colors.primary} text-white rounded-full font-bold shadow-md hover:scale-105 transition-transform`}
            >
              <Phone size={18} /> (88) 98146-1555
            </a>
          </div>
        </div>
        {/* Decorative background icon */}
        <ThemeIcon 
          className={`absolute -right-6 -bottom-6 text-current opacity-10 w-48 h-48 pointer-events-none ${theme.colors.primaryText}`} 
        />
      </div>
    </div>
  );
};
