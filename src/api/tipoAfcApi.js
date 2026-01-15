import api from "./axios";

export const obtenerTiposAfc = async () => {
    try {
        const response = await api.get('/tipo-afc');
        return response;
    } catch (error) {
        console.error("Error al obtener tipos de AFC:", error);
        throw error;
    }
};