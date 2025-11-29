// TypeScript type definitions for Cookie Shop application

export type ThemeId = 'natal' | 'pascoa' | 'dia_maes' | 'sao_joao' | 'padrao';

export interface Product {
    id: string;
    title: string;
    price: number;
    description: string;
    image: string;
    category: string;
    available: boolean;
}

export interface Config {
    theme: ThemeId;
    deadlineDate: string;
    deadlineText: string;
}

export interface Notification {
    msg: string;
    isError: boolean;
}

export type ViewMode = 'client' | 'admin';
