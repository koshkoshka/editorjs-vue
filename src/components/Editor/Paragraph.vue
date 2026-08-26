<script setup>
import {defineProps} from 'vue';

defineProps({
    text: String,
})
</script>

<template>
    <p v-html="text"></p>
</template>

<style scoped>

</style>