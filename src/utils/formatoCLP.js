
export const formatCurrency = (value) => {
    const number = parseFloat(value);
    if (isNaN(number)) {
        return '$ 0';
    }

    return new Intl.NumberFormat('es-CL', {
        style: 'currency',
        currency: 'CLP',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
    }).format(number);
};