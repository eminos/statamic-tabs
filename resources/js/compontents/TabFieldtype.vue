<template>
    <div
        ref="rootEl"
        class="st-tabs"
        :data-st-tabs-animate="animating || null"
        @pointerdown.capture="allowAnimation"
        @keydown.capture="allowAnimation"
    >
        <template v-if="state.host">
            <Tabs :model-value="state.active" @update:model-value="select" :unmount-on-hide="false">
                <TabList>
                    <TabTrigger v-for="tab in state.tabs" :key="tab.handle" :name="tab.handle" :class="{ hidden: tab.hidden }">
                        <div class="flex items-center gap-2">
                            <IconifyIcon v-if="tab.iconify_icon" :icon="tab.iconify_icon" class="size-4 shrink-0" />
                            <Icon v-else-if="tab.icon" :name="tab.icon" />
                            <span :class="{ 'text-red-600 dark:text-red-400': tab.hasErrors }">{{ __(tab.name) }}</span>
                            <span v-if="tab.hasErrors" class="size-1.5 rounded-full bg-red-500" :title="__('Contains errors')" />
                        </div>
                    </TabTrigger>
                </TabList>
            </Tabs>
            <div
                v-if="activeInstructions"
                class="st-tabs-instructions text-sm text-gray-600 dark:text-gray-400"
                v-html="$markdown(__(activeInstructions), { openLinksInNewTabs: true })"
            />
        </template>
    </div>
</template>

<script setup>
import { ref, reactive, computed, watch, onMounted, onBeforeUnmount, getCurrentInstance, h } from 'vue';
import { FieldtypeMixin as Fieldtype } from '@statamic/cms';
import { Tabs, TabList, TabTrigger, Icon, injectPublishContext } from '@statamic/cms/ui';
import { attachTab } from '../tabs-controller.js';

defineOptions({
    mixins: [Fieldtype],
});

// Render function wrapper to prevent "Failed to resolve component" warning
const IconifyIcon = (props, { attrs }) => h('iconify-icon', { ...props, ...attrs });

const { proxy } = getCurrentInstance();

const rootEl = ref(null);

// Filled in by the controller. Only the first visible tab of a row ("host") renders the tab bar.
const state = reactive({
    host: false,
    groupKey: null,
    active: null,
    visible: true,
    tabs: [],
});

const publish = injectPublishContext?.() ?? null;

// Read config and scope lazily: Bard can reuse this component for a different set, so they may change.
const scope = () => `${publish?.name?.value ?? ''}|${publish?.reference?.value ?? ''}|${proxy.metaPathPrefix ?? ''}`;
const tab = { state, config: () => proxy.config, scope };

let attachment = null;

const activeInstructions = computed(() => state.tabs.find((t) => t.handle === state.active)?.instructions);

// The indicator line slides when its position changes. It also "changes" when a hidden tab bar is
// shown again (it was measured as 0 while hidden), so only let it animate right after user input.
const animating = ref(false);
let animationTimer = null;
const allowAnimation = () => {
    animating.value = true;
    clearTimeout(animationTimer);
    animationTimer = setTimeout(() => (animating.value = false), 400);
};

const select = (handle) => attachment?.controller.select(state.groupKey, handle);

// In a table-mode Grid every field is its own cell, so tabs can't group anything: hide the column.
const hideGridColumn = (cell) => {
    cell.setAttribute('data-st-tabs-hidden', '');
    const index = [...cell.parentElement.children].indexOf(cell);
    cell.closest('table')?.querySelectorAll(':scope > thead > tr').forEach((row) => row.children[index]?.setAttribute('data-st-tabs-hidden', ''));
};

onMounted(() => {
    const gridCell = rootEl.value?.closest('td.grid-cell');
    if (gridCell) return hideGridColumn(gridCell);

    attachment = attachTab(rootEl.value?.closest('.tab-fieldtype'), tab);
});

watch(scope, () => attachment?.controller.schedule());

watch(
    () => proxy.config,
    () => attachment?.controller.schedule(),
    { deep: true },
);

onBeforeUnmount(() => {
    clearTimeout(animationTimer);
    attachment?.detach();
    attachment = null;
});
</script>
