<template>
  <div class="spinner-overlay d-flex flex-column justify-content-center align-items-center">
    <div class="text-center p-4 bg-white rounded-lg shadow-sm">
      <div class="spinner-border custom-spinner" role="status">
        <span class="sr-only">Cargando...</span>
      </div>
      <h6 v-if="mensaje" class="mt-3 font-weight-bold" style="color: #1E6181;">
        {{ mensaje }}
      </h6>
    </div>
  </div>
</template>

<script setup>
defineProps(['mensaje']);
</script>

<style scoped>
.spinner-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.1); 
  backdrop-filter: blur(2px); 
  z-index: 1000;
  transition: all 0.3s ease;
}

.custom-spinner {
  width: 50px !important;
  height: 50px !important;
  border-width: 6px !important;
  color: #1E6181;
}

.bg-white {
  min-width: 150px;
  border: 1px solid rgba(0,0,0,0.05);
}
</style>