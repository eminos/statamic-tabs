<template>
    <div ref="rootEl" class="st-tabs-end" />
</template>

<script setup>
import { ref, watch, onMounted, onBeforeUnmount, getCurrentInstance } from 'vue';
import { FieldtypeMixin as Fieldtype } from '@statamic/cms';
import { attachEndMarker } from '../tabs-controller.js';

defineOptions({
    mixins: [Fieldtype],
});

// Marks where tab rows end. Renders nothing; the tabs controller reads its position and config.
const { proxy } = getCurrentInstance();
const rootEl = ref(null);
const getConfig = () => proxy.config;
let attachment = null;

onMounted(() => {
    attachment = attachEndMarker(rootEl.value?.closest('.tabs_end-fieldtype'), getConfig);
});

watch(() => proxy.config, () => attachment?.refresh(), { deep: true });

onBeforeUnmount(() => {
    attachment?.detach();
    attachment = null;
});
</script>
