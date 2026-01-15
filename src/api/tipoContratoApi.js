import api from './axios';

export const obtenerTiposContrato = async () => {
    try {
        const response = await api.get('/tipo-contrato');
        return response;
    } catch (error) {
        console.error("Error al obtener tipos de contrato:", error.response?.data || error.message);
        throw error.response?.data || error;
    }
};

export const crearTipoContrato = async (datos) => {
    try {
        const response = await api.post('/tipo-contrato', datos);
        return response;
    } catch (error) {
        console.error("Error al crear tipo de contrato:", error.response?.data || error.message);
        throw error.response?.data || error;
    }
};

export const actualizarTipoContrato = async (id, datos) => {
    try {
        const response = await api.patch(`/tipo-contrato/${id}`, datos);
        return response;
    } catch (error) {
        console.error("Error al actualizar tipo de contrato:", error.response?.data || error.message);
        throw error.response?.data || error;
    }
};

export const eliminarTipoContrato = async (id) => {
    try {
        const response = await api.delete(`/tipo-contrato/${id}`);
        return response;
    } catch (error) {
        console.error("Error al eliminar tipo de contrato:", error.response?.data || error.message);
        throw error.response?.data || error;
    }
};