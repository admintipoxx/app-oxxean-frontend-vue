import api from './axios';

export const obtenerTiposJornada = async () => {
    try {
        const { data } = await api.get('/tipo-jornada');
        return data;
    } catch (error) {
        throw error.response?.data || error;
    }
};

export const crearTipoJornada = async (datos) => {
    try {
        const { data } = await api.post('/tipo-jornada', datos);
        return data;
    } catch (error) {
        throw error.response?.data || error;
    }
};

export const actualizarTipoJornada = async (id, datos) => {
    try {
        const { data } = await api.patch(`/tipo-jornada/${id}`, datos);
        return data;
    } catch (error) {
        throw error.response?.data || error;
    }
};

export const eliminarTipoJornada = async (id) => {
    try {
        const { data } = await api.delete(`/tipo-jornada/${id}`);
        return data;
    } catch (error) {
        throw error.response?.data || error;
    }
};