import api  from './axios';

export const obtenerTiposDocumento = async () => {
    try {
        const { data } = await api.get('/tipo-documento');
        return data;
    } catch (error) {
        console.error("Error al obtener tipos de documento:", error.response?.data || error.message);
        throw error.response?.data || error;
    }
};

export const obtenerTipoDocumentoPorId = async (id) => {
    try {
        const { data } = await api.get(`/tipo-documento/${id}`);
        return data;
    } catch (error) {
        console.error("Error al obtener tipo de documento por ID:", error.response?.data || error.message);
        throw error.response?.data || error;
    }
};

export const crearTipoDocumento = async (tipoDocumentoDto) => {
    try {
        const { data } = await api.post('/tipo-documento', tipoDocumentoDto);
        return data;
    } catch (error) {
        console.error("Error al crear tipo de documento:", error.response?.data || error.message);
        throw error.response?.data || error;
    }
};

export const actualizarTipoDocumento = async (updateDto) => {
    try {
        // Tu controller recibe el DTO por Body en el método PUT
        const { data } = await api.put('/tipo-documento', updateDto);
        return data;
    } catch (error) {
        console.error("Error al actualizar tipo de documento:", error.response?.data || error.message);
        throw error.response?.data || error;
    }
};

export const eliminarTipoDocumento = async (id) => {
    try {
        const { data } = await api.delete(`/tipo-documento/${id}`);
        return data;
    } catch (error) {
        console.error("Error al eliminar tipo de documento:", error.response?.data || error.message);
        throw error.response?.data || error;
    }
};