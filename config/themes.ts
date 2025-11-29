import React from 'react';
import {
    ShoppingBag,
    Gift,
    Rabbit,
    Heart,
    Flag
} from 'lucide-react';
import { ThemeId } from '@/types';

export interface Theme {
    id: ThemeId;
    label: string;
    colors: {
        bg: string;
        primary: string;
        primaryText: string;
        secondary: string;
        accent: string;
        cardBg: string;
    };
    icon: React.ComponentType<{ size?: number; className?: string }>;
    decoration: string;
    pattern: string;
}

export const THEMES: Record<ThemeId, Theme> = {
    natal: {
        id: 'natal',
        label: 'Natal',
        colors: {
            bg: 'bg-[#FFF8F0]', // Creme suave
            primary: 'bg-[#7D1C1C]', // Vermelho Vinho (da logo)
            primaryText: 'text-[#7D1C1C]',
            secondary: 'bg-[#155724]', // Verde Floresta
            accent: 'text-[#D4AF37]', // Dourado
            cardBg: 'bg-white',
        },
        icon: Gift,
        decoration: 'border-t-4 border-[#7D1C1C]',
        pattern: 'opacity-5' // Simulação de textura
    },
    pascoa: {
        id: 'pascoa',
        label: 'Páscoa',
        colors: {
            bg: 'bg-[#FFFBF0]',
            primary: 'bg-[#D97706]', // Laranja suave
            primaryText: 'text-[#D97706]',
            secondary: 'bg-[#10B981]',
            accent: 'text-[#F59E0B]',
            cardBg: 'bg-white',
        },
        icon: Rabbit,
        decoration: 'border-t-4 border-[#D97706]',
        pattern: 'opacity-5'
    },
    dia_maes: {
        id: 'dia_maes',
        label: 'Dia das Mães',
        colors: {
            bg: 'bg-[#FFF0F5]',
            primary: 'bg-[#DB2777]', // Rosa escuro
            primaryText: 'text-[#DB2777]',
            secondary: 'bg-[#FBCFE8]',
            accent: 'text-[#BE185D]',
            cardBg: 'bg-white',
        },
        icon: Heart,
        decoration: 'border-t-4 border-[#DB2777]',
        pattern: 'opacity-5'
    },
    sao_joao: {
        id: 'sao_joao',
        label: 'São João',
        colors: {
            bg: 'bg-[#FFFBEB]',
            primary: 'bg-[#EA580C]', // Laranja Fogueira
            primaryText: 'text-[#EA580C]',
            secondary: 'bg-[#0EA5E9]', // Azul Céu
            accent: 'text-[#FACC15]', // Amarelo
            cardBg: 'bg-white',
        },
        icon: Flag,
        decoration: 'border-dashed border-t-4 border-[#EA580C]',
        pattern: 'opacity-10'
    },
    padrao: {
        id: 'padrao',
        label: 'Clássico',
        colors: {
            bg: 'bg-[#F9FAFB]',
            primary: 'bg-[#4B5563]',
            primaryText: 'text-[#374151]',
            secondary: 'bg-[#9CA3AF]',
            accent: 'text-[#1F2937]',
            cardBg: 'bg-white',
        },
        icon: ShoppingBag,
        decoration: 'border-t-4 border-gray-600',
        pattern: 'opacity-0'
    }
};

export const getTheme = (themeId: ThemeId): Theme => {
    return THEMES[themeId] || THEMES.natal;
};
