<script setup>
    import { ref, onMounted } from 'vue';
    import ClasificacionINEView from './ClasificacionINEView.vue';
    import LocacionView from './LocacionView.vue';
    import TipoLaborView from './TipoLaborView.vue';
    import RegimenHorarioView from './RegimenHorarioView.vue';
    import TipoJornadaView from './TipoJornadaView.vue';
    import TipoContratoView from './TipoContratoView.vue';
</script>

<template>
    <div class="container-fluid p-0">
        <div class=" border-0 bg-white pt-1">
            <div class="">
                <ul class="nav nav-pills " id="pills-tab" role="tablist">
                    <li class="nav-item">
                        <button class="nav-link active btn-size-oxxean-lg py-1" id="pills-tipo-contrato-tab" data-toggle="pill" data-target="#pills-tipo-contrato">
                        <i class="fa-solid fa-file-lines mr-2"></i>Tipo Contrato
                        </button>
                    </li>
                    <li class="nav-item ml-2">
                        <button class="nav-link  btn-size-oxxean-lg py-1" id="pills-tipo-jornada-tab" data-toggle="pill" data-target="#pills-tipo-jornada">
                        <i class="fa-solid fa-user-clock mr-2"></i>Tipo Jornada
                        </button>
                    </li>
                    <li class="nav-item ml-2">
                        <button class="nav-link  btn-size-oxxean-lg py-1" id="pills-regimen-horario-tab" data-toggle="pill" data-target="#pills-regimen-horario">
                        <i class="fa-solid fa-business-time mr-2"></i>Regimen Horario
                        </button>
                    </li>
                    <li class="nav-item ml-2">
                        <button class="nav-link  btn-size-oxxean-lg py-1" id="pills-tipo-labor-tab" data-toggle="pill" data-target="#pills-tipo-labor">
                        <i class="fa-solid fa-screwdriver-wrench mr-2"></i>Tipo Labor
                        </button>
                    </li>
                    <li class="nav-item ml-2">
                        <button class="nav-link  btn-size-oxxean-lg py-1" id="pills-clasificacion-ine-tab" data-toggle="pill" data-target="#pills-clasificacion-ine">
                        <i class="fa-solid fa-file-circle-plus mr-2"></i>Clasf. INE
                        </button>
                    </li>
                    <li class="nav-item ml-2">
                        <button class="nav-link  btn-size-oxxean-lg py-1" id="pills-locacion-tab" data-toggle="pill" data-target="#pills-locacion">
                        <i class="fa-solid fa-location-dot mr-2"></i>Locacion
                        </button>
                    </li>
                </ul>
                <div class="tab-content" id="pills-tabContent">
                    <div class="tab-pane fade show active" id="pills-tipo-contrato" role="tabpanel">
                        <TipoContratoView />
                    </div>
                    <div class="tab-pane fade" id="pills-tipo-jornada" role="tabpanel">
                        <TipoJornadaView />
                    </div>
                    <div class="tab-pane fade" id="pills-regimen-horario" role="tabpanel">
                        <RegimenHorarioView />
                    </div>
                    <div class="tab-pane fade" id="pills-tipo-labor" role="tabpanel">
                        <TipoLaborView />
                    </div>
                    <div class="tab-pane fade" id="pills-clasificacion-ine" role="tabpanel">
                        <ClasificacionINEView />
                    </div>
                    <div class="tab-pane fade" id="pills-locacion" role="tabpanel">
                        <LocacionView />
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>