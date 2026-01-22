<script setup>
const props = defineProps({
    modelValue: Boolean, 
    title: String,
    loading: Boolean
});

const emit = defineEmits(['update:modelValue', 'confirm']);

const close = () => {
    emit('update:modelValue', false);
};
</script>

<template>
    <div v-if="modelValue" class="modal-overlay">
        <div class="modal-container shadow-lg">
            <div class="modal-header-oxxean">
                <h5 class="m-0 r">{{ title }}</h5>
                <button @click="close" class="close-btn">&times;</button>
            </div>
            
            <div class="modal-body-oxxean">
                <slot></slot>
            </div>

            <div class="modal-footer-oxxean">
                <button @click="close" class="btn btn-secondary btn-sm" :disabled="loading">
                    Cancelar
                </button>
                <button @click="emit('confirm')" class="btn btn-primary-oxxean btn-sm" :disabled="loading">
                    <span v-if="loading" class="spinner-border spinner-border-sm mr-1"></span>
                    {{ loading ? 'Procesando...' : 'Confirmar' }}
                </button>
            </div>
        </div>
    </div>
</template>

<style scoped>
.modal-overlay {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(0, 0, 0, 0.5);
    display: flex;
    justify-content: center;
    align-items: center;
    z-index: 1050;
}

.modal-container {
    background: white;
    width: 100%;
    max-width: 500px;
    border-radius: 8px;
    overflow: hidden;
    animation: fadeIn 0.2s ease-out;
}

.modal-header-oxxean {
    background-color: #1E6181;
    color: white;
    padding: 5px;
    padding-left: 20px;
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.modal-body-oxxean {
    padding: 20px;
}

.modal-footer-oxxean {
    padding: 15px;
    border-top: 1px solid #eee;
    display: flex;
    justify-content: flex-end;
    gap: 10px;
}

.close-btn {
    background: none;
    border: none;
    color: white;
    font-size: 1.5rem;
    cursor: pointer;
}

.btn-primary-oxxean {
    background-color: #1E6181;
    color: white;
    border: none;
}

@keyframes fadeIn {
    from { opacity: 0; transform: translateY(-20px); }
    to { opacity: 1; transform: translateY(0); }
}
</style>