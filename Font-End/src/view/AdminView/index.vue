<script setup>
    import layout from './component/layout.vue';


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

</style>