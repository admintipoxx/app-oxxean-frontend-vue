import api from './axios';

export const obtenerRegimenesPrevisionales = async () => {
    try {
        const { data } = await api.get('/tipo-regimen-previsional');
        return data;
    } catch (error) {
        console.error("Error al obtener regímenes previsionales:", error.response?.data || error.message);
        throw error.response?.data || error;
    }
};

export const crearRegimenPrevisional = async (datos) => {
    try {
        const { data } = await api.post('/tipo-regimen-previsional', datos);
        return data;
    } catch (error) {
        console.error("Error al crear régimen previsional:", error.response?.data || error.message);
        throw error.response?.data || error;
    }
};

export const actualizarRegimenPrevisional = async (id, datos) => {
    try {
        const { data } = await api.patch(`/tipo-regimen-previsional/${id}`, datos);
        return data;
    } catch (error) {
        console.error("Error al actualizar régimen previsional:", error.response?.data || error.message);
        throw error.response?.data || error;
    }
};

export const eliminarRegimenPrevisional = async (id) => {
    try {
        const { data } = await api.delete(`/tipo-regimen-previsional/${id}`);
        return data;
    } catch (error) {
        console.error("Error al eliminar régimen previsional:", error.response?.data || error.message);
        throw error.response?.data || error;
    }
};