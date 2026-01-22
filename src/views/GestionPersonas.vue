<script setup>
    import EmpleadosEventualesView from '@/components/GestionPersonas/EmpleadosEventuales/EmpleadosEventualesView.vue';
</script>

<template>
  <div class="container-fluid pt-2 p-2">
    <div class="card shadow border-0 bg-white pt-1">
      <div class="card-body p-2">
        <ul class="nav nav-pills" id="pills-tab" role="tablist">
          <li class="nav-item" role="presentation">
            <button class="nav-link active btn-size-oxxean-lg py-2" id="pills-users-tab" data-toggle="pill" data-target="#pills-users" type="button" role="tab">
              <i class="fa-solid fa-users-rectangle mr-2"></i>Colaboradores
            </button>
          </li>
        </ul>
      </div>
    </div>

    <div class="card shadow border-0 bg-white mt-2">
      <div class="card-body p-2">
        <div class="tab-content" id="pills-tabContent">
          <div class="tab-pane fade show active" id="pills-users" role="tabpanel">
            <EmpleadosEventualesView />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>