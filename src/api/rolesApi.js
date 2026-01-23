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

export const crearTipoRolUsuario = async (dto) => {
    try {
        const { data } = await api.post('/tipoRolUsuario', dto);
        return data;
    } catch (error) {
        throw error.response?.data || error;
    }
};

export const actualizarTipoRolUsuario = async (id, dto) => {
    try {
        const { data } = await api.patch(`/tipoRolUsuario/${id}`, dto);
        
    } catch (error) {
        console.error("Error al actualizar rol:", error.response?.data || error.message);
        throw error.response?.data || error;
    }
};

export const eliminarTipoRolUsuario = async (id) => {
    try {
        const { data } = await api.delete(`/tipoRolUsuario/${id}`);
        return data;
    } catch (error) {
        throw error.response?.data || error;
    }
};