<template>
  <div class="panel">
    <div class="panel__head">
      <h2>{{ title }}</h2>
      <span v-if="hint" class="hint">{{ hint }}</span>
    </div>

    <slot />
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{
  title: string;
  hint?: string;
}>();
</script>
