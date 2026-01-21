<script setup>
  import OrganizacionConfiguracion from '@/components/Configuraciones/Organizacion/OrganizacionConfiguracion.vue';
  import PrevisionConfiguracion from '@/components/Configuraciones/Prevision/PrevisionConfiguracion.vue';
  import BancoConfiguracion from '@/components/Configuraciones/Bancos/BancoConfiguracion.vue';
  import RolesConfiguracion from '@/components/Configuraciones/Roles/RolesConfiguracion.vue';
  import UsuariosConfiguracion from '@/components/Configuraciones/Usuarios/UsuariosConfiguracion.vue';
  import TarifarioConfiguracion from '@/components/Configuraciones/Tarifario/TarifarioConfiguracion.vue';
</script>

<template>
  <div class="container-fluid pt-2 p-2">
    <div class="card shadow border-0 bg-white pt-1">
      <div class="card-body p-2">
        <ul class="nav nav-pills" id="pills-tab" role="tablist">
          <li class="nav-item">
            <button class="shadow nav-link active btn-size-oxxean-lg" id="pills-users-tab" data-toggle="pill" data-target="#pills-users">
              <i class="fas fa-users mr-2"></i>Usuarios
            </button>
          </li>
          <li class="nav-item ml-2">
            <button class="shadow nav-link btn-size-oxxean-lg" id="pills-roles-tab" data-toggle="pill" data-target="#pills-roles">
              <i class="fas fa-user-shield mr-2"></i>Roles
            </button>
          </li>
          <li class="nav-item ml-2">
            <button class="shadow nav-link btn-size-oxxean-lg" id="pills-finanzas-tab" data-toggle="pill" data-target="#pills-finanzas">
              <i class="fa-solid fa-building-columns mr-2"></i>Finanzas
            </button>
          </li>
          <li class="nav-item ml-2">
            <button class="shadow nav-link btn-size-oxxean-lg" id="pills-prevision-tab" data-toggle="pill" data-target="#pills-prevision">
              <i class="fa-solid fa-hospital mr-2"></i>Previsión
            </button>
          </li>
          <li class="nav-item ml-2">
            <button class="shadow nav-link btn-size-oxxean-lg" id="pills-organizacion-tab" data-toggle="pill" data-target="#pills-organizacion">
              <i class="fa-solid fa-building mr-2"></i>Organización
            </button>
          </li>
          <li class="nav-item ml-2">
            <button class="shadow nav-link btn-size-oxxean-lg" id="pills-tarifario-tab" data-toggle="pill" data-target="#pills-tarifario">
              <i class="fa-solid fa-coins mr-2"></i>Tarifario
            </button>
          </li>
        </ul>
      </div>
    </div>

    <div class="card shadow border-0 bg-white mt-2">
      <div class="card-body p-2">

        <div class="tab-content" id="pills-tabContent">
          <div class="tab-pane fade show active" id="pills-users" role="tabpanel">
            <UsuariosConfiguracion />
          </div>
          <div class="tab-pane fade" id="pills-roles" role="tabpanel">
            <RolesConfiguracion />
          </div>
          <div class="tab-pane fade" id="pills-finanzas" role="tabpanel">
            <BancoConfiguracion />
          </div>
          <div class="tab-pane fade" id="pills-prevision" role="tabpanel">
            <PrevisionConfiguracion />
          </div>
          <div class="tab-pane fade" id="pills-organizacion" role="tabpanel">
            <OrganizacionConfiguracion />
          </div>
           <div class="tab-pane fade" id="pills-tarifario" role="tabpanel">
            <TarifarioConfiguracion />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>