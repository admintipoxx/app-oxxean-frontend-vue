import api from './axios';

export const obtenerPlanesPrevisionales = async () => {
    try {
        const { data } = await api.get('/plan-previsional');
        return data;
    } catch (error) {
        console.error("Error al obtener planes previsionales:", error.response?.data || error.message);
        throw error.response?.data || error;
    }
};

export const crearPlanPrevisional = async (datos) => {
    try {
        const { data } = await api.post('/plan-previsional', datos);
        return data;
    } catch (error) {
        console.error("Error al crear plan previsional:", error.response?.data || error.message);
        throw error.response?.data || error;
    }
};

export const actualizarPlanPrevisional = async (id, datos) => {
    try {
        const { data } = await api.patch(`/plan-previsional/${id}`, datos);
        return data;
    } catch (error) {
        console.error("Error al actualizar plan previsional:", error.response?.data || error.message);
        throw error.response?.data || error;
    }
};

export const eliminarPlanPrevisional = async (id) => {
    try {
        const { data } = await api.delete(`/plan-previsional/${id}`);
        return data;
    } catch (error) {
        console.error("Error al eliminar plan previsional:", error.response?.data || error.message);
        throw error.response?.data || error;
    }
};