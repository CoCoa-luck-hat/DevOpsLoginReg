<script setup>
import { useToastStore } from '@/stores/toast';

const ToastStore = useToastStore()
</script>
<template>
    <transition-group name="toast" tag="div" class="toast">
        <div v-for="toast in ToastStore.toasts" :key="toast.id" :class="toast.type" class="alert">
            {{ toast.message }}
        </div>
    </transition-group>
</template>

<style scoped>
.toast{
    position: fixed;
    bottom: 5px;
    right: 5px;
    display: flex;
    flex-direction: column-reverse;
    gap: 10px;
    z-index: 999999999;
}

.alert{
    color: white;
    padding: 10px 20px;
    border-radius: 10px;
}

.toast-enter-active,
.toast-leave-active {
    transition: all 0.5s ease;
}

.toast-enter-from {
    opacity: 0;
    transform: translateY(50px);
}

.toast-enter-to {
    opacity: 1;
    transform: translateY(0px);
}

.toast-leave-to {
    opacity: 0;
    transform: scale(0);
}
</style>