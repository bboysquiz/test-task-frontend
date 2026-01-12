import { computed, ref, type Ref } from "vue";
import type { Item } from "@/types/item";

export function useTaskSelections(
  userItems: Ref<Item[]>,
  shopItems: Ref<Item[]>,
  maxUser = 6
) {
  const selectedUserIds = ref<number[]>([]);
  const limitMessage = ref<string>("");

  function toggleUser(item: Item) {
    limitMessage.value = "";

    const idx = selectedUserIds.value.indexOf(item.id);
    if (idx >= 0) {
      selectedUserIds.value.splice(idx, 1);
      return;
    }

    if (selectedUserIds.value.length >= maxUser) {
      limitMessage.value = `лимит ${maxUser}`;
      return;
    }

    selectedUserIds.value.push(item.id);
  }

  const selectedUserItems = computed<Item[]>(() => {
    const map = new Map(userItems.value.map((i) => [i.id, i]));
    return selectedUserIds.value
      .map((id) => map.get(id))
      .filter((x): x is Item => Boolean(x));
  });

  const selectedShopId = ref<number | null>(null);

  function selectShop(item: Item) {
    selectedShopId.value = selectedShopId.value === item.id ? null : item.id;
  }

  const selectedShopItem = computed<Item | null>(() => {
    if (selectedShopId.value == null) return null;
    return shopItems.value.find((i) => i.id === selectedShopId.value) ?? null;
  });

  return {
    selectedUserIds,
    selectedUserItems,
    limitMessage,
    toggleUser,
    selectedShopId,
    selectedShopItem,
    selectShop,
  };
}
