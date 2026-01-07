<script setup>

</script>
<template>
    <div class="container-fluid pt-2 p-2">
        <div class="card shadow border-0 bg-white pt-1">
            <div class="card-body p-2">
                <ul class="nav nav-pills" id="pills-tab" role="tablist">
                    <li class="nav-item" role="presentation">
                        <button class="nav-link active btn-size-oxxean-lg" id="pills-users-tab" data-toggle="pill" data-target="#pills-users" type="button" role="tab" aria-controls="pills-users" aria-selected="true">
                            <i class="fa-solid fa-file-lines mr-2"></i>Ficha Empleados
                        </button>
                    </li>
                    <li class="nav-item ml-2" role="presentation">
                        <button class="nav-link btn-size-oxxean" id="pills-roles-tab" data-toggle="pill" data-target="#pills-roles" type="button" role="tab" aria-controls="pills-roles" aria-selected="false">
                            <i class="fas fa-user-shield mr-2"></i>Roles
                        </button>
                    </li>
                </ul>
                <hr class="mt-1 mb-2">
                <div class="tab-content" id="pills-tabContent">
                    <div class="tab-pane fade show active" id="pills-users" role="tabpanel" aria-labelledby="pills-users-tab">
                        <div class="d-flex justify-content-between align-items-center mb-3">
                            <h5 class="text-oxxean-primary font-weight-bold mb-0">Ficha Empleados</h5>
                            <router-link to="/recursos-humanos/nuevo-empleado" class="btn-oxxean-primary ">
                                <i class="fas fa-plus mr-1"></i> Nuevo Empleado
                            </router-link>
                        </div>
                        <!----<DataTable 
                            :data="users" 
                            :columns="userColumns" 
                            :loading="loadingUsers"
                            filterKey="nombreUsuario"
                            searchPlaceholder="nombre"
                            >
                            <template #cell-status="{ item }">
                                <span class="badge px-4 py-2 rounded-pill" :class="item.status === 1 ? 'badge-success' : 'badge-danger'">
                                {{ item.status === 1 ? 'Activo' : 'Inactivo' }}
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
                        </DataTable>
                        --->
                    </div>

                    <div class="tab-pane fade" id="pills-roles" role="tabpanel" aria-labelledby="pills-roles-tab">
                        <div class="d-flex justify-content-between align-items-center mb-4">
                            <h5 class="text-oxxean-primary font-weight-bold mb-0">Configuración de Roles</h5>
                            <button class="btn btn-primary btn-sm btn-size-oxxean shadow-sm">
                                <i class="fas fa-plus mr-1"></i> Nuevo Rol
                            </button>
                        </div>
                        <!----
                        <DataTable 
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
                        </DataTable>
                        --->
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>
<style>

</style>