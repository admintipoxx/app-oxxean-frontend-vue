import api from './axios';

export const obtenerTarifarios = async () => {
    try {
        const response = await api.get('/tarifario');
        return response.data;
    } catch (error) {
        console.error("Error al obtener tarifarios:", error.response?.data || error.message);
        throw error.response?.data || error;
    }
};

export const obtenerTarifarioPorId = async (id) => {
    try {
        const response = await api.get(`/tarifario/${id}`);
        return response.data;
    } catch (error) {
        console.error(`Error al obtener tarifario ${id}:`, error.response?.data || error.message);
        throw error.response?.data || error;
    }
};

export const crearTarifario = async (data) => {
    try {
        const response = await api.post('/tarifario', data);
        return response.data;
    } catch (error) {
        console.error("Error al crear tarifario:", error.response?.data || error.message);
        throw error.response?.data || error;
    }
};

export const actualizarTarifario = async (id, data) => {
    try {
        const response = await api.patch(`/tarifario/${id}`, data);
        return response.data;
    } catch (error) {
        console.error(`Error al actualizar tarifario ${id}:`, error.response?.data || error.message);
        throw error.response?.data || error;
    }
};

export const eliminarTarifario = async (id) => {
    try {
        const response = await api.delete(`/tarifario/${id}`);
        return response.data;
    } catch (error) {
        console.error(`Error al eliminar tarifario ${id}:`, error.response?.data || error.message);
        throw error.response?.data || error;
    }
};

export const obtenerTarifarioPorIdTipoLabor = async (idTipoLabor) => {
    try {
        const response = await api.get(`/tarifario/tipo-labor/${idTipoLabor}`);
        return response.data; 
    } catch (error) {
        console.error(`Error al eliminar tarifario ${id}:`, error.response?.data || error.message);
        throw error.response?.data || error;
    }
};