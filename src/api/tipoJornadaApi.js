import api from './axios';

export const obtenerTiposJornada = async () => {
    try {
        const response = await api.get('/tipo-jornada');
        return response;
    } catch (error) {
        console.error("Error al obtener tipos de jornada:", error.response?.data || error.message);
        throw error.response?.data || error;
    }
};

export const crearTipoJornada = async (datos) => {
    try {
        const response = await api.post('/tipo-jornada', datos);
        return response;
    } catch (error) {
        console.error("Error al crear tipo de jornada:", error.response?.data || error.message);
        throw error.response?.data || error;
    }
};

export const actualizarTipoJornada = async (id, datos) => {
    try {
        const response = await api.patch(`/tipo-jornada/${id}`, datos);
        return response;
    } catch (error) {
        console.error("Error al actualizar tipo de jornada:", error.response?.data || error.message);
        throw error.response?.data || error;
    }
};

export const eliminarTipoJornada = async (id) => {
    try {
        const response = await api.delete(`/tipo-jornada/${id}`);
        return response;
    } catch (error) {
        console.error("Error al eliminar tipo de jornada:", error.response?.data || error.message);
        throw error.response?.data || error;
    }
};