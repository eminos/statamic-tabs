/*
 * Tabs without moving DOM nodes.
 *
 * Statamic renders every field of a fields list as one direct child element of a
 * `.publish-fields` container, in blueprint order. Tab fields split that list into
 * groups: a tab owns every field after it up to the next tab.
 *
 * Instead of moving fields into tab panels (which breaks Vue's bookkeeping when it
 * later reorders, adds or removes fields), one controller per container reads the
 * children in order, works out which tab owns which field, and hides the fields of
 * inactive tabs with a data attribute. Vue keeps full ownership of its DOM.
 *
 * The controller re-runs whenever the container's children change (fields mounted,
 * unmounted, reordered, Bard node views reused, locale/blueprint swaps) or a child's
 * class/style changes (conditional fields, validation errors).
 */

const HIDDEN = 'data-st-tabs-hidden';
const HOST = 'data-st-tabs-host';
const TAB = 'data-st-tabs-tab';

const registry = new WeakMap(); // tab field wrapper element -> tab api
const endMarkers = new WeakMap(); // "Tabs end" field wrapper element -> () => config
const controllers = new WeakMap(); // container element -> controller

// Selected tab per row, kept outside the components so it survives remounts (Live Preview moves the
// form into a portal) and follows Bard/Replicator sets when they're reordered. Keyed by the publish
// form, the field's meta path (which contains the set id) and the row's first tab handle.
const remembered = new Map();

const isTabWrapper = (el) => el.classList.contains('tab-fieldtype');
const isEndMarker = (el) => el.classList.contains('tabs_end-fieldtype');
// `reserve_space_when_hidden` fields stay rendered but get `opacity-0 pointer-events-none` when their condition fails.
const isConditionallyHidden = (el) =>
    el.classList.contains('publish-field-hidden') ||
    el.style.display === 'none' ||
    (el.classList.contains('opacity-0') && el.classList.contains('pointer-events-none'));
const hasErrors = (el) => el.hasAttribute('data-ui-field-has-errors');

const setAttr = (el, name, on, value = '') => {
    if (on) {
        if (el.getAttribute(name) !== value) el.setAttribute(name, value);
    } else if (el.hasAttribute(name)) {
        el.removeAttribute(name);
    }
};

class TabsController {
    constructor(container) {
        this.container = container;
        this.tabs = new Set();
        this.observed = new WeakSet();
        // Two observers: calling observe() twice on the same node with one observer replaces the
        // first call's options, which would silently drop the childList observation.
        this.listObserver = new MutationObserver(() => this.update());
        this.listObserver.observe(container, { childList: true });
        this.observer = new MutationObserver(() => this.update());
        // Validation errors deep inside fields (replicator sets, grids, ...) only change an attribute.
        this.observer.observe(container, { subtree: true, attributes: true, attributeFilter: ['data-ui-field-has-errors'] });
    }

    register(tab) {
        this.tabs.add(tab);
        this.schedule();
    }

    unregister(tab) {
        this.tabs.delete(tab);
        this.schedule();
    }

    select(groupKey, handle) {
        remembered.set(groupKey, handle);
        this.update();
    }

    schedule() {
        if (this.scheduled) return;
        this.scheduled = true;
        // Microtask: runs after Vue finished mounting/patching, before paint.
        queueMicrotask(() => {
            this.scheduled = false;
            this.update();
        });
    }

    observeChild(el) {
        if (this.observed.has(el)) return;
        this.observed.add(el);
        this.observer.observe(el, { attributes: true, attributeFilter: ['class', 'style', 'data-ui-field-has-errors'] });
    }

    // Fields in a tab that's hidden by its conditions are still validated by Statamic. When one of them has
    // an error, nobody can see it, so name the field and the tab in a toast next to Statamic's own.
    reportHiddenErrors(entries, memberHasErrors) {
        const label = (el) => el.querySelector('label[data-ui-label]')?.innerText.trim().split('\n')[0].replace(/\s*\*$/, '');
        const found = entries
            .filter((e) => e.hidden)
            .map((e) => ({ tab: e.config.display || e.handle, fields: e.members.filter(memberHasErrors).map(label).filter(Boolean) }))
            .filter((e) => e.fields.length);

        const signature = JSON.stringify(found);
        if (signature === this.hiddenErrors) return;
        this.hiddenErrors = signature;
        if (!found.length) return;

        const t = (text, replacements) => (window.__ ? window.__(text, replacements) : text.replace(/:(\w+)/g, (_, k) => replacements[k]));
        const message = found
            .map(({ tab, fields }) => t('Hidden tab ":tab" contains errors: :fields', { tab: t(tab, {}), fields: fields.join(', ') }))
            .join(' · ');

        window.Statamic?.$toast?.error(message, { duration: 10000 });
    }

    destroy() {
        this.observer.disconnect();
        this.listObserver.disconnect();
        controllers.delete(this.container);
        for (const el of this.container.children) [HIDDEN, HOST, TAB].forEach((a) => el.removeAttribute(a));
    }

    update() {
        if (!this.tabs.size) return this.destroy();

        const children = [...this.container.children];
        const groups = [];
        let topGroup = null;
        let nestedGroup = null;
        let topEntry = null;
        let owner = null; // entry owning the fields that follow
        const ownerOf = new Map(); // child element -> owning entry
        const entries = [];

        for (const el of children) {
            this.observeChild(el);

            // "Tabs end": closes the innermost open row (a nested row first, then the outer row),
            // or every row at once with "end all". The marker itself is hidden by CSS.
            if (isEndMarker(el)) {
                const endAll = !!endMarkers.get(el)?.()?.end_all;
                if (nestedGroup && !endAll) {
                    nestedGroup = null;
                    owner = topEntry; // following fields continue in the parent tab
                } else {
                    nestedGroup = null;
                    topGroup = null;
                    topEntry = null;
                    owner = null; // following fields are outside any tab
                }
                continue;
            }

            if (!isTabWrapper(el)) {
                if (owner) {
                    ownerOf.set(el, owner);
                    owner.members.push(el);
                }
                continue;
            }

            const tab = registry.get(el);
            if (!tab) {
                // A tab field that hasn't registered yet (still mounting). Hide it; we re-run when it registers.
                ownerOf.set(el, null);
                continue;
            }

            const config = tab.config();
            const nested = !!config.tab_nested && !!topEntry;
            const entry = { tab, el, handle: config.handle, config, members: [], hidden: isConditionallyHidden(el) };

            if (!nested) {
                if (!topGroup || config.tab_new_row) {
                    topGroup = { key: `top:${config.handle}`, entries: [], parent: null };
                    groups.push(topGroup);
                }
                nestedGroup = null;
                entry.group = topGroup;
                topEntry = entry;
            } else {
                if (!nestedGroup || config.tab_new_row || nestedGroup.parent !== topEntry) {
                    nestedGroup = { key: `nested:${config.handle}`, entries: [], parent: topEntry };
                    groups.push(nestedGroup);
                }
                entry.group = nestedGroup;
                // The nested tab row itself lives inside its parent tab.
                ownerOf.set(el, topEntry);
                topEntry.members.push(el);
            }

            entry.group.entries.push(entry);
            entries.push(entry);
            owner = entry;
        }

        // Resolve the active tab and the host (the tab that renders the tab bar) of every group.
        for (const group of groups) {
            const visible = group.entries.filter((e) => !e.hidden);
            group.key = `${group.entries[0]?.tab.scope?.() ?? ''}|${group.key}`;
            const wanted = remembered.get(group.key);
            group.activeEntry = visible.find((e) => e.handle === wanted) || visible[0] || null;
            group.host = visible[0] || null;
            // Remember a fallback (e.g. the active tab got hidden) so the bar doesn't jump back later.
            // Only when the remembered tab exists but is hidden: a missing one may simply not be mounted yet.
            if (group.activeEntry && group.entries.some((e) => e.handle === wanted && e.hidden)) {
                remembered.set(group.key, group.activeEntry.handle);
            }
        }

        const isActive = (entry) => !!entry && entry.group.activeEntry === entry && (!entry.group.parent || isActive(entry.group.parent));
        const groupVisible = (group) => !group.parent || isActive(group.parent);

        // A tab shows an error marker when any field it owns (or any tab nested in it) has errors.
        const memberHasErrors = (m) => hasErrors(m) || !!m.querySelector('[data-ui-field-has-errors]');
        const entryHasErrors = (entry) =>
            entry.members.some(memberHasErrors) || entries.some((e) => e.group.parent === entry && entryHasErrors(e));

        this.reportHiddenErrors(entries, memberHasErrors);

        // Apply visibility.
        for (const el of children) {
            if (isTabWrapper(el)) {
                const entry = entries.find((e) => e.el === el);
                if (!entry) {
                    setAttr(el, HIDDEN, ownerOf.has(el));
                    continue;
                }
                const isHost = entry.group.host === entry;
                const parentOwner = ownerOf.get(el);
                setAttr(el, TAB, true);
                setAttr(el, HOST, isHost);
                setAttr(el, HIDDEN, !isHost || (parentOwner ? !isActive(parentOwner) : false));
                continue;
            }

            const entry = ownerOf.get(el);
            setAttr(el, HIDDEN, !!entry && !isActive(entry));
        }

        // Publish state to the tab components (only hosts render anything).
        for (const tab of this.tabs) {
            const entry = entries.find((e) => e.tab === tab);
            if (!entry || entry.group.host !== entry) {
                tab.state.host = false;
                continue;
            }
            const group = entry.group;
            tab.state.host = true;
            tab.state.groupKey = group.key;
            tab.state.active = group.activeEntry?.handle ?? null;
            tab.state.visible = groupVisible(group);
            tab.state.tabs = group.entries.map((e) => ({
                handle: e.handle,
                name: e.config.display || e.handle,
                icon: e.config.tab_icon,
                iconify_icon: e.config.tab_iconify_icon,
                instructions: e.config.instructions,
                hidden: e.hidden,
                hasErrors: entryHasErrors(e),
            }));
        }
    }
}

export function attachTab(wrapper, tab) {
    const container = wrapper?.parentElement;
    if (!container) return null;

    let controller = controllers.get(container);
    if (!controller) {
        controller = new TabsController(container);
        controllers.set(container, controller);
    }

    registry.set(wrapper, tab);
    controller.register(tab);

    return {
        controller,
        detach() {
            if (registry.get(wrapper) === tab) registry.delete(wrapper);
            [HIDDEN, HOST, TAB].forEach((a) => wrapper.removeAttribute(a));
            controller.unregister(tab);
        },
    };
}

export function attachEndMarker(wrapper, getConfig) {
    if (!wrapper) return null;
    endMarkers.set(wrapper, getConfig);

    const refresh = () => controllers.get(wrapper.parentElement)?.schedule();
    refresh();

    return {
        refresh,
        detach() {
            if (endMarkers.get(wrapper) === getConfig) endMarkers.delete(wrapper);
            refresh();
        },
    };
}
