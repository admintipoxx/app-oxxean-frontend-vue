import api from "./axios";

export async function getAllRoles() {
    try {
        const response = await api.get('/tipoRolUsuario');
        return response.data;
    } catch (error) {
        const message = error.response?.data?.message || 'Error al obtener roles';
        throw new Error(message);
    }
}