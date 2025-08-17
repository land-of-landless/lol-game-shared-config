/**
 * @description Defines the energy cost and other information for each game.
 * - wheel of fortune: guaranteed win, so 4 energy
 * - guess the number: 1/2 chance of losing each time, so 2 energy
 * - pick the boxes: higher chances of win but losing is possible, so 3 energy
 * - rock paper scissor: considering a tie as 0.5 points, it's a 50%/50% game, so 2 energy
 * @property {string} name - The name of the game.
 * @property {number} energy - The energy cost to play the game.
 * @property {string} description - A description of the game.
 */
export const GAMES_ENERGY_COST: {
  [K in GAMES_ID_TYPE]: {
    name: string;
    energy: number;
    description: string;
  };
} = {
  1: {
    name: 'wheel of fortune',
    energy: 4,
    description: '',
  },
  2: {
    name: 'guess the number',
    energy: 2,
    description: '',
  },
  3: {
    name: 'pick the boxes',
    energy: 3,
    description: '',
  },
  4: {
    name: 'rock paper scissor',
    energy: 2,
    description: '',
  },
};

/**
 * @description An array of valid game operations for input validation.
 */
export const gameOperationInputs = ['start', 'end', 'guess'];

// types

/**
 * @description Defines the possible operations that can be performed in a game.
 */
export type Game_Operation_Type = 'start' | 'end' | 'guess';

/**
 * @description Defines the possible IDs for the games.
 */
export type GAMES_ID_TYPE = 1 | 2 | 3 | 4;
