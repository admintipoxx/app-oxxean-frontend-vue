<script setup>
import { ref, onMounted } from 'vue';
import DataTableComponents from '@/utils/DataTableComponents.vue';

// 1. Definir las columnas ampliadas
const userColumns = [
  { key: 'nombreUsuario', label: 'Nombre', width: '20%' },
  { key: 'rut', label: 'N° Doc', width: '10%' },
  { key: 'empresa', label: 'Empresa', width: '12%' },
  { key: 'especialidad', label: 'Especialidad', width: '15%' },
  { key: 'supervisor', label: 'Supervisor', width: '12%' },
  { key: 'contratadoPor', label: 'Contrató', width: '12%' },
  { key: 'status', label: 'Estado', width: '12%', align: 'center' }
];

const users = ref([]);
const loadingUsers = ref(true);

onMounted(() => {
    setTimeout(() => {
        users.value = [
            { id: 1, nombreUsuario: 'Juan Pérez', rut: '12.333.444-6', empresa: 'OXXEAN PMO', especialidad: 'Operador de Grúa', supervisor: 'Ricardo Lagos', art22: 'Si', contratadoPor: 'Pedro Aguirre', estadoFicha: 1, status: 3 },
            { id: 2, nombreUsuario: 'María García', rut: '15.222.333-K', empresa: 'OXXEAN CHACABUCO', especialidad: 'Cargador', supervisor: 'Ricardo Lagos', art22: 'No', contratadoPor: 'Marta Díaz', estadoFicha: 1, status: 3 },
            { id: 3, nombreUsuario: 'Carlos Soto', rut: '18.444.555-2', empresa: 'OXXEAN PMO', especialidad: 'Mecánico Portuario', supervisor: 'Andrea Rivas', art22: 'No', contratadoPor: 'Pedro Aguirre', estadoFicha: 0, status: 3 },
            { id: 4, nombreUsuario: 'Ana López', rut: '10.888.999-0', empresa: 'OXXEAN CHACABUCO', especialidad: 'Cargador', supervisor: 'Andrea Rivas', art22: 'Si', contratadoPor: 'Marta Díaz', estadoFicha: 1, status: 3 },
            { id: 5, nombreUsuario: 'Roberto Muñoz', rut: '14.555.666-7', empresa: 'OXXEAN PMO', especialidad: 'Operador de Grúa', supervisor: 'Ricardo Lagos', art22: 'No', contratadoPor: 'Pedro Aguirre', estadoFicha: 1, status: 3 },
            { id: 6, nombreUsuario: 'Lucía Fernández', rut: '17.111.222-3', empresa: 'OXXEAN CHACABUCO', especialidad: 'Cargador', supervisor: 'Sebastian Toro', art22: 'No', contratadoPor: 'Marta Díaz', estadoFicha: 0, status: 3 },
            { id: 7, nombreUsuario: 'Diego González', rut: '16.777.888-9', empresa: 'OXXEAN PMO', especialidad: 'Operador de Grúa', supervisor: 'Sebastian Toro', art22: 'Si', contratadoPor: 'Pedro Aguirre', estadoFicha: 1, status: 3 },
            { id: 8, nombreUsuario: 'Patricia Vera', rut: '13.444.222-5', empresa: 'OXXEAN CHACABUCO', especialidad: 'Mecánico Portuario', supervisor: 'Ricardo Lagos', art22: 'No', contratadoPor: 'Marta Díaz', estadoFicha: 1, status: 1 },
            { id: 9, nombreUsuario: 'Fernando Rojas', rut: '11.999.888-K', empresa: 'OXXEAN PMO', especialidad: 'Operador de Grúa', supervisor: 'Andrea Rivas', art22: 'Si', contratadoPor: 'Pedro Aguirre', estadoFicha: 1, status: 3 },
            { id: 10, nombreUsuario: 'Sonia Tapia', rut: '19.222.111-4', empresa: 'OXXEAN CHACABUCO', especialidad: 'Cargador', supervisor: 'Andrea Rivas', art22: 'No', contratadoPor: 'Marta Díaz', estadoFicha: 0, status: 3 },
            { id: 11, nombreUsuario: 'Ricardo Silva', rut: '12.666.555-8', empresa: 'OXXEAN PMO', especialidad: 'Mecánico Portuario', supervisor: 'Ricardo Lagos', art22: 'Si', contratadoPor: 'Pedro Aguirre', estadoFicha: 1, status: 1 },
            { id: 12, nombreUsuario: 'Elena Morales', rut: '15.888.777-1', empresa: 'OXXEAN CHACABUCO', especialidad: 'Operador de Grúa', supervisor: 'Sebastian Toro', art22: 'No', contratadoPor: 'Marta Díaz', estadoFicha: 1, status: 1 },
            { id: 13, nombreUsuario: 'Mauricio Araya', rut: '14.333.999-0', empresa: 'OXXEAN PMO', especialidad: 'Cargador', supervisor: 'Sebastian Toro', art22: 'No', contratadoPor: 'Pedro Aguirre', estadoFicha: 0, status: 3 },
            { id: 14, nombreUsuario: 'Claudia Castro', rut: '17.555.444-6', empresa: 'OXXEAN CHACABUCO', especialidad: 'Mecánico Portuario', supervisor: 'Ricardo Lagos', art22: 'Si', contratadoPor: 'Marta Díaz', estadoFicha: 1, status: 3 },
            { id: 15, nombreUsuario: 'Andrés Valenzuela', rut: '16.222.888-3', empresa: 'OXXEAN PMO', especialidad: 'Operador de Grúa', supervisor: 'Andrea Rivas', art22: 'No', contratadoPor: 'Pedro Aguirre', estadoFicha: 1, status: 3 },
            { id: 16, nombreUsuario: 'Paola Nuñez', rut: '13.111.000-7', empresa: 'OXXEAN CHACABUCO', especialidad: 'Cargador', supervisor: 'Andrea Rivas', art22: 'No', contratadoPor: 'Marta Díaz', estadoFicha: 0, status: 3 },
            { id: 17, nombreUsuario: 'Jorge Herrera', rut: '10.444.333-2', empresa: 'OXXEAN PMO', especialidad: 'Mecánico Portuario', supervisor: 'Ricardo Lagos', art22: 'Si', contratadoPor: 'Pedro Aguirre', estadoFicha: 1, status: 3 },
            { id: 18, nombreUsuario: 'Bárbara Salinas', rut: '18.777.666-K', empresa: 'OXXEAN CHACABUCO', especialidad: 'Operador de Grúa', supervisor: 'Sebastian Toro', art22: 'No', contratadoPor: 'Marta Díaz', estadoFicha: 1, status: 3 },
            { id: 19, nombreUsuario: 'Gabriel Lagos', rut: '15.000.111-5', empresa: 'OXXEAN PMO', especialidad: 'Cargador', supervisor: 'Ricardo Lagos', art22: 'Si', contratadoPor: 'Pedro Aguirre', estadoFicha: 1, status: 3 },
            { id: 20, nombreUsuario: 'Mónica Cárcamo', rut: '12.999.444-9', empresa: 'OXXEAN CHACABUCO', especialidad: 'Mecánico Portuario', supervisor: 'Sebastian Toro', art22: 'No', contratadoPor: 'Marta Díaz', estadoFicha: 0, status: 3 }
        ];
        loadingUsers.value = false;
    }, 1000); 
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
                        <DataTableComponents :data="users"  :columns="userColumns"  :loading="loadingUsers" filterKey="nombreUsuario" searchPlaceholder="nombre">
                            <template #cell-status="{ item }">
                                <span class="badge px-4 py-2 rounded-pill"
                                    :class="{ 'badge-warning text-dark': item.status === 1, 'badge-danger': item.status === 2, 'badge-success': item.status === 3}"
                                >
                                    {{ item.status === 1 ? 'Bloqueado' : item.status === 2 ? 'Inactivo' : item.status === 3 ? 'Activo' : 'N/A' }}
                                </span>
                            </template>

                            <template #actions="{ item }">
                                <button class="btn btn-sm btn-light text-primary mr-2" @click="console.log('Edit', item)">
                                <i class="fas fa-edit"></i>
                                </button>
                                <button class="btn btn-sm btn-light text-danger">
                                <i class="fas fa-trash"></i>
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