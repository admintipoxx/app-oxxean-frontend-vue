import api from './axios';

const TIPO_NOMBRADA = '/tipo-nombrada';

export const obtenerTiposNombrada = async () => {
    try {
        const { data } = await api.get(TIPO_NOMBRADA);
        return data;
    } catch (error) {
        console.error("Error al obtener tipos de nombrada:", error.response?.data || error.message);
        throw error.response?.data || error;
    }
};

export const obtenerTipoNombradaPorId = async (id) => {
    try {
        const { data } = await api.get(`${TIPO_NOMBRADA}/${id}`);
        return data;
    } catch (error) {
        console.error(`Error al obtener el tipo de nombrada ${id}:`, error.response?.data || error.message);
        throw error.response?.data || error;
    }
};

export const crearTipoNombrada = async (tipoNombradaData) => {
    try {
        const { data } = await api.post(TIPO_NOMBRADA, tipoNombradaData);
        return data;
    } catch (error) {
        console.error("Error al crear tipo de nombrada:", error.response?.data || error.message);
        throw error.response?.data || error;
    }
};

export const actualizarTipoNombrada = async (id, tipoNombradaData) => {
    try {
        const { data } = await api.patch(`${TIPO_NOMBRADA}/${id}`, tipoNombradaData);
        return data;
    } catch (error) {
        console.error(`Error al actualizar el tipo de nombrada ${id}:`, error.response?.data || error.message);
        throw error.response?.data || error;
    }
};

export const eliminarTipoNombrada = async (id) => {
    try {
        const { data } = await api.delete(`${TIPO_NOMBRADA}/${id}`);
        return data;
    } catch (error) {
        console.error(`Error al eliminar el tipo de nombrada ${id}:`, error.response?.data || error.message);
        throw error.response?.data || error;
    }
};