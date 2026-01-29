import api from './axios';

export const obtenerTiposBanco = async () => {
    try {
        const { data } = await api.get('/tipo-banco');
        return data;
    } catch (error) {
        console.error("Error al obtener tipos de banco:", error.response?.data || error.message);
        throw error.response?.data || error;
    }
};

export const crearTipoBanco = async (datos) => {
    try {
        const { data } = await api.post('/tipo-banco', datos);
        return data;
    } catch (error) {
        console.error("Error al crear tipo de banco:", error.response?.data || error.message);
        throw error.response?.data || error;
    }
};

export const actualizarTipoBanco = async (id, datos) => {
    try {
        const { data } = await api.patch(`/tipo-banco/${id}`, datos);
        return data;
    } catch (error) {
        console.error("Error al actualizar tipo de banco:", error.response?.data || error.message);
        throw error.response?.data || error;
    }
};

export const eliminarTipoBanco = async (id) => {
    try {
        const { data } = await api.delete(`/tipo-banco/${id}`);
        return data;
    } catch (error) {
        console.error("Error al eliminar tipo de banco:", error.response?.data || error.message);
        throw error.response?.data || error;
    }
};