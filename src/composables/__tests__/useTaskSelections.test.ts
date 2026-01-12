import { describe, expect, it } from "vitest";
import { ref } from "vue";
import type { Item } from "@/types/item";
import { useTaskSelections } from "@/composables/useTaskSelections";

const makeUser = (): Item[] => [
  { id: 1, name: "A" },
  { id: 2, name: "B" },
  { id: 3, name: "C" },
  { id: 4, name: "D" },
  { id: 5, name: "E" },
  { id: 6, name: "F" },
  { id: 7, name: "G" },
];

const makeShop = (): Item[] => [
  { id: 11, name: "X" },
  { id: 12, name: "Y" },
];

describe("useTaskSelections", () => {
  it("selects user items (keeps order) and toggles off", () => {
    const userItems = ref<Item[]>(makeUser());
    const shopItems = ref<Item[]>(makeShop());
    const s = useTaskSelections(userItems, shopItems, 6);

    s.toggleUser(userItems.value[1]);
    s.toggleUser(userItems.value[0]);
    s.toggleUser(userItems.value[2]);

    expect(s.selectedUserIds.value).toEqual([2, 1, 3]);
    expect(s.selectedUserItems.value.map((x) => x.name)).toEqual(["B", "A", "C"]);

    s.toggleUser(userItems.value[0]);
    expect(s.selectedUserIds.value).toEqual([2, 3]);
    expect(s.selectedUserItems.value.map((x) => x.name)).toEqual(["B", "C"]);
  });

  it("enforces max 6 user items", () => {
    const userItems = ref<Item[]>(makeUser());
    const shopItems = ref<Item[]>(makeShop());
    const s = useTaskSelections(userItems, shopItems, 6);

    for (let i = 0; i < 6; i++) s.toggleUser(userItems.value[i]);
    expect(s.selectedUserIds.value).toHaveLength(6);

    s.toggleUser(userItems.value[6]);
    expect(s.selectedUserIds.value).toHaveLength(6);
    expect(s.limitMessage.value).toBe("лимит 6");
  });

  it("selects only one shop item and toggles off", () => {
    const userItems = ref<Item[]>(makeUser());
    const shopItems = ref<Item[]>(makeShop());
    const s = useTaskSelections(userItems, shopItems, 6);

    s.selectShop(shopItems.value[0]);
    expect(s.selectedShopId.value).toBe(11);
    expect(s.selectedShopItem.value?.name).toBe("X");

    s.selectShop(shopItems.value[1]);
    expect(s.selectedShopId.value).toBe(12);
    expect(s.selectedShopItem.value?.name).toBe("Y");

    s.selectShop(shopItems.value[1]);
    expect(s.selectedShopId.value).toBe(null);
    expect(s.selectedShopItem.value).toBe(null);
  });

  it("computed selectedUserItems reacts when items are loaded later", () => {
    const userItems = ref<Item[]>([]);
    const shopItems = ref<Item[]>([]);
    const s = useTaskSelections(userItems, shopItems, 6);

    s.toggleUser({ id: 2, name: "B" });
    expect(s.selectedUserItems.value).toEqual([]);

    userItems.value = makeUser();
    expect(s.selectedUserItems.value.map((x) => x.id)).toEqual([2]);
  });
});
