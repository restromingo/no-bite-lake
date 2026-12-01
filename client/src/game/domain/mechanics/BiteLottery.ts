import { BITE_LOTTERY } from '@/common/configs/game';

/**
 * Decides, once per game session, whether fish may bite at all.
 * Returns true in `BITE_LOTTERY.luckyGameChance` of games (0.01%).
 */
export function rollLuckyGame(random: () => number = Math.random): boolean {
  return random() < BITE_LOTTERY.luckyGameChance;
}
