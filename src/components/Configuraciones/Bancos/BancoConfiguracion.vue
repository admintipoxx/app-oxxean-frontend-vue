<script setup>
    import { ref, onMounted } from 'vue';
    import BancoView from './BancoView.vue';
    import TipoCuentaView from './TipoCuentaView.vue';
    import FormaPagoView from './FormaPagoView.vue';
    import MonedaView from './MonedaView.vue';
</script>

<template>
    <div class="container-fluid">
        <div class=" border-0 bg-white pt-1">
            <div class=" p-2">
                <ul class="nav nav-pills d-flex justify-content-between align-items-center " id="pills-tab" role="tablist">
                    <li class="nav-item">
                        <button class="nav-link active btn-size-oxxean-lg" id="pills-banco-tab" data-toggle="pill" data-target="#pills-banco">
                        <i class="fas fa-users mr-2"></i>Bancos
                        </button>
                    </li>
                    <li class="nav-item ml-2">
                        <button class="nav-link btn-size-oxxean-lg" id="pills-tipocuenta-tab" data-toggle="pill" data-target="#pills-tipocuenta">
                        <i class="fas fa-user-shield mr-2"></i>Tipo Cuenta
                        </button>
                    </li>
                    <li class="nav-item ml-2">
                        <button class="nav-link btn-size-oxxean-lg" id="pills-formapago-tab" data-toggle="pill" data-target="#pills-formapago">
                        <i class="fa-solid fa-building-columns mr-2"></i>Forma Pago
                        </button>
                    </li>
                    <li class="nav-item ml-2">
                        <button class="nav-link btn-size-oxxean-lg" id="pills-moneda-tab" data-toggle="pill" data-target="#pills-moneda">
                        <i class="fa-solid fa-person-shelter mr-2"></i>Moneda
                        </button>
                    </li>
                </ul>
                <div class="tab-content" id="pills-tabContent">
                    <div class="tab-pane fade show active" id="pills-banco" role="tabpanel">
                        <BancoView />
                    </div>
                    <div class="tab-pane fade" id="pills-tipocuenta" role="tabpanel">
                        <TipoCuentaView />
                    </div>
                    <div class="tab-pane fade" id="pills-formapago" role="tabpanel">
                        <FormaPagoView />
                    </div>
                    <div class="tab-pane fade" id="pills-moneda" role="tabpanel">
                        <MonedaView />
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>