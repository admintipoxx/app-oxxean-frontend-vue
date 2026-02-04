import api from './axios';

const ENDPOINT_EMPLEADOS = '/empleados';

export const obtenerEmpleados = async () => {
    try {
        const response = await api.get(ENDPOINT_EMPLEADOS);
        return response.data;
    } catch (error) {
        console.error("Error al obtener empleados:", error.response?.data || error.message);
        throw error.response?.data || error;
    }
};

export const obtenerEmpleadoPorId = async (id) => {
    try {
        const response = await api.get(`${ENDPOINT_EMPLEADOS}/${id}`);
        return response.data;
    } catch (error) {
        console.error(`Error al obtener empleado ${id}:`, error.response?.data || error.message);
        throw error.response?.data || error;
    }
};

export const crearEmpleado = async (datos) => {
    try {
        const response = await api.post(ENDPOINT_EMPLEADOS, datos);
        return response.data;
    } catch (error) {
        console.error("Error al crear empleado:", error.response?.data || error.message);
        throw error.response?.data || error;
    }
};

export const actualizarEmpleado = async (id, datos) => {
    try {
        const response = await api.patch(`${ENDPOINT_EMPLEADOS}/${id}`, datos);
        return response.data;
    } catch (error) {
        console.error(`Error al actualizar empleado ${id}:`, error.response?.data || error.message);
        throw error.response?.data || error;
    }
};

export const eliminarEmpleado = async (id) => {
    try {
        const response = await api.delete(`${ENDPOINT_EMPLEADOS}/${id}`);
        return response.data;
    } catch (error) {
        console.error(`Error al eliminar empleado ${id}:`, error.response?.data || error.message);
        throw error.response?.data || error;
    }
};

export const verificarDocumentoUnico = async (numeroDocumentoEmpleado) => {
    try {
        const response = await api.get(`${ENDPOINT_EMPLEADOS}/buscarNumeroDocumentoExistente/${numeroDocumentoEmpleado}`);
        return response.data.existe; 
    } catch (error) {
        console.error("Error al validar documento:", error);
        return false;
    }
};

export const actualizarEstadoEmpleado = async (idEmpleado, idTipoEstadoEmpleado) => {
    try {
        const response = await api.patch(`${ENDPOINT_EMPLEADOS}/${idEmpleado}/cambiar-estado`, {
            idTipoEstadoEmpleado: idTipoEstadoEmpleado
        });
        return response.data;
    } catch (error) {
        console.error("Error al actualizar estado del empleado:", error);
        throw error; 
    }
};

export const actualizarFotoEmpleado = async (id, archivo) => {
    try {
        const formData = new FormData();
        formData.append('foto', archivo);

        const response = await api.patch(`${ENDPOINT_EMPLEADOS}/${id}/foto`, formData, {
            headers: {
                'Content-Type': 'multipart/form-data'
            }
        });
        return response.data;
    } catch (error) {
        console.error(`Error al subir foto del empleado ${id}:`, error.response?.data || error.message);
        throw error.response?.data || error;
    }
};