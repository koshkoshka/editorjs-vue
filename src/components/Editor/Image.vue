<script setup>
import {defineProps, computed} from "vue";

const props = defineProps({
    file: {
        type: {
            url: String,
            required: true
        },
        required: true,
    },
    caption: String,
    withBorder: Boolean,
    withBackground: Boolean,
    stretched: {
        type: Boolean,
        default: true
    }
})

const imgClasses = computed(() => ({
    'img-fluid': true,
    'img-thumbnail': props.withBorder,
    'figure-img': true,
    'rounded': true
}));
</script>

<template>
    <div class="my-3">
        <figure>
            <img :src="file.url"
                 :alt="caption"
                 :class="imgClasses"
            />
            <figcaption v-if="caption.length" class="figure-caption">{{ caption }}</figcaption>
        </figure>
    </div>
</template>

<style scoped>

</style>