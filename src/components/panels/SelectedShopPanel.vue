<template>
  <BasePanel title="Выбранная вещь из списка справа" hint="только 1">
    <ItemList
      :items="selectedItem ? [selectedItem] : []"
      variant="selected"
      :selected-area="true"
      @item-click="emit('select', $event)"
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

defineProps<{ selectedItem: Item | null }>();

const emit = defineEmits<{
  (e: "select", item: Item): void;
}>();
</script>
