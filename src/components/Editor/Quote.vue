<script setup>
import {computed, defineProps} from "vue";

const props = defineProps({
    text: String,
    caption: String,
    alignment: "left" | "center" | "right",
})

const quoteClass = computed(() => ({
    'text-start': ['center', 'right'].indexOf(props.align) === -1,
    'text-center': props.align === 'center',
    'text-end': props.align === 'right',
}));
</script>

<template>
    <figure v-if="text.length > 0" :class="quoteClass">
        <blockquote class="blockquote">
            <p v-text="text"></p>
        </blockquote>
        <figcaption class="blockquote-footer" v-if="caption.length > 0">
            Author: <cite :title="caption" v-text="caption"></cite>
        </figcaption>
    </figure>
</template>

<style scoped>

</style>