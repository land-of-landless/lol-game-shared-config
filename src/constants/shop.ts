/**
 * @description The minimum remaining time in seconds for a payment to be considered valid.
 */
export const PAYMENT_MINIMUM_REMAINING_TIME_SECS = 30 * 60; // in seconds

/**
 * @description Defines the items available for purchase with gems in the shop.
 * @property {number} gemAmount - The amount of gems in the item.
 * @property {number} cost - The cost of the item.
 * @property {'gem'} itemType - The type of the item.
 */
export const SHOP_GEM_ITEMS: {
  [key in SHOP_GEM_ITEMS_INDEX]: {
    gemAmount: number;
    cost: number;
    itemType: 'gem';
  };
} = {
  0: {
    gemAmount: 330,
    cost: 5,
    itemType: 'gem',
  },
  1: {
    gemAmount: 700,
    cost: 10,
    itemType: 'gem',
  },
  2: {
    gemAmount: 4000,
    cost: 50,
    itemType: 'gem',
  },
  3: {
    gemAmount: 9000,
    cost: 100,
    itemType: 'gem',
  },
  4: {
    gemAmount: 100000,
    cost: 1000,
    itemType: 'gem',
  },
  5: {
    gemAmount: 600000,
    cost: 5000,
    itemType: 'gem',
  },
  6: {
    gemAmount: 1500000,
    cost: 10000,
    itemType: 'gem',
  },
  7: {
    gemAmount: 20000000,
    cost: 100000,
    itemType: 'gem',
  },
};

/**
 * @description Defines the robot items available for purchase in the shop.
 * @property {number} cost - The cost of the robot.
 * @property {'robot'} itemType - The type of the item.
 */
export const SHOP_ROBOT_ITEMS: {
  [key in SHOP_ROBOT_ITEMS_INDEX]: {
    cost: number;
    itemType: 'robot';
  };
} = {
  0: {
    cost: 0,
    itemType: 'robot',
  },
  1: {
    cost: 2500,
    itemType: 'robot',
  },
  2: {
    cost: 5000,
    itemType: 'robot',
  },
};

/**
 * @description Defines the game pass items available for purchase in the shop.
 * @property {number} cost - The cost of the game pass.
 * @property {'game_pass'} itemType - The type of the item.
 */
export const SHOP_PASS_ITEMS: {
  [key in SHOP_PASS_ITEMS_INDEX]: {
    cost: number;
    itemType: 'game_pass';
  };
} = {
  0: {
    cost: 20,
    itemType: 'game_pass',
  },
};

/**
 * @description Defines the coin items available for purchase in the shop.
 * @property {number} coinAmount - The amount of coins in the item.
 * @property {number} cost - The cost of the item.
 * @property {'gem'} itemType - The type of the item.
 */
export const SHOP_COIN_ITEMS: {
  [key in SHOP_COIN_ITEMS_INDEX]: {
    coinAmount: number;
    cost: number;
    itemType: 'gem';
  };
} = {
  0: {
    coinAmount: 15000,
    cost: 5,
    itemType: 'gem',
  },
  1: {
    coinAmount: 30000,
    cost: 10,
    itemType: 'gem',
  },
  2: {
    coinAmount: 150000,
    cost: 50,
    itemType: 'gem',
  },
  3: {
    coinAmount: 300000,
    cost: 100,
    itemType: 'gem',
  },
  4: {
    coinAmount: 3000000,
    cost: 1000,
    itemType: 'gem',
  },
  5: {
    coinAmount: 15000000,
    cost: 5000,
    itemType: 'gem',
  },
  6: {
    coinAmount: 300000000,
    cost: 10000,
    itemType: 'gem',
  },
  7: {
    coinAmount: 3000000000,
    cost: 100000,
    itemType: 'gem',
  },
};

/**
 * @description The maximum number of purchase invoice requests allowed per hour.
 */
export const MAX_PURCHASE_INVOICE_REQUEST_PER_HOUR = 25;

/**
 * @description The minimum time in milliseconds that must pass before a manual invoice processing is eligible.
 */
export const MIN_TIME_PAST_TO_ELIGIBLE_FOR_MANUAL_INVOICE_PROCESSING =
  1 * 60 * 1000; // 30 minutes

/**
 * @description The maximum index for gem items in the shop.
 */
export const SHOP_MAX_GEM_ITEM_INDEX = 7;
/**
 * @description The maximum index for coin items in the shop.
 */
export const SHOP_MAX_COIN_ITEM_INDEX = 7;
/**
 * @description The maximum index for robot items in the shop.
 */
export const SHOP_MAX_ROBOT_ITEM_INDEX = 2;
/**
 * @description The maximum index for game pass items in the shop.
 */
export const SHOP_MAX_GAME_PASS_ITEM_INDEX = 2;

/**
 * @description The maximum amount by which the battle pass energy can be bumped.
 */
export const BATTLE_PASS_ENERGY_MAX_BUMP_AMOUNT = 5;

/**
 * @description An array of valid item types for input validation.
 */
export const itemTypeInputs = ['gem', 'robot', 'game_pass', 'coin'];
/**
 * @description An array of valid item indices for input validation.
 */
export const itemIndexInputs = [0, 1, 2, 3, 4, 5, 6, 7];
/**
 * @description An array of valid payment methods for input validation.
 */
export const payByInputs = ['gem', 'money'];

// types
/**
 * @description Defines the possible types of items available in the shop.
 */
export type SHOP_Item_Type = 'gem' | 'robot' | 'game_pass' | 'coin';
/**
 * @description Defines the possible indices for gem items in the shop.
 */
export type SHOP_GEM_ITEMS_INDEX = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7;
/**
 * @description Defines the possible payment methods.
 */
export type PayBy = 'gem' | 'money';

/**
 * @description Defines the possible indices for robot items in the shop.
 */
export type SHOP_ROBOT_ITEMS_INDEX = 0 | 1 | 2;
/**
 * @description Defines the possible indices for game pass items in the shop.
 */
export type SHOP_PASS_ITEMS_INDEX = 0;
/**
 * @description Defines the possible indices for coin items in the shop.
 */
export type SHOP_COIN_ITEMS_INDEX = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7;
