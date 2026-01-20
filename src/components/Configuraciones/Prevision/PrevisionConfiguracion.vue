<script setup>
    import { ref, onMounted } from 'vue';
    import TipoRegimenPrevisionalView from './TipoRegimenPrevisionalView.vue';
    import TipoFondoCotizacionView from './TipoFondoCotizacionView.vue';
    import TipoAfcView from './TipoAfcView.vue';
</script>

<template>
    <div class="container-fluid p-0">
        <div class=" border-0 bg-white pt-1">
            <div class="">
                <ul class="nav nav-pills " id="pills-tab" role="tablist">
                    <li class="nav-item">
                        <button class="nav-link active btn-size-oxxean-lg py-1" id="pills-regimen-previsional-tab" data-toggle="pill" data-target="#pills-regimen-previsional">
                        <i class="fa-solid fa-check-to-slot mr-2"></i>Regimen
                        </button>
                    </li>
                    <li class="nav-item ml-2">
                        <button class="nav-link  btn-size-oxxean-lg py-1" id="pills-tipo-fondo-cotizacion-tab" data-toggle="pill" data-target="#pills-tipo-fondo-cotizacion">
                        <i class="fa-solid fa-briefcase-medical mr-2"></i>Fondos
                        </button>
                    </li>
                    <li class="nav-item ml-2">
                        <button class="nav-link  btn-size-oxxean-lg py-1" id="pills-tipo-afc-tab" data-toggle="pill" data-target="#pills-tipo-afc">
                        <i class="fa-solid fa-house-medical mr-2"></i>Afc
                        </button>
                    </li>
                </ul>
                <div class="tab-content" id="pills-tabContent">
                    <div class="tab-pane fade show active" id="pills-regimen-previsional" role="tabpanel">
                        <TipoRegimenPrevisionalView />
                    </div>
                    <div class="tab-pane fade" id="pills-tipo-fondo-cotizacion" role="tabpanel">
                        <TipoFondoCotizacionView />
                    </div>
                    <div class="tab-pane fade" id="pills-tipo-afc" role="tabpanel">
                        <TipoAfcView />
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>