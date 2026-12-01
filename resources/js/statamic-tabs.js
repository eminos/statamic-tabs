import TabFieldtype from './compontents/TabFieldtype.vue';
import TabsEndFieldtype from './compontents/TabsEndFieldtype.vue';

Statamic.booting(() => {
    Statamic.$components.register('tab-fieldtype', TabFieldtype);
    Statamic.$components.register('tabs_end-fieldtype', TabsEndFieldtype);
});
