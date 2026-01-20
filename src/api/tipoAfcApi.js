import api from "./axios";

export const obtenerTiposAfc = async () => {
    try {
        const { data } = await api.get('/tipo-afc');
        return data;
    } catch (error) {
        throw error.response?.data || error;
    }
};

export const crearTipoAfc = async (datos) => {
    try {
        const { data } = await api.post('/tipo-afc', datos);
        return data;
    } catch (error) {
        throw error.response?.data || error;
    }
};

export const actualizarTipoAfc = async (id, datos) => {
    try {
        const { data } = await api.patch(`/tipo-afc/${id}`, datos);
        return data;
    } catch (error) {
        throw error.response?.data || error;
    }
};

export const eliminarTipoAfc = async (id) => {
    try {
        const { data } = await api.delete(`/tipo-afc/${id}`);
        return data;
    } catch (error) {
        throw error.response?.data || error;
    }
};