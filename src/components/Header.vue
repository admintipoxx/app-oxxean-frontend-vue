<template>
  <nav class="navbar navbar-light bg-white sticky-top shadow-sm custom-header no-print mt-2 ml-2 rounded-lg pl-4 pr-1">
    <div class="d-flex w-100 align-items-center justify-content-between">
      
      <div class="flex-1 d-none d-md-block"></div>

      <div class="navbar-brand m-0">
        <img src="/icons/1.png" width="100" height="35" alt="Logo">
      </div>

      <div class="dropdown flex-1 d-flex justify-content-end">
        <button 
          class="btn btn-white d-flex align-items-center text-decoration-none user-dropdown no-caret p-0 mr-2" 
          type="button" 
          id="userMenu" 
          data-toggle="dropdown" 
          aria-haspopup="true" 
          aria-expanded="false"
        >
          <div class="user-icon-circle">
            <i class="fas fa-user text-white"></i>
          </div>
        </button>

        <div class="dropdown-menu dropdown-menu-right shadow border-0 mt-2" aria-labelledby="userMenu">
          <div class="dropdown-header border-bottom mb-2 text-center">
            <p class="mb-0 font-weight-bold text-dark">{{ usuarioStore.usuario?.nombreUsuario }}</p>
          </div>
          
          <button class="dropdown-item text-danger d-flex align-items-center" @click="handleLogout">
            <i class="fas fa-sign-out-alt mr-2"></i>
            Cerrar Sesión
          </button>
        </div>
      </div>

    </div>
  </nav>
</template>

<script setup>
  import { useUsuarioStore } from '@/stores/usuarioStore';
  import { useRouter } from 'vue-router';
  import Swal from 'sweetalert2';

  const usuarioStore = useUsuarioStore();
  const router = useRouter();

  const handleLogout = () => {
    Swal.fire({
      text: "¿Estás seguro que deseas cerrar sesión?",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Sí, salir',
      cancelButtonText: 'Cancelar',
      width: '350px',
      buttonsStyling: false, 
      customClass: {
        confirmButton: 'btn btn-sm px-4 mx-2 btn-oxxean', 
        cancelButton: 'btn btn-sm px-4 mx-2 btn-danger-custom'
      }
    }).then((result) => {
      if (result.isConfirmed) {
        usuarioStore.cerrarSesion();
        router.push('/');
      }
    });
  };
</script>

<style scoped>
.custom-header {
  height: 55px;
  width: 98.8%; 
  border-bottom: 1px solid #eee;
  z-index: 1000;
  display: flex;
}

.no-caret::after {
  display: none !important;
}

.user-icon-circle {
  background-color: #1E6181;
  width: 35px;
  height: 35px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: transform 0.2s;
}

.user-icon-circle:hover {
  transform: scale(1.05);
  background-color: #164a63;
}

.dropdown-menu {
  border-radius: 0.75rem;
  min-width: 180px;
}

.dropdown-item {
  padding: 10px 20px;
  font-size: 0.9rem;
}

/* Clases de utilidad para el centrado perfecto */
.flex-1 {
  flex: 1;
}
</style>