import api from './axios';

export const obtenerComunas = async () => {
    try {
        const response = await api.get('/comuna');
        return response;
    } catch (error) {
        console.error("Error al obtener comunas:", error.response?.data || error.message);
        throw error.response?.data || error;
    }
};

export const crearComuna = async (datos) => {
    try {
        const response = await api.post('/comuna', datos);
        return response;
    } catch (error) {
        console.error("Error al crear comuna:", error.response?.data || error.message);
        throw error.response?.data || error;
    }
};

export const actualizarComuna = async (id, datos) => {
    try {
        const response = await api.patch(`/comuna/${id}`, datos);
        return response;
    } catch (error) {
        console.error("Error al actualizar comuna:", error.response?.data || error.message);
        throw error.response?.data || error;
    }
};

export const eliminarComuna = async (id) => {
    try {
        const response = await api.delete(`/comuna/${id}`);
        return response;
    } catch (error) {
        console.error("Error al eliminar comuna:", error.response?.data || error.message);
        throw error.response?.data || error;
    }
};