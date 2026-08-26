<script setup>
import Paragraph from "@/components/Editor/Paragraph.vue";
import Table from "@/components/Editor/Table.vue";
import Header from "@/components/Editor/Header.vue";
import List from "@/components/Editor/List.vue";
import {defineProps} from "vue";
import ImageBlock from "@/components/Editor/Image.vue";
import Code from "@/components/Editor/Code.vue";
import Raw from "@/components/Editor/Raw.vue";
import Embed from "@/components/Editor/Embed.vue";
import Delimiter from "@/components/Editor/Delimiter.vue";
import LinkTool from "@/components/Editor/LinkTool.vue";
import Quote from "@/components/Editor/Quote.vue";
import Warning from "@/components/Editor/Warning.vue";
import Checklist from "@/components/Editor/Checklist.vue";
import Personality from "@/components/Editor/Personality.vue";

defineProps({
    data: {
        type: Array,
        required: true,
    }
})
</script>

<template>
    <div v-for="(block, index) in data" :key="block.id || index">
        <Paragraph v-if="block.type === 'paragraph' || block.type === 'text'" v-bind="block.data"></Paragraph>
        <Header v-if="block.type === 'header'" v-bind="block.data"></Header>
        <List v-if="block.type === 'list'" :items="block.data.items" :type="block.data.style"></List>
        <Table v-if="block.type === 'table'" v-bind="block.data"></Table>
        <ImageBlock v-if="block.type === 'image'" v-bind="block.data"></ImageBlock>
        <Code v-if="block.type === 'code'" v-bind="block.data"></Code>
        <Raw v-if="block.type === 'raw'" v-bind="block.data"></Raw>
        <Embed v-if="block.type === 'embed'" v-bind="block.data"></Embed>
        <Delimiter v-if="block.type === 'delimiter'"></Delimiter>
        <LinkTool v-if="block.type === 'linkTool'" v-bind="block.data"></LinkTool>
        <Quote v-if="block.type === 'quote'" v-bind="block.data"></Quote>
        <Warning v-if="block.type === 'warning'" v-bind="block.data"></Warning>
        <Checklist v-if="block.type === 'checklist'" :items="block.data.items"></Checklist>
        <Personality v-if="block.type === 'personality'" v-bind="block.data"></Personality>
    </div>
</template>
