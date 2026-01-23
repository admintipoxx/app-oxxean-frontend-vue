import api from './axios';

export const obtenerPaises = async () => {
    try {
        const { data } = await api.get('/pais');
        return data;
    } catch (error) {
        console.error("Error al obtener países:", error.response?.data || error.message);
        throw error.response?.data || error;
    }
};

export const obtenerPaisPorId = async (id) => {
    try {
        const { data } = await api.get(`/pais/${id}`);
        return data;
    } catch (error) {
        console.error("Error al obtener país por ID:", error.response?.data || error.message);
        throw error.response?.data || error;
    }
};

export const crearPais = async (paisDto) => {
    try {
        const { data } = await api.post('/pais', paisDto);
        return data;
    } catch (error) {
        console.error("Error al crear país:", error.response?.data || error.message);
        throw error.response?.data || error;
    }
};

export const actualizarPais = async (updateDto) => {
    try {
        const { data } = await api.patch(`/pais/${updateDto.idPais}`, updateDto);
        return data;
    } catch (error) {
        console.error("Error al actualizar país:", error.response?.data || error.message);
        throw error.response?.data || error;
    }
};

export const eliminarPais = async (id) => {
    try {
        const { data } = await api.delete(`/pais/${id}`);
        return data;
    } catch (error) {
        console.error("Error al eliminar país:", error.response?.data || error.message);
        throw error.response?.data || error;
    }
};