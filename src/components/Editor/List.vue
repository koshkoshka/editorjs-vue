<script setup>
import {defineProps} from 'vue';

defineProps({
    type: "ordered" | "unordered",
    items: Array,
})
</script>

<template>
    <ol v-if="type === 'ordered'">
        <li v-for="item in items" v-html="item"></li>
    </ol>
    <ul v-if="type === 'unordered'">
        <li v-for="item in items" v-html="item"></li>
    </ul>
</template>

<style scoped>

</style>