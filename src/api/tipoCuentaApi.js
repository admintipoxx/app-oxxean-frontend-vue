import api from './axios';

export const obtenerTiposCuenta = async () => {
    try {
        const { data } = await api.get('/tipo-cuenta');
        return data;
    } catch (error) {
        throw error.response?.data || error;
    }
};

export const crearTipoCuenta = async (datos) => {
    try {
        const { data } = await api.post('/tipo-cuenta', datos);
        return data;
    } catch (error) {
        throw error.response?.data || error;
    }
};

export const actualizarTipoCuenta = async (id, datos) => {
    try {
        const { data } = await api.patch(`/tipo-cuenta/${id}`, datos);
        return data;
    } catch (error) {
        throw error.response?.data || error;
    }
};

export const eliminarTipoCuenta = async (id) => {
    try {
        const { data } = await api.delete(`/tipo-cuenta/${id}`);
        return data;
    } catch (error) {
        throw error.response?.data || error;
    }
};