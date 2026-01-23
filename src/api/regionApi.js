import api from './axios';

export const obtenerRegiones = async () => {
    try {
        const { data } = await api.get('/region');
        return data;
    } catch (error) {
        console.error("Error al obtener regiones:", error.response?.data || error.message);
        throw error.response?.data || error;
    }
};

export const crearRegion = async (dto) => {
    try {
        const { data } = await api.post('/region', dto);
        return data;
    } catch (error) {
        console.error("Error al crear región:", error.response?.data || error.message);
        throw error.response?.data || error;
    }
};

export const actualizarRegion = async (dto) => {
    try {
        const { data } = await api.patch(`/region/${dto.idRegion}`, dto);
        return data;
    } catch (error) {
        console.error("Error al actualizar región:", error.response?.data || error.message);
        throw error.response?.data || error;
    }
};

export const eliminarRegion = async (id) => {
    try {
        const { data } = await api.delete(`/region/${id}`);
        return data;
    } catch (error) {
        console.error("Error al eliminar región:", error.response?.data || error.message);
        throw error.response?.data || error;
    }
};