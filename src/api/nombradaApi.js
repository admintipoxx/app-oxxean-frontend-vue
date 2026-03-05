import api from './axios'; 

export const crearNombrada = async (data) => {
    try {
        const response = await api.post('/nombradas', data);
        return response.data;
    } catch (error) {
        console.error("Error al obtener Nombradas:", error.response?.data || error.message);
        throw error.response?.data || error;
    }
};

export const obtenerTodasLasNombradas = async () => {
    try {
        const response = await api.get('/nombradas')
        return response.data;
    } catch (error) {
        console.error("Error al obtener Nombradas: ", error.response?.data || error.message)
        throw error.response?.data || error;
    }
}

export const obtenerNombradaPorId = async (id) => {
    try {
        const response = await api.get(`/nombradas/${id}`)
        return response.data;
    } catch (error) {
        console.error("Error al obtener Nombrada: ", error.response?.data || error.message)
        throw error.response?.data || error;
    }
}

// ── FIX: función que faltaba ──────────────────────────────────────────────
export const eliminarNombrada = async (id) => {
    try {
        const response = await api.delete(`/nombradas/${id}`)
        return response.data;
    } catch (error) {
        console.error("Error al eliminar Nombrada: ", error.response?.data || error.message)
        throw error.response?.data || error;
    }
}