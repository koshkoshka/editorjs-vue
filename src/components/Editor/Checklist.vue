<script setup>
import {defineProps} from 'vue';

defineProps({
  items: Array,
})
</script>

<template>
  <div v-for="item in items" :key="item.id">
    <label class="form-check-label user-select-none">
      <input type="checkbox" :checked="item.checked" class="form-check-inline" disabled/>
    {{ item.text }}</label>
  </div>
</template>

<style scoped>

</style>