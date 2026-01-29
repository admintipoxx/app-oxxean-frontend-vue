import api from "./axios";

export const obtenerTipoRecintos = async () => {
    try {
        const response = await api.get('/tipo-recinto');
        return response;
    } catch (error) {
        console.error("Error al obtener Tipos de Recinto:", error.response?.data || error.message);
        throw error.response?.data || error;
    }
};

export const crearTipoRecinto = async (datos) => {
    try {
        const response = await api.post('/tipo-recinto', datos);
        return response;
    } catch (error) {
        console.error("Error al crear Tipo de Recinto:", error.response?.data || error.message);
        throw error.response?.data || error;
    }
};

export const actualizarTipoRecinto = async (id, datos) => {
    try {
        const response = await api.patch(`/tipo-recinto/${id}`, datos);
        return response;
    } catch (error) {
        console.error("Error al actualizar Tipo de Recinto:", error.response?.data || error.message);
        throw error.response?.data || error;
    }
};

export const eliminarTipoRecinto = async (id) => {
    try {
        const response = await api.delete(`/tipo-recinto/${id}`);
        return response;
    } catch (error) {
        console.error("Error al eliminar Tipo de Recinto:", error.response?.data || error.message);
        throw error.response?.data || error;
    }
};