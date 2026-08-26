<script setup>
import {defineProps} from "vue";

defineProps({
  link: {
    type: String,
    required: false,
  },
  name: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: false,
  },
  photo: {
    type: String,
    required: false,
  }
})
</script>

<template>
  <div class="card my-3" itemscope itemtype="https://schema.org/Person">
    <img v-if="photo" itemprop="image" :src="photo" class="card-img-top" :alt="name"/>
    <div class="card-body">
      <h5 class="card-title" itemprop="name">{{ name }}</h5>
      <p class="card-text" v-if="description" itemprop="description">{{ description }}</p>
      <a v-if="link" :href="link" target="_blank" rel="nofollow" class="btn btn-primary" :title="link" itemprop="url">
        Open link
      </a>
    </div>
  </div>
</template>

<style scoped>
.card {
  width: 18rem;
}
</style>