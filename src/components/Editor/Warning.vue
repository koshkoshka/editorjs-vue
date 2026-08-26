<script setup>
import {defineProps} from 'vue';

defineProps({
    message: String,
    title: String,
})
</script>

<template>
    <div class="alert alert-warning" role="alert" v-if="message">
        <h4 class="alert-heading" v-if="title.length > 0" v-text="title"></h4>
        <p v-text="message"></p>
    </div>
</template>

<style scoped>

</style>