import type { Item } from "@/types/item";
import { fetchShopItems, fetchUserItems } from "@/services/itemsApi";

export type ItemsResponse = {
  userItems: Item[];
  shopItems: Item[];
};

export async function getAllItems(): Promise<ItemsResponse> {
  const [userItems, shopItems] = await Promise.all([fetchUserItems(), fetchShopItems()]);
  return { userItems, shopItems };
}
