<script setup>
import {defineProps} from "vue";

defineProps({
    embed: {
        type: String,
        required: true,
    },
    width: {
        type: Number,
        required: true,
    },
    height: {
        type: Number,
        required: true,
    },
    source: String,
    caption: String,
})
</script>

<template>
    <div class="my-3">
        <iframe :src="embed" :width="width" :height="height" allowfullscreen :title="caption"></iframe>
    </div>
</template>

<style scoped>

</style>