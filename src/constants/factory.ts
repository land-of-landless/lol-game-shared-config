/**
 * @description Defines the minimum level required to unlock each factory building pad.
 * @property {number} minLevel - The minimum factory level required to unlock the pad.
 */
export const FACTORY_BUILDING_PADS = {
  pad1: {
    minLevel: 1,
  },
  pad2: {
    minLevel: 6,
  },
  pad3: {
    minLevel: 8,
  },
};

/**
 * @description Defines the upgrade information for the factory at each level.
 * @property {number} coinCost - The cost in coins to upgrade to this level.
 * @property {number} time - The time in milliseconds required for the upgrade.
 */
export const FACTORY_UPGRADE_INFO: {
  [key in FACTORY_LEVELS_INDEX]: {
    coinCost: number;
    time: number;
  };
} = {
  1: {
    coinCost: 25000,
    time: 1 * 60 * 1000, // 1 minute
  },
  2: {
    coinCost: 50000,
    time: 10 * 60 * 1000, // 10 minutes
  },
  3: {
    coinCost: 100000,
    time: 30 * 60 * 1000, // 30 minutes
  },
  4: {
    coinCost: 500000,
    time: 2 * 60 * 60 * 1000, // 2 hours
  },
  5: {
    coinCost: 1000000,
    time: 6 * 60 * 60 * 1000, // 6 hours
  },
  6: {
    coinCost: 5000000,
    time: 24 * 60 * 60 * 1000, // 1 day
  },
  7: {
    coinCost: 10000000,
    time: 2 * 24 * 60 * 60 * 1000, // 2 days
  },
  8: {
    coinCost: 15000000,
    time: 4 * 24 * 60 * 60 * 1000, // 4 days
  },
  9: {
    coinCost: 20000000,
    time: 7 * 24 * 60 * 60 * 1000, // 7 days
  },
  10: {
    coinCost: 25000000,
    time: 10 * 24 * 60 * 60 * 1000, // 10 days
  },
};

/**
 * @description Defines the cost and time required to build each factory item.
 * @property {number} coinCost - The cost in coins to build the item.
 * @property {number} mineralCost - The cost in minerals to build the item.
 * @property {number} time - The time in milliseconds required to build the item.
 */
export const FACTORY_ITEMS_COST_INFO: {
  [key in Factory_Item_Type]: {
    coinCost: number;
    mineralCost: number;
    time: number;
  };
} = {
  rocket: {
    coinCost: 50000,
    mineralCost: 0,
    time: 3 * 60 * 60 * 1000, // 3 hours
  },
  spaceship: {
    coinCost: 50000,
    mineralCost: 0,
    time: 3 * 60 * 60 * 1000, // 3 hours
  },
  explorer: {
    coinCost: 50000,
    mineralCost: 0,
    time: 3 * 60 * 60 * 1000, // 3 hours
  },
  satellite: {
    coinCost: 50000,
    mineralCost: 0,
    time: 3 * 60 * 60 * 1000, // 3 hours
  },
  wormhole: {
    coinCost: 50000,
    mineralCost: 0,
    time: 3 * 60 * 60 * 1000, // 3 hours
  },
  astroidDigger: {
    coinCost: 50000,
    mineralCost: 0,
    time: 3 * 60 * 60 * 1000, // 3 hours
  },
  cyborg: {
    coinCost: 50000,
    mineralCost: 0,
    time: 3 * 60 * 60 * 1000, // 3 hours
  },
};

/**
 * @description The maximum level the factory can be upgraded to.
 */
export const FACTORY_MAX_LEVEL = 10;

/**
 * @description The maximum number of building pads available in the factory.
 */
export const FACTORY_MAX_BUILDING_PADS = 3;

/**
 * @description An array of valid factory item types for input validation.
 */
export const buildItemInputs: Factory_Item_Type[] = [
  'rocket',
  'spaceship',
  'explorer',
  'satellite',
  'wormhole',
  'astroidDigger',
  'cyborg',
];

/**
 * @description An array of valid secondary build item indices for input validation.
 */
export const SecondaryBuildItemInputs: FACTORY_SECONDARY_Item_INDEX_Type[] = [
  0, 1, 2, 3, 4, 5, 6, 7, 8, 9,
];

/**
 * @description An array of valid pad IDs for input validation.
 */
export const padIdInputs: padIdType[] = [0, 1, 2];

// types

/**
 * @description Defines the possible types of items that can be built in the factory.
 */
export type Factory_Item_Type =
  | 'rocket'
  | 'spaceship'
  | 'explorer'
  | 'satellite'
  | 'wormhole'
  | 'astroidDigger'
  | 'cyborg';

/**
 * @description Defines the possible indices for secondary factory items.
 */
export type FACTORY_SECONDARY_Item_INDEX_Type =
  | 0
  | 1
  | 2
  | 3
  | 4
  | 5
  | 6
  | 7
  | 8
  | 9;

/**
 * @description Defines the possible IDs for factory building pads.
 */
export type padIdType = 0 | 1 | 2;

/**
 * @description Defines the possible levels for the factory.
 */
export type FACTORY_LEVELS_INDEX = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10;
