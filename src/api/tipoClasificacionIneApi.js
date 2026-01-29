import api from './axios';

export const obtenerTiposClasificacionIne = async () => {
    try {
        const response = await api.get('/tipo-clasificacion-ine');
        return response;
    } catch (error) {
        console.error("Error al obtener tipos de clasificación INE:", error.response?.data || error.message);
        throw error.response?.data || error;
    }
};

export const crearTipoClasificacionIne = async (datos) => {
    try {
        const response = await api.post('/tipo-clasificacion-ine', datos);
        return response;
    } catch (error) {
        console.error("Error al crear tipo de clasificación INE:", error.response?.data || error.message);
        throw error.response?.data || error;
    }
};

export const actualizarTipoClasificacionIne = async (id, datos) => {
    try {
        const response = await api.patch(`/tipo-clasificacion-ine/${id}`, datos);
        return response;
    } catch (error) {
        console.error("Error al actualizar tipo de clasificación INE:", error.response?.data || error.message);
        throw error.response?.data || error;
    }
};

export const eliminarTipoClasificacionIne = async (id) => {
    try {
        const response = await api.delete(`/tipo-clasificacion-ine/${id}`);
        return response;
    } catch (error) {
        console.error("Error al eliminar tipo de clasificación INE:", error.response?.data || error.message);
        throw error.response?.data || error;
    }
};