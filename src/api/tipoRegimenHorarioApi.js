import api from './axios';

export const obtenerTiposRegimenHorario = async () => {
    try {
        const response = await api.get('/tipo-regimen-horario');
        return response;
    } catch (error) {
        console.error("Error al obtener tipos de régimen horario:", error.response?.data || error.message);
        throw error.response?.data || error;
    }
};

export const crearTipoRegimenHorario = async (datos) => {
    try {
        const response = await api.post('/tipo-regimen-horario', datos);
        return response;
    } catch (error) {
        console.error("Error al crear tipo de régimen horario:", error.response?.data || error.message);
        throw error.response?.data || error;
    }
};

export const actualizarTipoRegimenHorario = async (id, datos) => {
    try {
        const response = await api.patch(`/tipo-regimen-horario/${id}`, datos);
        return response;
    } catch (error) {
        console.error("Error al actualizar tipo de régimen horario:", error.response?.data || error.message);
        throw error.response?.data || error;
    }
};

export const eliminarTipoRegimenHorario = async (id) => {
    try {
        const response = await api.delete(`/tipo-regimen-horario/${id}`);
        return response;
    } catch (error) {
        console.error("Error al eliminar tipo de régimen horario:", error.response?.data || error.message);
        throw error.response?.data || error;
    }
};