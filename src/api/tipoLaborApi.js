import api from './axios';

export const obtenerTiposLabor = async () => {
    try {
        const response = await api.get('/tipo-labor');
        return response;
    } catch (error) {
        console.error("Error al obtener tipos de labor:", error.response?.data || error.message);
        throw error.response?.data || error;
    }
};

export const crearTipoLabor = async (datos) => {
    try {
        const response = await api.post('/tipo-labor', datos);
        return response;
    } catch (error) {
        console.error("Error al crear tipo de labor:", error.response?.data || error.message);
        throw error.response?.data || error;
    }
};

export const actualizarTipoLabor = async (id, datos) => {
    try {
        const response = await api.patch(`/tipo-labor/${id}`, datos);
        return response;
    } catch (error) {
        console.error("Error al actualizar tipo de labor:", error.response?.data || error.message);
        throw error.response?.data || error;
    }
};

export const eliminarTipoLabor = async (id) => {
    try {
        const response = await api.delete(`/tipo-labor/${id}`);
        return response;
    } catch (error) {
        console.error("Error al eliminar tipo de labor:", error.response?.data || error.message);
        throw error.response?.data || error;
    }
};