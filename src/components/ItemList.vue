<template>
  <div class="items" :class="{ 'items--selected': selectedArea }">
    <slot name="empty" v-if="items.length === 0" />

    <ItemButton
      v-for="item in items"
      :key="item.id"
      :item="item"
      :active="isActive(item)"
      :variant="variant"
      @click="emit('item-click', $event)"
    />
  </div>
</template>

<script setup lang="ts">
import type { Item } from "@/types/item";
import ItemButton from "@/components/ItemButton.vue";

const props = defineProps<{
  items: Item[];
  activeIds?: number[];
  activeId?: number | null;
  variant?: "normal" | "selected";
  selectedArea?: boolean;
}>();

const emit = defineEmits<{
  (e: "item-click", item: Item): void;
}>();

function isActive(item: Item) {
  if (Array.isArray(props.activeIds)) return props.activeIds.includes(item.id);
  if (typeof props.activeId === "number") return props.activeId === item.id;
  return false;
}
</script>
