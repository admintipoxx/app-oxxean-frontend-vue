import api from './axios';

export const obtenerTiposFormaPago = async () => {
    try {
        const { data } = await api.get('/tipo-forma-pago');
        return data;
    } catch (error) {
        console.error("Error al obtener formas de pago:", error.response?.data || error.message);
        throw error.response?.data || error;
    }
};

export const obtenerTipoFormaPagoPorId = async (id) => {
    try {
        const { data } = await api.get(`/tipo-forma-pago/${id}`);
        return data;
    } catch (error) {
        console.error("Error al obtener forma de pago por ID:", error.response?.data || error.message);
        throw error.response?.data || error;
    }
};

export const crearTipoFormaPago = async (dto) => {
    try {
        const { data } = await api.post('/tipo-forma-pago', dto);
        return data;
    } catch (error) {
        console.error("Error al crear forma de pago:", error.response?.data || error.message);
        throw error.response?.data || error;
    }
};

export const actualizarTipoFormaPago = async (updateDto) => {
    try {
        const { data } = await api.patch(`/tipo-forma-pago/${updateDto.idTipoFormaPago}`, updateDto);
        return data;
    } catch (error) {
        console.error("Error al actualizar forma de pago:", error.response?.data || error.message);
        throw error.response?.data || error;
    }
};

export const eliminarTipoFormaPago = async (id) => {
    try {
        const { data } = await api.delete(`/tipo-forma-pago/${id}`);
        return data;
    } catch (error) {
        console.error("Error al eliminar forma de pago:", error.response?.data || error.message);
        throw error.response?.data || error;
    }
};