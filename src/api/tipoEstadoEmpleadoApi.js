import api from './axios';

export const obtenerTiposEstadoEmpleado = async () => {
    try {
        const { data } = await api.get('/tipo-estado-empleado');
        return data;
    } catch (error) {
        console.error("Error al obtener estados de empleado:", error.response?.data || error.message);
        throw error.response?.data || error;
    }
};

export const crearTipoEstadoEmpleado = async (dto) => {
    try {
        const { data } = await api.post('/tipo-estado-empleado', dto);
        return data;
    } catch (error) {
        console.error("Error al crear estado de empleado:", error.response?.data || error.message);
        throw error.response?.data || error;
    }
};

export const actualizarTipoEstadoEmpleado = async (id, dto) => {
    try {
        const { data } = await api.patch(`/tipo-estado-empleado/${id}`, dto);
        return data;
    } catch (error) {
        console.error("Error al actualizar estado de empleado:", error.response?.data || error.message);
        throw error.response?.data || error;
    }
};

export const eliminarTipoEstadoEmpleado = async (id) => {
    try {
        const { data } = await api.delete(`/tipo-estado-empleado/${id}`);
        return data;
    } catch (error) {
        console.error("Error al eliminar estado de empleado:", error.response?.data || error.message);
        throw error.response?.data || error;
    }
};