import api from './axios';

export const obtenerTiposContrato = async () => {
    try {
        const { data } = await api.get('/tipo-contrato');
        return data;
    } catch (error) {
        throw error.response?.data || error;
    }
};

export const crearTipoContrato = async (datos) => {
    try {
        const { data } = await api.post('/tipo-contrato', datos);
        return data;
    } catch (error) {
        throw error.response?.data || error;
    }
};

export const actualizarTipoContrato = async (id, datos) => {
    try {
        const { data } = await api.patch(`/tipo-contrato/${id}`, datos);
        return data;
    } catch (error) {
        throw error.response?.data || error;
    }
};

export const eliminarTipoContrato = async (id) => {
    try {
        const { data } = await api.delete(`/tipo-contrato/${id}`);
        return data;
    } catch (error) {
        throw error.response?.data || error;
    }
};