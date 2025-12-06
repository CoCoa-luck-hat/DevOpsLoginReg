<script setup></script>

<template>

    <div class="Div-main">
        <slot></slot>
    </div>

</template>

<style scoped>
    .Div-main{
        display: flex;
        flex-direction: column;
        min-height: 100vh;
        align-items: center;
        justify-content: center;
    }
</style>