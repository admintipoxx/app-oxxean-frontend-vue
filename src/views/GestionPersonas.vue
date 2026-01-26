<script setup>
  import { ref, onMounted } from 'vue';
  import DataTableComponents from '@/utils/DataTableComponents.vue';
  import { obtenerEmpleados } from '@/api/empleadoApi';

  const userColumns = [
    { key: 'numeroDocumentoEmpleado', label: 'N° Doc', width: '10%' },
    { key: 'nombreCompleto', label: 'Nombre', width: '17%' },
    { key: 'empresaNombre', label: 'Empresa', width: '17%' },
    { key: 'tipoLabor', label: 'Labor', width: '16%' },
    { key: 'jefaturaNombre', label: 'Supervisor', width: '13%' },
    { key: 'status', label: 'Estado', width: '13%' }
  ];

  const users = ref([]);
  const loadingUsers = ref(true);

  const fetchEmpleados = async () => {
    loadingUsers.value = true;
    try {
      const data = await obtenerEmpleados();
      users.value = data.map(emp => ({
        ...emp,
        nombreCompleto: `${emp.nombreEmpleado} ${emp.primerApellidoEmpleado} ${emp.segundoApellidoEmpleado || ''}`,
        empresaNombre: emp.datosOrganizacionEmpleado?.empresa?.nombreEmpresa || 'N/A',
        tipoLabor: emp.informacionLaboralEmpleado?.tipoLabor?.tipoLabor || 'N/A',
        jefaturaNombre: emp.datosOrganizacionEmpleado?.user?.nombreUsuario || 'Sin asignar',
        idEstado: emp.tipoEstadoEmpleado.idTipoEstadoEmpleado, 
        textoEstado: emp.tipoEstadoEmpleado?.tipoEstadoEmpleado || 'N/A'
      }));
    } catch (error) {
      console.error("Error al cargar Empleados:", error);
    } finally {
      loadingUsers.value = false;
    }
  };

  onMounted(fetchEmpleados);
</script>

<template>
  <div class="bg-white shadow m-2 rounded-lg p-2">
    <div class="d-flex justify-content-between align-items-center mb-3">
      <h5 class="text-oxxean-primary font-weight-bold mb-0">Lista Colaboradores Eventuales</h5>
      <router-link to="/gestion-personas/nueva-ficha-empleado" class="btn-oxxean-primary btn-size-oxxean btn-sm">
        <i class="fas fa-plus mr-1"></i> Agregar
      </router-link>
    </div>

    <DataTableComponents :data="users" :columns="userColumns"  :loading="loadingUsers"  filterKey="nombreCompleto" searchPlaceholder="nombre">
      <template #cell-status="{ item }">
        <div class="d-flex align-items-center font-weight-bold"
          :class="{ 
            'text-warning': item.idEstado === 1, 
            'text-danger': item.idEstado === 2, 
            'text-success': item.idEstado === 3
          }"
          style="font-size: 0.9rem;"
        >
          <i v-if="item.idEstado === 1" class="fa-solid fa-ban mr-2"></i>
          <i v-else-if="item.idEstado === 2" class="fa-solid fa-circle-xmark mr-2"></i>
          <i v-else-if="item.idEstado === 3" class="fa-regular fa-circle-check mr-2"></i>
          
          <span>{{ item.textoEstado }}</span>
        </div>
      </template>
      <template #actions="{ item }">
        <button class="btn btn-sm btn-light border text-oxxean-primary mr-1 shadow-sm">
          <i class="fa-solid fa-user-lock"></i>
        </button>
        <button class="btn btn-sm btn-light border text-oxxean-primary mr-1 shadow-sm" @click="$router.push({ name: 'ActualizarFichaEmpleado', params: { idEmpleado: item.idEmpleado } })">
          <i class="fas fa-edit"></i>
        </button>
        <button class="btn btn-sm btn-light border text-oxxean-primary shadow-sm">
          <i class="fa-solid fa-trash-can"></i>
        </button>
      </template>
    </DataTableComponents>
  </div>
</template>

<style>
  .badge-size{
    width: 100px;
  }
</style>