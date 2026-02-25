<script setup>
  import { computed, ref, onMounted, watch } from 'vue';
  import { useRoute } from 'vue-router';
  import Sidebar from './components/Sidebar.vue';
  import Header from './components/Header.vue';

  const route = useRoute();
  const isSidebarCollapsed = ref(true);
  const isInitialLoad = ref(true);

  const showSidebar = computed(() => {
    return route.path !== '/' && !route.meta.hideLayout;
  });

  const handleSidebarToggle = (collapsedState) => {
    isSidebarCollapsed.value = collapsedState;
  };

  const triggerNoAnimate = () => {
    isInitialLoad.value = true;
    setTimeout(() => {
      isInitialLoad.value = false;
    }, 100);
  };

  watch(showSidebar, () => {
    triggerNoAnimate();
  });

  onMounted(() => {
    triggerNoAnimate();
  });
</script>

<template>
  <div class="app-container bg-light" :class="{ 'no-animate': isInitialLoad }">
    <Sidebar v-if="showSidebar" @toggle="handleSidebarToggle" />
    
    <main class="" :class="['bg-light', { 'main-content': showSidebar, 'main-collapsed': showSidebar && isSidebarCollapsed }]">
      
      <Header v-if="showSidebar" />

      <div class="view-container">
        <router-view />
      </div>

    </main>
  </div>
</template>

<style scoped>
/* Tu CSS se mantiene exactamente igual */
.app-container {
  display: flex;
  min-height: 100vh;
  width: 100%;
}

main {
  position: relative;
  width: 100%;
  transition: margin-left 0.3s ease-in-out, width 0.3s ease-in-out;
  height: 100vh;      
  overflow: hidden;  
  display: flex;
  flex-direction: column;
}

.no-animate main,
.no-animate :deep(.sidebar-container),
.no-animate :deep(.custom-header) {
  transition: none !important;
}

.main-content {
  margin-left: 235px;
  width: calc(100% - 235px);
}

.main-collapsed {
  margin-left: 70px;
  width: calc(100% - 70px);
}

.view-container {
  padding: 0;
  flex: 1;
  overflow-y: auto; 
  width: 100%;
}

@media (max-width: 768px) {
  .main-content, .main-collapsed {
    margin-left: 0;
    width: 100%;
  }
}
</style>