
export const validarRut = (rut) => {
    if (!rut || typeof rut !== 'string') return false;

    const limpio = rut.replace(/\./g, '').replace(/\s/g, '').toUpperCase();
    
    if (!/^[0-9]+[-|‐]{1}[0-9kK]{1}$/.test(limpio)) return false;

    const [cuerpo, dv] = limpio.split('-');
    if (!cuerpo || !dv) return false;

    let suma = 0;
    let multiplo = 2;

    for (let i = cuerpo.length - 1; i >= 0; i--) {
        suma += parseInt(cuerpo.charAt(i)) * multiplo;
        multiplo = multiplo < 7 ? multiplo + 1 : 2;
    }

    const dvEsperado = 11 - (suma % 11);
    let dvReal = '';
    
    if (dvEsperado === 11) dvReal = '0';
    else if (dvEsperado === 10) dvReal = 'K';
    else dvReal = dvEsperado.toString();

    return dvReal === dv;
};

export const formatearRut = (rut) => {
    if (!rut) return '';
    let valor = rut.replace(/[^0-9kK]/g, '');
    if (valor.length < 2) return valor;
    
    let cuerpo = valor.slice(0, -1);
    let dv = valor.slice(-1).toUpperCase();
    
    return cuerpo.replace(/\B(?=(\d{3})+(?!\d))/g, ".") + '-' + dv;
};