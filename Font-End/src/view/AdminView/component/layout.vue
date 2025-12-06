<script setup>

</script>
<template>
    <div class="Div-main">
        <aside class="aside">

        </aside>
        <div class="container">
            <nav class="navbar">

            </nav>
            <div class="">
                <slot></slot>
            </div>
        </div>
    </div>
</template>
<style scoped>
    .Div-main{
        display: flex;
        min-height: 100vh;
    }
</style>