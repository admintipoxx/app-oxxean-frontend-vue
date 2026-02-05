import api from './axios';

export const obtenerTurnos = async () => {
    try {
        const response = await api.get('/tipo-turno');
        return response.data;
    } catch (error) {
        console.error("Error al obtener Tipo Turnos:", error.response?.data || error.message);
        throw error.response?.data || error;
    }
};