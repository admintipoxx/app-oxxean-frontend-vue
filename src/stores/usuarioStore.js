import { defineStore } from 'pinia';
import { ref, computed } from 'vue';

export const useUsuarioStore = defineStore('usuario', () => {
    // Estado
    const usuario = ref(JSON.parse(localStorage.getItem('user')) || null);
    const token = ref(localStorage.getItem('token') || null);

    const idUsuario = computed(() => usuario.value?.idUsuario || null);
    const estaAutenticado = computed(() => !!token.value);
    const rolUsuario = computed(() => usuario.value?.rol?.idTipoRolUsuario || null);

    function setUsuarioSesion(userData, userToken) {
        usuario.value = userData;
        token.value = userToken;

        localStorage.setItem('token', userToken);
        localStorage.setItem('user', JSON.stringify(userData));
    }

    function cerrarSesion() {
        usuario.value = null;
        token.value = null;
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        localStorage.removeItem('idTipoRolUsuario');
    }

    return { 
        usuario, 
        token, 
        idUsuario, 
        estaAutenticado, 
        rolUsuario, 
        setUsuarioSesion, 
        cerrarSesion 
    };
});