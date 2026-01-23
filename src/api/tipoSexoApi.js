
import api from './axios';

export const obtenerTiposSexo = async () => {
    try {
        const { data } = await api.get('/tipo-sexo');
        return data;
    } catch (error) {
        console.error("Error al obtener tipos de sexo:", error.response?.data || error.message);
        throw error.response?.data || error;
    }
};

export const obtenerTipoSexoPorId = async (id) => {
    try {
        const { data } = await api.get(`/tipo-sexo/${id}`);
        return data;
    } catch (error) {
        console.error("Error al obtener tipo de sexo por ID:", error.response?.data || error.message);
        throw error.response?.data || error;
    }
};

export const crearTipoSexo = async (tipoSexoDto) => {
    try {
        const { data } = await api.post('/tipo-sexo', tipoSexoDto);
        return data;
    } catch (error) {
        console.error("Error al crear tipo de sexo:", error.response?.data || error.message);
        throw error.response?.data || error;
    }
};

export const actualizarTipoSexo = async (id, updateDto) => {
    try {
        const { data } = await api.patch(`/tipo-sexo/${id}`, updateDto);
        return data;
    } catch (error) {
        console.error("Error al actualizar tipo de sexo:", error.response?.data || error.message);
        throw error.response?.data || error;
    }
};

export const eliminarTipoSexo = async (id) => {
    try {
        const { data } = await api.delete(`/tipo-sexo/${id}`);
        return data;
    } catch (error) {
        console.error("Error al eliminar tipo de sexo:", error.response?.data || error.message);
        throw error.response?.data || error;
    }
};