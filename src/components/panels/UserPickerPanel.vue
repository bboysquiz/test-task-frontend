<template>
  <BasePanel :title="title" :hint="hintText">
    <ItemList
      :items="items"
      :active-ids="selectedIds"
      @item-click="emit('toggle', $event)"
    />
  </BasePanel>
</template>

<script setup lang="ts">
import { computed } from "vue";
import type { Item } from "@/types/item";
import BasePanel from "@/components/BasePanel.vue";
import ItemList from "@/components/ItemList.vue";

const props = defineProps<{
  items: Item[];
  selectedIds: number[];
  max: number;
  limitMessage?: string;
}>();

const emit = defineEmits<{
  (e: "toggle", item: Item): void;
}>();

const title = "Вещи у пользователя";

const hintText = computed(() => {
  const base = `выбрано: ${props.selectedIds.length}/${props.max}`;
  return props.limitMessage ? `${base} · ${props.limitMessage}` : base;
});
</script>
