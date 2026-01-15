import api from './axios';

export const obtenerTiposFondoCotizacion = async () => {
    try {
        const { data } = await api.get('/tipo-fondo-cotizacion');
        return data;
    } catch (error) {
        console.error("Error al obtener tipos de fondo de cotización:", error.response?.data || error.message);
        throw error.response?.data || error;
    }
};

export const crearTipoFondoCotizacion = async (datos) => {
    try {
        const { data } = await api.post('/tipo-fondo-cotizacion', datos);
        return data;
    } catch (error) {
        console.error("Error al crear tipo de fondo de cotización:", error.response?.data || error.message);
        throw error.response?.data || error;
    }
};

export const actualizarTipoFondoCotizacion = async (id, datos) => {
    try {
        const { data } = await api.patch(`/tipo-fondo-cotizacion/${id}`, datos);
        return data;
    } catch (error) {
        console.error("Error al actualizar tipo de fondo de cotización:", error.response?.data || error.message);
        throw error.response?.data || error;
    }
};

export const eliminarTipoFondoCotizacion = async (id) => {
    try {
        const { data } = await api.delete(`/tipo-fondo-cotizacion/${id}`);
        return data;
    } catch (error) {
        console.error("Error al eliminar tipo de fondo de cotización:", error.response?.data || error.message);
        throw error.response?.data || error;
    }
};