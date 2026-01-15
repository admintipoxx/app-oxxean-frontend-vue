<script setup>
  import UsuariosTab from '@/components/Configuraciones/Usuarios/UsuariosConfiguracion.vue';
  import RolesTab from '@/components/Configuraciones/Roles/RolesConfiguracion.vue';
  import BancoTab from '@/components/Configuraciones/Bancos/BancoConfiguracion.vue'
</script>

<template>
  <div class="container-fluid pt-2 p-2">
    <div class="card shadow border-0 bg-white pt-1">
      <div class="card-body p-2">
        <ul class="nav nav-pills" id="pills-tab" role="tablist">
          <li class="nav-item">
            <button class="nav-link active btn-size-oxxean" id="pills-users-tab" data-toggle="pill" data-target="#pills-users">
              <i class="fas fa-users mr-2"></i>Usuarios
            </button>
          </li>
          <li class="nav-item ml-2">
            <button class="nav-link btn-size-oxxean" id="pills-roles-tab" data-toggle="pill" data-target="#pills-roles">
              <i class="fas fa-user-shield mr-2"></i>Roles
            </button>
          </li>
          <li class="nav-item ml-2">
            <button class="nav-link btn-size-oxxean" id="pills-bancos-tab" data-toggle="pill" data-target="#pills-bancos">
              <i class="fa-solid fa-building-columns mr-2"></i>Bancos
            </button>
          </li>
          <li class="nav-item ml-2">
            <button class="nav-link btn-size-oxxean" id="pills-apv-tab" data-toggle="pill" data-target="#pills-apv">
              <i class="fa-solid fa-person-shelter mr-2"></i>APV
            </button>
          </li>
          
        </ul>

        <hr class="mt-1 mb-2">

        <div class="tab-content" id="pills-tabContent">
          <div class="tab-pane fade show active" id="pills-users" role="tabpanel">
            <UsuariosTab />
          </div>
          <div class="tab-pane fade" id="pills-roles" role="tabpanel">
            <RolesTab />
          </div>
          <div class="tab-pane fade" id="pills-bancos" role="tabpanel">
            <BancoTab />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>