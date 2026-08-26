<script setup>
import { ref } from "vue";
import Editor from "@/components/Editor.vue";

const editorData = ref([]);

fetch("src/assets/lorem-ipsum.json")
    .then((response) => response.json())
    .then((data) => {
      editorData.value = data;
    }
);
</script>

<template>
    <div class="container">
        <h1>Test</h1>
        <Editor :data="editorData"></Editor>
    </div>
</template>

<style scoped>

</style>
