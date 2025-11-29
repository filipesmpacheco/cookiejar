import { Product, Config } from '@/types';

// Product categories
export const CATEGORIES = [
    'Lembrancinhas',
    'Caixas',
    'Latas',
    'Presentes'
] as const;

// WhatsApp contact
export const WHATSAPP_NUMBER = '5588981461555';

// Default configuration
export const DEFAULT_CONFIG: Config = {
    theme: 'natal',
    deadlineDate: '2025-12-08',
    deadlineText: 'Encomendas de Natal'
};

// Mock data for development (no Firebase)
export const MOCK_PRODUCTS: Product[] = [
    {
        id: '1',
        title: "Feliz Natal",
        price: 5.00,
        description: "1 biscoito tradicional com cartão postal natalino.",
        image: "https://placehold.co/400x400/7D1C1C/FFF8F0?text=Biscoito+Cartao",
        category: "Lembrancinhas",
        available: true,
    },
    {
        id: '2',
        title: "Árvore Natalina",
        price: 7.00,
        description: "30g de biscoito tradicional em caixa natalina de papel.",
        image: "https://placehold.co/400x400/155724/FFFFFF?text=Arvore+30g",
        category: "Caixas",
        available: true,
    },
    {
        id: '3',
        title: "Lata Perolada",
        price: 15.00,
        description: "100g de biscoito tradicional em pote de plástico perolado com laço.",
        image: "https://placehold.co/400x400/FFF8F0/7D1C1C?text=Pote+Perolado",
        category: "Presentes",
        available: true,
    },
];
