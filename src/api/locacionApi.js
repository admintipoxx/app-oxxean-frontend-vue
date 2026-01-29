import api from './axios';

export const obtenerLocaciones = async () => {
    try {
        const response = await api.get('/locacion');
        return response;
    } catch (error) {
        console.error("Error al obtener Locaciones:", error.response?.data || error.message);
        throw error.response?.data || error;
    }
};

export const crearLocacion = async (datos) => {
    try {
        const response = await api.post('/locacion', datos);
        return response;
    } catch (error) {
        console.error("Error al crear localización:", error.response?.data || error.message);
        throw error.response?.data || error;
    }
};

export const actualizarLocacion = async (id, datos) => {
    try {
        const response = await api.patch(`/locacion/${id}`, datos);
        return response;
    } catch (error) {
        console.error("Error al actualizar localización:", error.response?.data || error.message);
        throw error.response?.data || error;
    }
};

export const eliminarLocacion = async (id) => {
    try {
        const response = await api.delete(`/locacion/${id}`);
        return response;
    } catch (error) {
        console.error("Error al eliminar localización:", error.response?.data || error.message);
        throw error.response?.data || error;
    }
};