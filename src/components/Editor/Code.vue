<script setup>
import {defineProps} from "vue";

defineProps({
    code: String,
})
</script>

<template>
    <p>
        <code v-text="code"></code>
    </p>
</template>

<style scoped>

</style>