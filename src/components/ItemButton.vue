<template>
  <button
    class="item"
    :class="{
      'item--active': active,
      'item--selected': variant === 'selected',
    }"
    type="button"
    @click="emit('click', item)"
  >
    {{ item.name }}
  </button>
</template>

<script setup lang="ts">
import type { Item } from "@/types/item";

const props = defineProps<{
  item: Item;
  active?: boolean;
  variant?: "normal" | "selected";
}>();

const emit = defineEmits<{
  (e: "click", item: Item): void;
}>();
</script>
