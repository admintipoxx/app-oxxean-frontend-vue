import api from './axios';

export const obtenerTiposPeriodoPago = async () => {
    try {
        const { data } = await api.get('/tipo-periodo-pago');
        return data;
    } catch (error) {
        console.error("Error al obtener tipos de periodo de pago:", error.response?.data || error.message);
        throw error.response?.data || error;
    }
};

export const crearTipoPeriodoPago = async (datos) => {
    try {
        const { data } = await api.post('/tipo-periodo-pago', datos);
        return data;
    } catch (error) {
        console.error("Error al crear periodo de pago:", error.response?.data || error.message);
        throw error.response?.data || error;
    }
};

export const actualizarTipoPeriodoPago = async (id, datos) => {
    try {
        const { data } = await api.patch(`/tipo-periodo-pago/${id}`, datos);
        return data;
    } catch (error) {
        console.error("Error al actualizar periodo de pago:", error.response?.data || error.message);
        throw error.response?.data || error;
    }
};

export const eliminarTipoPeriodoPago = async (id) => {
    try {
        const { data } = await api.delete(`/tipo-periodo-pago/${id}`);
        return data;
    } catch (error) {
        console.error("Error al eliminar periodo de pago:", error.response?.data || error.message);
        throw error.response?.data || error;
    }
};