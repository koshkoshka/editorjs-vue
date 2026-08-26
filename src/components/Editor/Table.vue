<script setup>
import {defineProps} from 'vue';

defineProps({
    withHeadings: Boolean,
    stretched: Boolean,
    content: {
        type: [[String]],
        required: true,
    },
})
</script>

<template>
    <table v-if="content.length" class="table table-bordered">
        <tr v-for="(row, key) in content">
            <th v-if="withHeadings && key === 0" v-for="cell in row">{{ cell }}</th>
            <td v-else v-for="cell in row">{{ cell }}</td>
        </tr>
    </table>
</template>

<style scoped>

</style>