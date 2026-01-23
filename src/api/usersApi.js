import api from './axios';

export async function login(nombreUsuario, passwordUsuario) {
  try {
    const response = await api.post('/auth/login', {
      nombreUsuario,
      passwordUsuario
    });
    return response.data;
  } catch (error) {
    const message = error.response?.data?.message || 'Error de conexión';
    throw new Error(message);
  }
}

export async function getAllUsers() {
  try {
    const token = localStorage.getItem('token');
    const response = await api.get('/users', {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });
    return response.data; 
  } catch (error) {
    const message = error.response?.data?.message || 'Error al obtener usuarios';
    throw new Error(message);
  }
}

export async function registerUser(userData) {
    try {
        const response = await api.post('/users/register', {
            nombreUsuario: userData.nombreUsuario,
            passwordUsuario: userData.passwordUsuario,
            status: Number(userData.status),
            idTipoRolUsuario: Number(userData.idTipoRolUsuario)
        });
        return response.data;
    } catch (error) {
        const message = error.response?.data?.message || 'Error al registrar usuario';
        throw new Error(message);
    }
}

export async function getAllUsersCharge() {
  try {
      const response = await api.get('/users/jefatura-supervisores');
      return response;
  } catch (error) {
      console.error("Error al obtener Jefaturas - Supervisores:", error.response?.data || error.message);
      throw error.response?.data || error;
  }
}

export async function updateUser(id, userData) {
    try {
        const response = await api.patch(`/users/${id}`, {
            nombreUsuario: userData.nombreUsuario,
            passwordUsuario: userData.passwordUsuario || undefined, 
            status: Number(userData.status),
            idTipoRolUsuario: Number(userData.idTipoRolUsuario)
        });
        return response.data;
    } catch (error) {
        const message = error.response?.data?.message || 'Error al actualizar usuario';
        throw new Error(message);
    }
}

export async function deleteUser(id) {
    try {
        const response = await api.delete(`/users/${id}`);
        return response.data;
    } catch (error) {
        const message = error.response?.data?.message || 'Error al eliminar usuario';
        throw new Error(message);
    }
}
