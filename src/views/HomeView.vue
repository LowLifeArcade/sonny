<script setup lang="ts">
import { onMounted, ref } from 'vue';
import Layout from '~/layouts/default.vue';

const data = ref();

onMounted(async () => {
    const resp = await fetch('/api/');
    data.value = await resp.json();
});
</script>

<template>
    <Layout>
        <main>{{ data }}</main>
    </Layout>
</template>
