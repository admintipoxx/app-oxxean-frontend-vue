import api from './axios';

export const obtenerTiposEstadoCivil = async () => {
    try {
        const { data } = await api.get('/tipo-estado-civil');
        return data;
    } catch (error) {
        console.error("Error al obtener estados civiles:", error.response?.data || error.message);
        throw error.response?.data || error;
    }
};

export const obtenerTipoEstadoCivilPorId = async (id) => {
    try {
        const { data } = await api.get(`/tipo-estado-civil/${id}`);
        return data;
    } catch (error) {
        console.error("Error al obtener estado civil por ID:", error.response?.data || error.message);
        throw error.response?.data || error;
    }
};

export const crearTipoEstadoCivil = async (dto) => {
    try {
        const { data } = await api.post('/tipo-estado-civil', dto);
        return data;
    } catch (error) {
        console.error("Error al crear estado civil:", error.response?.data || error.message);
        throw error.response?.data || error;
    }
};

export const actualizarTipoEstadoCivil = async (updateDto) => {
    try {
        const { data } = await api.patch(`/tipo-estado-civil/${updateDto.idTipoEstadoCivil}`, updateDto);
        return data;
    } catch (error) {
        console.error("Error al actualizar estado civil:", error.response?.data || error.message);
        throw error.response?.data || error;
    }
};

export const eliminarTipoEstadoCivil = async (id) => {
    try {
        const { data } = await api.delete(`/tipo-estado-civil/${id}`);
        return data;
    } catch (error) {
        console.error("Error al eliminar estado civil:", error.response?.data || error.message);
        throw error.response?.data || error;
    }
};