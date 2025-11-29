// Utility functions

/**
 * Format a number as Brazilian Real currency
 */
export const formatMoney = (value: number): string => {
    return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
};

/**
 * Format a date string to Brazilian format
 */
export const formatDate = (dateString: string): string => {
    return new Date(dateString).toLocaleDateString('pt-BR');
};

/**
 * Merge class names conditionally
 */
export const cn = (...classes: (string | boolean | undefined)[]): string => {
    return classes.filter(Boolean).join(' ');
};
