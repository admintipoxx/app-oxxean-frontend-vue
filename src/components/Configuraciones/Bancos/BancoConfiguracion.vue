<script setup>
    import { ref, onMounted } from 'vue';
    import BancoView from './BancoView.vue';
    import TipoCuentaView from './TipoCuentaView.vue';
    import FormaPagoView from './TipoFormaPagoView.vue';
</script>

<template>
    <div class="container-fluid p-0">
        <div class=" border-0 bg-white pt-1">
            <div class="">
                <ul class="nav nav-pills " id="pills-tab" role="tablist">
                    <li class="nav-item">
                        <button class="nav-link active btn-size-oxxean-lg py-1" id="pills-banco-tab" data-toggle="pill" data-target="#pills-banco">
                        <i class="fa-solid fa-building-columns mr-2"></i>Bancos
                        </button>
                    </li>
                    <li class="nav-item ml-2">
                        <button class="nav-link  btn-size-oxxean-lg py-1" id="pills-tipocuenta-tab" data-toggle="pill" data-target="#pills-tipocuenta">
                        <i class="fa-regular fa-credit-card mr-2"></i>Tipo Cuenta
                        </button>
                    </li>
                    <li class="nav-item ml-2">
                        <button class="nav-link  btn-size-oxxean-lg py-1" id="pills-formapago-tab" data-toggle="pill" data-target="#pills-formapago">
                        <i class="fa-solid fa-money-bill-1-wave mr-2"></i>Forma Pago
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
                </div>
            </div>
        </div>
    </div>
</template>