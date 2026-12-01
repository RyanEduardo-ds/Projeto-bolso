
export function formatCurrency(value) {
    return (Number(value) || 0).toLocaleString('pt-BR', {
        style: 'currency',
        currency: 'BRL',
    });
}

// Converte valores digitados com vírgula para número.
export function parseCurrency(value) {
    return Number(String(value).replace(',', '.'));
}

// Formata datas para o padrão brasileiro.
export function formatDate(value) {
    return value
        ? new Date(value).toLocaleDateString('pt-BR')
        : '';
}
