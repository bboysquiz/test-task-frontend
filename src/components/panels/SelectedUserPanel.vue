<template>
  <BasePanel
    title="Выбранные вещи пользователя"
    hint="до 6 (в порядке выбора)"
  >
    <ItemList
      :items="items"
      variant="selected"
      :selected-area="true"
      @item-click="emit('toggle', $event)"
    >
      <template #empty>
        <EmptyState>Ничего не выбрано</EmptyState>
      </template>
    </ItemList>
  </BasePanel>
</template>

<script setup lang="ts">
import type { Item } from "@/types/item";
import BasePanel from "@/components/BasePanel.vue";
import EmptyState from "@/components/EmptyState.vue";
import ItemList from "@/components/ItemList.vue";

defineProps<{ items: Item[] }>();

const emit = defineEmits<{
  (e: "toggle", item: Item): void;
}>();
</script>
