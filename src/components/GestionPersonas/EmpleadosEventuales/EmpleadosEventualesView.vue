<script setup>
  import { ref, onMounted } from 'vue';
  import DataTableComponents from '@/utils/DataTableComponents.vue';
  import { obtenerEmpleados } from '@/api/empleadoApi';

  const userColumns = [
    { key: 'numeroDocumentoEmpleado', label: 'N° Doc', width: '10%' },
    { key: 'nombreCompleto', label: 'Nombre', width: '15%' },
    { key: 'empresaNombre', label: 'Empresa', width: '20%' },
    { key: 'tipoLabor', label: 'Labor', width: '15%' },
    { key: 'jefaturaNombre', label: 'Supervisor', width: '15%' },
    { key: 'tipoEstadoEmpleado', label: 'Estado', width: '12%', align: 'center' }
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
        tipoEstadoEmpleado: emp.tipoEstadoEmpleado.tipoEstadoEmpleado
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
  <div class="d-flex justify-content-between align-items-center mb-3">
    <h5 class="text-oxxean-primary font-weight-bold mb-0">Lista Colaboradores Eventuales</h5>
    <router-link to="/gestion-personas/nueva-ficha-empleado" class="btn-oxxean-primary btn-size-oxxean btn-sm">
      <i class="fas fa-plus mr-1"></i> Agregar
    </router-link>
  </div>

  <DataTableComponents 
    :data="users" 
    :columns="userColumns" 
    :loading="loadingUsers" 
    filterKey="nombreCompleto" 
    searchPlaceholder="nombre"
  >
    <template #cell-status="{ item }">
      <span class="badge px-4 py-2 rounded-pill"
        :class="{ 
          'badge-warning text-dark': item.idTipoEstadoEmpleado === 1, 
          'badge-danger': item.idTipoEstadoEmpleado === 2, 
          'badge-success': item.idTipoEstadoEmpleado === 3
        }"
      >
        {{ item.idTipoEstadoEmpleado === 1 ? 'Bloqueado' : item.idTipoEstadoEmpleado === 2 ? 'Inactivo' : item.idTipoEstadoEmpleado === 3 ? 'Activo' : 'N/A' }}
      </span>
    </template>

    <template #actions="{ item }">
      <button class="btn btn-sm btn-light border text-warning mr-1 shadow-sm" @click="$router.push({ name: 'ActualizarFichaEmpleado', params: { idEmpleado: item.idEmpleado } })">
        <i class="fas fa-edit"></i>
      </button>
      <button class="btn btn-sm btn-light border text-danger shadow-sm">
        <i class="fa-solid fa-trash-can"></i>
      </button>
    </template>
  </DataTableComponents>
</template>