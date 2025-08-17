import type { SHOP_GEM_ITEMS_INDEX, SHOP_Item_Type } from './shop.js';

//types

/**
 * @description Defines the structure of the additional JSON data for a payment.
 * @property {string} userId - The ID of the user making the payment.
 * @property {SHOP_GEM_ITEMS_INDEX} itemIndex - The index of the gem item being purchased.
 * @property {SHOP_Item_Type} itemType - The type of the item being purchased.
 */
export type AdditionalJson = {
  userId: string;
  itemIndex: SHOP_GEM_ITEMS_INDEX;
  itemType: SHOP_Item_Type;
};
