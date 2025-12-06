<script setup>
import { useRoute } from 'vuetify/lib/composables/router';
import layout from './component/layout.vue';

const route = useRoute()

</script>

<template>
    <layout>
        <router-view v-slot="{ Component }">
            <transition name="page" mode="out-in">
                <component :is="Component" :key="route.name"></component>
            </transition>
        </router-view>
    </layout>

</template>

<style scoped>
.page-enter-active,
.page-leave-active {
    transition: all 0.3s ease;
}

.page-enter-from {
    opacity: 0;
    transform: scale(0.5);
}

.page-enter-to {
    opacity: 1;
    transform: scale(1);

}

.page-leave-to {
    opacity: 0;
    transform: scale(0.5);

}
</style>