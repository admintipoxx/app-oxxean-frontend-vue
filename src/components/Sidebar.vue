<script setup>
    import { ref } from 'vue';
    import { useRouter } from 'vue-router';

    const router = useRouter();
    const emit = defineEmits(['toggle']);
    const isCollapsed = ref(true); 

    const toggleSidebar = () => {
        isCollapsed.value = !isCollapsed.value;
        emit('toggle', isCollapsed.value);
    };

    const handleLogout = () => {
        localStorage.clear();
        router.push('/');
    };
</script>
<template>
    <div class="sidebar shadow m-2 rounded-lg bg-white" :class="{ 'collapsed': isCollapsed }">
        <div class="toggle-container">
            <button @click="toggleSidebar" class="btn-toggle">
                <i class="fas fa-bars"></i>
            </button>
            <span v-if="!isCollapsed" class="logo-text font-weight-bold ml-4" ><span class="text-oxxean-dark">OX</span><span class="text-oxxean-primary">XEAN</span></span>
        </div>
        
        <nav class="mt-1 flex-grow-1 px-1"> 
            <router-link to="/inicio" class="nav-link mb-1" title="Inicio" active-class="active">
                <span class="icon"><i class="fas fa-home"></i></span>
                <span v-if="!isCollapsed" class="link-text">Inicio</span>
            </router-link>
            <router-link to="/recursos-humanos" class="nav-link mb-1" title="Recursos Humandos" active-class="active">
                <span class="icon"><i class="fa-solid fa-people-arrows"></i></span>
                <span v-if="!isCollapsed" class="link-text">Nombradas</span>
            </router-link>

            <router-link to="/configuracion" class="nav-link mb-1" title="Configuración" active-class="active">
                <span class="icon"><i class="fas fa-cog"></i></span>
                <span v-if="!isCollapsed" class="link-text">Ajustes</span>
            </router-link>
        </nav>
        <div class="logout-section p-2">
            <button @click="handleLogout" class="btn-logout rounded" title="Cerrar Sesión">
                <span class="icon"><i class="fas fa-sign-out-alt"></i></span>
                <span v-if="!isCollapsed" class="link-text">Cerrar Sesión</span>
            </button>
        </div>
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
    width: 60px;
}

.toggle-container {
    height: 55px;
    display: flex;
    align-items: center;
    padding: 0 15px;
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
    padding: 12px 0;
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
    box-shadow: 0 4px 10px rgba(30, 97, 129, 0.3);
}

.icon {
    min-width: 50px; 
    text-align: center;
    font-size: 1.1rem;
}

.link-text {
    white-space: nowrap;
    font-size: 0.9rem;
    font-weight: 500;
}

.btn-logout {
    background: none;
    border: none;
    color: #e74c3c;
    width: 100%;
    display: flex;
    align-items: center;
    padding: 10px 0;
    cursor: pointer;
    border-radius: 8px;
    transition: 0.3s;
}

.btn-logout:hover {
    background-color: rgba(231, 76, 60, 0.1);
}
</style>