<script setup>
import {defineProps} from "vue";

defineProps({
    html: String,
})
</script>

<template>
    <div class="my-3 raw-block" v-html="html"></div>
</template>

<style scoped>

</style>