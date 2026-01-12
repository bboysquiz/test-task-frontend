<template>
  <div class="page">
    <h1 class="title">Test Task</h1>

    <div v-if="loading" class="status">Загрузка данных…</div>
    <div v-else-if="error" class="status status--error">
      Ошибка загрузки: {{ error }}
      <button class="retry" type="button" @click="load">Повторить</button>
    </div>

    <template v-else>
      <section class="grid">
        <SelectedUserPanel :items="selectedUserItems" @toggle="toggleUser" />
        <SelectedShopPanel :selected-item="selectedShopItem" @select="selectShop" />
      </section>

      <section class="grid">
        <UserPickerPanel
          :items="userItems"
          :selected-ids="selectedUserIds"
          :max="6"
          :limit-message="limitMessage"
          @toggle="toggleUser"
        />
        <ShopPickerPanel
          :items="shopItems"
          :selected-id="selectedShopId"
          @select="selectShop"
        />
      </section>
    </template>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from "vue";
import type { Item } from "@/types/item";
import { getAllItems } from "@/services/itemsService";
import { useTaskSelections } from "@/composables/useTaskSelections";

import SelectedUserPanel from "@/components/panels/SelectedUserPanel.vue";
import SelectedShopPanel from "@/components/panels/SelectedShopPanel.vue";
import UserPickerPanel from "@/components/panels/UserPickerPanel.vue";
import ShopPickerPanel from "@/components/panels/ShopPickerPanel.vue";

const userItems = ref<Item[]>([]);
const shopItems = ref<Item[]>([]);
const loading = ref(true);
const error = ref<string>("");

const {
  selectedUserIds,
  selectedUserItems,
  limitMessage,
  toggleUser,
  selectedShopId,
  selectedShopItem,
  selectShop,
} = useTaskSelections(userItems, shopItems, 6);

async function load() {
  loading.value = true;
  error.value = "";

  try {
    const res = await getAllItems();
    userItems.value = res.userItems;
    shopItems.value = res.shopItems;
  } catch (e) {
    error.value = e instanceof Error ? e.message : "unknown error";
  } finally {
    loading.value = false;
  }
}

onMounted(load);
</script>

<style scoped>
.status {
  padding: 12px 14px;
  border: 1px solid rgba(255, 255, 255, 0.14);
  border-radius: 14px;
  background: rgba(255, 255, 255, 0.04);
  margin-bottom: 14px;
}

.status--error {
  border-color: rgba(255, 120, 120, 0.5);
}

.retry {
  margin-left: 10px;
  border: 1px solid rgba(255, 255, 255, 0.18);
  background: rgba(255, 255, 255, 0.06);
  color: inherit;
  border-radius: 10px;
  padding: 6px 10px;
  cursor: pointer;
}
</style>
