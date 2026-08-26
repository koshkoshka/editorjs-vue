<script setup>
import {defineProps} from "vue";

defineProps({
    link: {
        type: String,
        required: true,
    },
    meta: {
        type: {
            title: String,
            description: String,
            site_name: String,
            image: {
                type: {
                    url: String,
                }
            }
        }
    },
})
</script>

<template>
    <div class="card my-3" v-if="meta">
        <img v-if="meta.image?.url" :src="meta.image.url" class="card-img-top" :alt="meta.title" />
        <div class="card-body">
            <h5 class="card-title" v-if="meta.title">{{ meta.title }}</h5>
            <p class="card-text" v-if="meta.description">{{ meta.description }}</p>
            <a :href="link" target="_blank" rel="nofollow" class="btn btn-primary" :title="link">{{ meta.site_name ?? 'Open' }}</a>
        </div>
    </div>
    <p v-else><a :href="link" target="_blank" rel="nofollow" class="btn btn-primary">{{ link }}</a></p>
</template>

<style scoped>
    .card {
        width: 18rem;
    }
</style>