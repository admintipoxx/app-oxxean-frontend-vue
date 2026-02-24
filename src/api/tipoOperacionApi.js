import api from './axios';

const TIPO_OPERACION = '/tipoOperacion';

export const obtenerTiposOperacion = async () => {
    try {
        const { data } = await api.get(TIPO_OPERACION);
        return data;
    } catch (error) {
        console.error("Error al obtener tipos de operación:", error.response?.data || error.message);
        throw error.response?.data || error;
    }
};

export const obtenerTipoOperacionPorId = async (id) => {
    try {
        const { data } = await api.get(`${TIPO_OPERACION}/${id}`);
        return data;
    } catch (error) {
        console.error(`Error al obtener tipo de operación ${id}:`, error.response?.data || error.message);
        throw error.response?.data || error;
    }
};

export const crearTipoOperacion = async (tipoOperacionData) => {
    try {
        const { data } = await api.post(TIPO_OPERACION, tipoOperacionData);
        return data;
    } catch (error) {
        console.error("Error al crear tipo de operación:", error.response?.data || error.message);
        throw error.response?.data || error;
    }
};

export const actualizarTipoOperacion = async (id, tipoOperacionData) => {
    try {
        const { data } = await api.patch(`${TIPO_OPERACION}/${id}`, tipoOperacionData);
        return data;
    } catch (error) {
        console.error(`Error al actualizar tipo de operación ${id}:`, error.response?.data || error.message);
        throw error.response?.data || error;
    }
};

export const eliminarTipoOperacion = async (id) => {
    try {
        const { data } = await api.delete(`${TIPO_OPERACION}/${id}`);
        return data;
    } catch (error) {
        console.error(`Error al eliminar tipo de operación ${id}:`, error.response?.data || error.message);
        throw error.response?.data || error;
    }
};