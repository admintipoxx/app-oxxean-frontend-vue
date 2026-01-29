<script setup>
  import { useRouter } from 'vue-router'
  import { ref, onMounted } from 'vue'

  const router = useRouter()
  const nombre = ref('')
  const rol = ref('')

  onMounted(() => {
    nombre.value = localStorage.getItem('userName') || 'Usuario'
    rol.value = localStorage.getItem('idTipoRolUsuario') || 'N/A'
  })

</script>

<template>
  <div class="container-fluid pt-2 p-2">
    <div class="jumbotron p-5 bg-white border-0 shadow">
      <h1 class="display-4 text-oxxean-primary">¡Bienvenido, {{ nombre }}!</h1>
      <p class="lead">Acceso exitoso al panel con Rol ID: <strong>{{ rol }}</strong></p>
      <hr class="my-4">
    </div>
  </div>
</template>

