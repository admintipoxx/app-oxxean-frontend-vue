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