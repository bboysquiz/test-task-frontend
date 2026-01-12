<template>
  <BasePanel title="Вещи на выбор" hint="выбери 1">
    <ItemList
      :items="items"
      :active-id="selectedId"
      @item-click="emit('select', $event)"
    />
  </BasePanel>
</template>

<script setup lang="ts">
import type { Item } from "@/types/item";
import BasePanel from "@/components/BasePanel.vue";
import ItemList from "@/components/ItemList.vue";

defineProps<{
  items: Item[];
  selectedId: number | null;
}>();

const emit = defineEmits<{
  (e: "select", item: Item): void;
}>();
</script>
