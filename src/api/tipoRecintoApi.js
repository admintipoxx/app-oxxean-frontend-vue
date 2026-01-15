import api from "./axios";

export const obtenerTipoRecintos = async () => {
    try {
        const response = await api.get('/tipo-recinto');
        return response;
    } catch (error) {
        console.error("Error al obtener Tipo Recintos:", error.response?.data || error.message);
        throw error.response?.data || error;
    }
};