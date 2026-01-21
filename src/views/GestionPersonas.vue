<script setup>
import { ref, onMounted } from 'vue';
import DataTableComponents from '@/utils/DataTableComponents.vue';
import { obtenerEmpleados } from '@/api/empleadoApi'; 

// 1. Definir las columnas ajustadas a los campos de tu Entity
const userColumns = [
    
  { key: 'numeroDocumentoEmpleado', label: 'N° Doc', width: '10%' },
  { key: 'nombreCompleto', label: 'Nombre', width: '15%' }, 
  { key: 'empresaNombre', label: 'Empresa', width: '20%' }, 
  { key: 'cargoNombre', label: 'Cargo', width: '15%' },    
  { key: 'jefaturaNombre', label: 'Supervisor', width: '15%' }, 
  { key: 'tipoEstadoEmpleado', label: 'Estado', width: '12%', align: 'center' }
];

const users = ref([]);
const loadingUsers = ref(true);

const fetchEmpleados = async () => {
    loadingUsers.value = true;
    try {
        const data = await obtenerEmpleados();
        
        // 2. Mapear la data anidada a una estructura plana para la DataTable
        users.value = data.map(emp => ({
            ...emp,
            // Combinar nombres
            nombreCompleto: `${emp.nombreEmpleado} ${emp.primerApellidoEmpleado} ${emp.segundoApellidoEmpleado || ''}`,
            empresaNombre: emp.datosOrganizacionEmpleado?.empresa?.nombreEmpresa || 'N/A',
            cargoNombre: emp.datosOrganizacionEmpleado?.tipoCargo?.tipoCargo || 'N/A',
            jefaturaNombre: emp.datosOrganizacionEmpleado?.user?.nombreUsuario || 'Sin asignar',
            tipoEstadoEmpleado: emp.tipoEstadoEmpleado.tipoEstadoEmpleado
        }));
    } catch (error) {
        console.error("Error al cargar la tabla:", error);
    } finally {
        loadingUsers.value = false;
    }
};

onMounted(() => {
    fetchEmpleados();
});
</script>
<template>
    <div class="container-fluid pt-2 p-2">
        <div class="card shadow border-0 bg-white pt-1">
            <div class="card-body p-2">
                <ul class="nav nav-pills" id="pills-tab" role="tablist">
                    <li class="nav-item" role="presentation">
                        <button class="nav-link active btn-size-oxxean-lg py-1" id="pills-users-tab" data-toggle="pill" data-target="#pills-users" type="button" role="tab" aria-controls="pills-users" aria-selected="true">
                            <i class="fa-solid fa-users mr-2"></i>Empleados
                        </button>
                    </li>
                    <li class="nav-item ml-2" role="presentation">
                        <button class="nav-link btn-size-oxxean-lg py-1" id="pills-roles-tab" data-toggle="pill" data-target="#pills-roles" type="button" role="tab" aria-controls="pills-roles" aria-selected="false">
                            <i class="fas fa-user-shield mr-2"></i>Roles
                        </button>
                    </li>
                </ul>
                <hr class="mt-1 mb-2">
                <div class="tab-content" id="pills-tabContent">
                    <div class="tab-pane fade show active" id="pills-users" role="tabpanel" aria-labelledby="pills-users-tab">
                        <div class="d-flex justify-content-between align-items-center mb-3">
                            <h5 class="text-oxxean-primary font-weight-bold mb-0">Lista Empleados Eventuales</h5>
                            <router-link to="/gestion-personas/nueva-ficha-empleado" class="btn-oxxean-primary btn-size-oxxean btn-sm">
                                <i class="fas fa-plus mr-1"></i> Nuevo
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
                                <button class="btn btn-sm btn-warning text-white mr-2" @click="console.log('Editar ID:', item.idEmpleado)">
                                    <i class="fas fa-edit"></i>
                                </button>
                                <button class="btn btn-sm btn-danger">
                                    <i class="fa-solid fa-trash-can"></i>
                                </button>
                            </template>
                        </DataTableComponents>
                    </div>

                    <div class="tab-pane fade" id="pills-roles" role="tabpanel" aria-labelledby="pills-roles-tab">
                        <div class="d-flex justify-content-between align-items-center mb-4">
                            <h5 class="text-oxxean-primary font-weight-bold mb-0">Configuración de Roles</h5>
                            <button class="btn-oxxean-primary btn-size-oxxean btn-sm">
                                <i class="fas fa-plus mr-1"></i> Nuevo Rol
                            </button>
                        </div>
                        <!----
                        <DataTableComponents 
                            :data="roles" 
                            :columns="roleColumns" 
                            :loading="loadingRoles"
                            filterKey="tipoRolUsuario"
                            searchPlaceholder="nombre del rol"
                            fileName="Lista_Roles"
                            >
                            <template #actions="{ item }">
                                <button class="btn btn-sm btn-light text-primary mr-2" @click="console.log('Edit Role', item)">
                                <i class="fas fa-edit"></i>
                                </button>
                                <button class="btn btn-sm btn-light text-danger">
                                <i class="fas fa-trash"></i>
                                </button>
                            </template>
                        </DataTableComponents>
                        --->
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>
<style>

</style>