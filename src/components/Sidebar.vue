<script setup>
    import { ref } from 'vue';
    import { useRouter } from 'vue-router';

    const router = useRouter();
    const emit = defineEmits(['toggle']);
    
    const isCollapsed = ref(true); 

    const openMenus = ref({
        colaboradores: false,
        nombradas: false,
        mantenedores: false,
        datosColaborador: false,
        finanzas: false,
        prevision: false,
        organizacion: false,
        otros: false
    });

    const mainMenus = ['colaboradores', 'nombradas', 'mantenedores'];

    const toggleSidebar = () => {
        isCollapsed.value = !isCollapsed.value;
        if (isCollapsed.value) {
            closeAllSubmenus();
        }
        emit('toggle', isCollapsed.value);
    };

    const toggleSubmenu = (menu) => {
        if (isCollapsed.value) {
            isCollapsed.value = false;
            emit('toggle', isCollapsed.value);
        }
        if (mainMenus.includes(menu)) {
            mainMenus.forEach(m => {
                if (m !== menu) openMenus.value[m] = false;
            });
        }
        
        openMenus.value[menu] = !openMenus.value[menu];
    };

    const handleNavigation = () => {
        emit('toggle', isCollapsed.value);
    };

    const closeAllSubmenus = () => {
        Object.keys(openMenus.value).forEach(key => openMenus.value[key] = false);
    };
</script>

<template>
    <div class="sidebar shadow m-2 rounded-lg bg-white" :class="{ 'collapsed': isCollapsed }">
        <div class="toggle-container">
            <button @click="toggleSidebar" class="btn-toggle">
                <i class="fas fa-bars"></i>
            </button>
            <span v-if="!isCollapsed" class="logo-text font-weight-bold ml-4">
                <span class="text-oxxean-dark">OX</span><span class="text-oxxean-primary">XEAN</span>
            </span>
        </div>
        
        <nav class="mt-1 flex-grow-1 px-1 overflow-y-auto"> 
            <router-link to="/inicio" @click="handleNavigation" class="nav-link mb-1" title="Inicio" active-class="active">
                <span class="icon"><i class="fas fa-home"></i></span>
                <span v-if="!isCollapsed" class="link-text">Inicio</span>
            </router-link>

            <div class="submenu-container">
                <div @click="toggleSubmenu('colaboradores')" class="nav-link mb-1 cursor-pointer" :class="{'submenu-active': openMenus.colaboradores && !isCollapsed}">
                    <span class="icon"><i class="fa-solid fa-users-rectangle"></i></span>
                    <span v-if="!isCollapsed" class="link-text flex-grow-1">Colaboradores</span>
                    <i v-if="!isCollapsed" class="fas fa-chevron-right arrow" :class="{'rotate': openMenus.colaboradores}"></i>
                </div>
                <div v-if="openMenus.colaboradores && !isCollapsed" class="submenu-items">
                    <router-link to="/gestion-personas" @click="handleNavigation" class="nav-link sub-item" active-class="active">
                        <span class="guion mr-2">-</span>
                        <span class="link-text">Ficha Colaboradores</span>
                    </router-link>
                </div>
            </div>

            <div class="submenu-container">
                <div @click="toggleSubmenu('nombradas')" class="nav-link mb-1 cursor-pointer" :class="{'submenu-active': openMenus.nombradas && !isCollapsed}">
                    <span class="icon"><i class="fa-solid fa-file-circle-check"></i></span>
                    <span v-if="!isCollapsed" class="link-text flex-grow-1">Nombradas</span>
                    <i v-if="!isCollapsed" class="fas fa-chevron-right arrow" :class="{'rotate': openMenus.nombradas}"></i>
                </div>
                <div v-if="openMenus.nombradas && !isCollapsed" class="submenu-items">
                     <router-link to="/crear-nombrada" @click="handleNavigation" class="nav-link sub-item" active-class="active">
                        <span class="guion mr-2">-</span>
                        <span class="link-text">Crear Nomina</span>
                    </router-link>
                     <router-link to="/nombradas" @click="handleNavigation" class="nav-link sub-item" active-class="active">
                        <span class="guion mr-2">-</span>
                        <span class="link-text">Lista Nombradas</span>
                    </router-link>
                </div>
            </div>

            <div class="submenu-container">
                <div @click="toggleSubmenu('mantenedores')" class="nav-link mb-1 cursor-pointer" :class="{'submenu-active': openMenus.mantenedores && !isCollapsed}">
                    <span class="icon"><i class="fas fa-cog"></i></span>
                    <span v-if="!isCollapsed" class="link-text flex-grow-1">Mantenedores</span>
                    <i v-if="!isCollapsed" class="fas fa-chevron-right arrow" :class="{'rotate': openMenus.mantenedores}"></i>
                </div>
                
                <div v-if="openMenus.mantenedores && !isCollapsed" class="submenu-items">
                    <router-link to="/usuarios" @click="handleNavigation" class="nav-link sub-item" active-class="active">
                        <span class="guion mr-2">-</span>
                        <span class="link-text">Usuarios</span>
                    </router-link>
                    <router-link to="/roles" @click="handleNavigation" class="nav-link sub-item" active-class="active">
                        <span class="guion mr-2">-</span>
                        <span class="link-text">Roles</span>
                    </router-link>

                    <div class="submenu-container">
                        <div @click="toggleSubmenu('datosColaborador')" class="nav-link sub-item cursor-pointer" :class="{'submenu-active': openMenus.datosColaborador}">
                            <span class="guion mr-2">-</span>
                            <span class="link-text flex-grow-1">Datos Colaborador</span>
                            <i class="fas fa-chevron-right arrow" :class="{'rotate': openMenus.datosColaborador}"></i>
                        </div>
                        <div v-if="openMenus.datosColaborador" class="submenu-items ml-3">
                            <router-link to="/tipo-documento" @click="handleNavigation" class="nav-link sub-item" active-class="active">
                                <span class="guion mr-2">-</span>
                                <span class="link-text">Tipo Documento</span>
                            </router-link>
                            <router-link to="/estado-civil" @click="handleNavigation" class="nav-link sub-item" active-class="active">
                                <span class="guion mr-2">-</span>
                                <span class="link-text">Estado Civil</span>
                            </router-link>
                            <router-link to="/tipo-sexo" @click="handleNavigation" class="nav-link sub-item" active-class="active">
                                <span class="guion mr-2">-</span>
                                <span class="link-text">Tipo Sexo</span>
                            </router-link>
                            <router-link to="/estado-colaborador" @click="handleNavigation" class="nav-link sub-item" active-class="active">
                                <span class="guion mr-2">-</span>
                                <span class="link-text">Estado Colaborador</span>
                            </router-link>
                        </div>
                    </div>
                    <div class="submenu-container">
                        <div @click="toggleSubmenu('finanzas')" class="nav-link sub-item cursor-pointer" :class="{'submenu-active': openMenus.finanzas}">
                            <span class="guion mr-2">-</span>
                            <span class="link-text flex-grow-1">Finanzas</span>
                            <i class="fas fa-chevron-right arrow" :class="{'rotate': openMenus.finanzas}"></i>
                        </div>
                        <div v-if="openMenus.finanzas" class="submenu-items ml-3">
                            <router-link to="/bancos" @click="handleNavigation" class="nav-link sub-item" active-class="active">
                                <span class="guion mr-2">-</span>
                                <span class="link-text">Banco</span>
                            </router-link>
                            <router-link to="/tipo-cuenta" @click="handleNavigation" class="nav-link sub-item" active-class="active">
                                <span class="guion mr-2">-</span>
                                <span class="link-text">Tipo Cuenta</span>
                            </router-link>
                            <router-link to="/tipo-forma-pago" @click="handleNavigation" class="nav-link sub-item" active-class="active">
                                <span class="guion mr-2">-</span>
                                <span class="link-text">Tipo Forma Pago</span>
                            </router-link>
                        </div>
                    </div>
                    <div class="submenu-container">
                        <div @click="toggleSubmenu('prevision')" class="nav-link sub-item cursor-pointer" :class="{'submenu-active': openMenus.prevision}">
                            <span class="guion mr-2">-</span>
                            <span class="link-text flex-grow-1">Prevision</span>
                            <i class="fas fa-chevron-right arrow" :class="{'rotate': openMenus.prevision}"></i>
                        </div>
                        <div v-if="openMenus.prevision" class="submenu-items ml-3">
                            <router-link to="/tipo-regimen-previsional" @click="handleNavigation" class="nav-link sub-item" active-class="active">
                                <span class="guion mr-2">-</span>
                                <span class="link-text">Regimen Previsional</span>
                            </router-link>
                            <router-link to="/tipo-fondo-cotizacion" @click="handleNavigation" class="nav-link sub-item" active-class="active">
                                <span class="guion mr-2">-</span>
                                <span class="link-text">Fondo Cotizacion</span>
                            </router-link>
                            <router-link to="/tipo-afc" @click="handleNavigation" class="nav-link sub-item" active-class="active">
                                <span class="guion mr-2">-</span>
                                <span class="link-text">AFC</span>
                            </router-link>
                            <router-link to="/tipo-apv" @click="handleNavigation" class="nav-link sub-item" active-class="active">
                                <span class="guion mr-2">-</span>
                                <span class="link-text">APV</span>
                            </router-link>
                            <router-link to="/plan-previsional" @click="handleNavigation" class="nav-link sub-item" active-class="active">
                                <span class="guion mr-2">-</span>
                                <span class="link-text">Plan Previsional</span>
                            </router-link>
                        </div>
                    </div>
                    <div class="submenu-container">
                        <div @click="toggleSubmenu('organizacion')" class="nav-link sub-item cursor-pointer" :class="{'submenu-active': openMenus.organizacion}">
                            <span class="guion mr-2">-</span>
                            <span class="link-text flex-grow-1">Organizacion</span>
                            <i class="fas fa-chevron-right arrow" :class="{'rotate': openMenus.organizacion}"></i>
                        </div>
                        <div v-if="openMenus.organizacion" class="submenu-items ml-3">
                            <router-link to="/empresa" @click="handleNavigation" class="nav-link sub-item" active-class="active">
                                <span class="guion mr-2">-</span>
                                <span class="link-text">Empresa</span>
                            </router-link>
                            <router-link to="/tipo-labor" @click="handleNavigation" class="nav-link sub-item" active-class="active">
                                <span class="guion mr-2">-</span>
                                <span class="link-text">Tipo Labor</span>
                            </router-link>
                            <router-link to="/tipo-estado-sindicato" @click="handleNavigation" class="nav-link sub-item" active-class="active">
                                <span class="guion mr-2">-</span>
                                <span class="link-text">Estado Sindicato</span>
                            </router-link>
                            <router-link to="/tipo-recinto" @click="handleNavigation" class="nav-link sub-item" active-class="active">
                                <span class="guion mr-2">-</span>
                                <span class="link-text">Tipo Recinto</span>
                            </router-link>
                            <router-link to="/tipo-jornada" @click="handleNavigation" class="nav-link sub-item" active-class="active">
                                <span class="guion mr-2">-</span>
                                <span class="link-text">Tipo Jornada</span>
                            </router-link>
                            <router-link to="/tipo-contrato" @click="handleNavigation" class="nav-link sub-item" active-class="active">
                                <span class="guion mr-2">-</span>
                                <span class="link-text">Tipo Contrato</span>
                            </router-link>
                            <router-link to="/tipo-regimen-horario" @click="handleNavigation" class="nav-link sub-item" active-class="active">
                                <span class="guion mr-2">-</span>
                                <span class="link-text">Regimen Horario</span>
                            </router-link>
                            <router-link to="/locacion" @click="handleNavigation" class="nav-link sub-item" active-class="active">
                                <span class="guion mr-2">-</span>
                                <span class="link-text">Locacion</span>
                            </router-link>
                            <router-link to="/clasificacion-ine" @click="handleNavigation" class="nav-link sub-item" active-class="active">
                                <span class="guion mr-2">-</span>
                                <span class="link-text">Clasificacion INE</span>
                            </router-link>
                            <router-link to="/tipo-periodo-pago" @click="handleNavigation" class="nav-link sub-item" active-class="active">
                                <span class="guion mr-2">-</span>
                                <span class="link-text">Tipo Periodo Pago</span>
                            </router-link>
                            <router-link to="/tarifario" @click="handleNavigation" class="nav-link sub-item" active-class="active">
                                <span class="guion mr-2">-</span>
                                <span class="link-text">Tarifario</span>
                            </router-link>
                        </div>
                    </div>
                    <div class="submenu-container">
                        <div @click="toggleSubmenu('otros')" class="nav-link sub-item cursor-pointer" :class="{'submenu-active': openMenus.otros}">
                            <span class="guion mr-2">-</span>
                            <span class="link-text flex-grow-1">Otros</span>
                            <i class="fas fa-chevron-right arrow" :class="{'rotate': openMenus.otros}"></i>
                        </div>
                        <div v-if="openMenus.otros" class="submenu-items ml-3">
                            <router-link to="/pais" @click="handleNavigation" class="nav-link sub-item" active-class="active">
                                <span class="guion mr-2">-</span>
                                <span class="link-text">Pais</span>
                            </router-link>
                            <router-link to="/region" @click="handleNavigation" class="nav-link sub-item" active-class="active">
                                <span class="guion mr-2">-</span>
                                <span class="link-text">Region</span>
                            </router-link>
                            <router-link to="/comuna" @click="handleNavigation" class="nav-link sub-item" active-class="active">
                                <span class="guion mr-2">-</span>
                                <span class="link-text">Comuna</span>
                            </router-link>
                        </div>
                    </div>
                </div>
            </div>
        </nav>
    </div>
</template>

<style scoped>
.sidebar {
    width: 220px;
    height: 98vh; 
    position: fixed;
    left: 0;
    top: 0;
    transition: all 0.3s ease-in-out;
    display: flex;
    flex-direction: column;
    z-index: 1000;
}

.sidebar.collapsed {
    width: 55px;
}

.toggle-container {
    height: 55px;
    display: flex;
    align-items: center;
    padding: 0 14px;
}

.btn-toggle {
    background: none;
    border: none;
    color: #1E6181; 
    font-size: 1.1rem;
    cursor: pointer;
}

.nav-link {
    color: #7f8c8d; 
    padding: 11px 0;
    display: flex;
    align-items: center;
    text-decoration: none;
    transition: all 0.2s;
    border-radius: 8px; 
}

.nav-link:hover {
    background-color: rgba(30, 97, 129, 0.1);
    color: #1E6181;
}

.nav-link.active {
    background-color: #1E6181 !important;
    color: white !important;
}

.icon {
    min-width: 45px; 
    text-align: center;
    font-size: 1.1rem;
}

.link-text {
    white-space: nowrap;
    font-size: 0.9rem;
    font-weight: 500;
}

.cursor-pointer {
    cursor: pointer;
}

.arrow {
    font-size: 0.7rem;
    margin-right: 10px;
    transition: transform 0.3s ease;
}

.arrow.rotate {
    transform: rotate(90deg);
}

/* La línea gris vertical */
.submenu-items {
    margin-left: 20px; 
    border-left: 2px solid #eee; 
    margin-bottom: 5px;
}

/* El guion "-" al lado de los textos */
.guion {
    font-weight: bold;
    color: #ccc;
    width: 20px;
    text-align: center;
}

.sub-item {
    height: 40px;
    font-size: 0.85rem !important;
}

.submenu-active {
    color: #1E6181;
    background-color: rgba(30, 98, 129, 0.191);
}

/* Scroll en el menú si es muy largo */
.overflow-y-auto {
    overflow-y: auto;
    scrollbar-width: thin;
}

.ml-3 {
    margin-left: 1rem !important;
}
</style>