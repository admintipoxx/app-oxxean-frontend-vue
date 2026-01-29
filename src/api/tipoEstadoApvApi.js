import api from './axios';

export const obtenerTiposEstadoApv = async () => {
    try {
        const response = await api.get('/tipo-estado-apv');
        return response;
    } catch (error) {
        console.error("Error al obtener Tipos de Estado APV:", error.response?.data || error.message);
        throw error.response?.data || error;
    }
};

export const crearTipoEstadoApv = async (datos) => {
    try {
        const response = await api.post('/tipo-estado-apv', datos);
        return response;
    } catch (error) {
        console.error("Error al crear Tipo de Estado APV:", error.response?.data || error.message);
        throw error.response?.data || error;
    }
};

export const actualizarTipoEstadoApv = async (id, datos) => {
    try {
        const response = await api.patch(`/tipo-estado-apv/${id}`, datos);
        return response;
    } catch (error) {
        console.error("Error al actualizar Tipo de Estado APV:", error.response?.data || error.message);
        throw error.response?.data || error;
    }
};

export const eliminarTipoEstadoApv = async (id) => {
    try {
        const response = await api.delete(`/tipo-estado-apv/${id}`);
        return response;
    } catch (error) {
        console.error("Error al eliminar Tipo de Estado APV:", error.response?.data || error.message);
        throw error.response?.data || error;
    }
};