import api from './axios';

export const obtenerTiposEstadoSindicato = async () => {
    try {
        const response = await api.get('/tipo-estado-sindicato');
        return response;
    } catch (error) {
        console.error("Error al obtener Tipos de Estado Sindicato:", error.response?.data || error.message);
        throw error.response?.data || error;
    }
};

export const crearTipoEstadoSindicato = async (datos) => {
    try {
        const response = await api.post('/tipo-estado-sindicato', datos);
        return response;
    } catch (error) {
        console.error("Error al crear Tipo de Estado Sindicato:", error.response?.data || error.message);
        throw error.response?.data || error;
    }
};

export const actualizarTipoEstadoSindicato = async (id, datos) => {
    try {
        const response = await api.patch(`/tipo-estado-sindicato/${id}`, datos);
        return response;
    } catch (error) {
        console.error("Error al actualizar Tipo de Estado Sindicato:", error.response?.data || error.message);
        throw error.response?.data || error;
    }
};

export const eliminarTipoEstadoSindicato = async (id) => {
    try {
        const response = await api.delete(`/tipo-estado-sindicato/${id}`);
        return response;
    } catch (error) {
        console.error("Error al eliminar Tipo de Estado Sindicato:", error.response?.data || error.message);
        throw error.response?.data || error;
    }
};