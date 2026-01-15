import api from './axios';

export const obtenerEmpresas = async () => {
    try {
        const { data } = await api.get('/empresa');
        return data;
    } catch (error) {
        console.error("Error al obtener empresas:", error.response?.data || error.message);
        throw error.response?.data || error;
    }
};

export const crearEmpresa = async (datos) => {
    try {
        const { data } = await api.post('/empresa', datos);
        return data;
    } catch (error) {
        console.error("Error al crear empresa:", error.response?.data || error.message);
        throw error.response?.data || error;
    }
};

export const actualizarEmpresa = async (id, datos) => {
    try {
        const { data } = await api.patch(`/empresa/${id}`, datos);
        return data;
    } catch (error) {
        console.error("Error al actualizar empresa:", error.response?.data || error.message);
        throw error.response?.data || error;
    }
};

export const eliminarEmpresa = async (id) => {
    try {
        const { data } = await api.delete(`/empresa/${id}`);
        return data;
    } catch (error) {
        console.error("Error al eliminar empresa:", error.response?.data || error.message);
        throw error.response?.data || error;
    }
};