import api from './axios';

export const obtenerTiposCargo = async () => {
    try {
        const { data } = await api.get('/tipo-cargo');
        return data;
    } catch (error) {
        console.error("Error al obtener tipos de cargo:", error.response?.data || error.message);
        throw error.response?.data || error;
    }
};

export const crearTipoCargo = async (datos) => {
    try {
        const { data } = await api.post('/tipo-cargo', datos);
        return data;
    } catch (error) {
        console.error("Error al crear tipo de cargo:", error.response?.data || error.message);
        throw error.response?.data || error;
    }
};

export const actualizarTipoCargo = async (id, datos) => {
    try {
        const { data } = await api.patch(`/tipo-cargo/${id}`, datos);
        return data;
    } catch (error) {
        console.error("Error al actualizar tipo de cargo:", error.response?.data || error.message);
        throw error.response?.data || error;
    }
};

export const eliminarTipoCargo = async (id) => {
    try {
        const { data } = await api.delete(`/tipo-cargo/${id}`);
        return data;
    } catch (error) {
        console.error("Error al eliminar tipo de cargo:", error.response?.data || error.message);
        throw error.response?.data || error;
    }
};