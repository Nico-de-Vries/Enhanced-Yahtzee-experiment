
import { ScoreCategory } from './types';

export const NUM_DICE = 10;
export const NUM_ROLLS = 3;
export const DICE_TO_SCORE = 5;

export const BONUS_THRESHOLD = 63;
export const BONUS_POINTS = 35;

export const CATEGORIES: ScoreCategory[] = [
  ScoreCategory.Ones,
  ScoreCategory.Twos,
  ScoreCategory.Threes,
  ScoreCategory.Fours,
  ScoreCategory.Fives,
  ScoreCategory.Sixes,
  ScoreCategory.ThreeOfAKind,
  ScoreCategory.FourOfAKind,
  ScoreCategory.FullHouse,
  ScoreCategory.SmallStraight,
  ScoreCategory.LargeStraight,
  ScoreCategory.Yahtzee,
  ScoreCategory.Chance,
];

export const UPPER_SECTION: ScoreCategory[] = [
  ScoreCategory.Ones,
  ScoreCategory.Twos,
  ScoreCategory.Threes,
  ScoreCategory.Fours,
  ScoreCategory.Fives,
  ScoreCategory.Sixes,
];

export const LOWER_SECTION: ScoreCategory[] = [
  ScoreCategory.ThreeOfAKind,
  ScoreCategory.FourOfAKind,
  ScoreCategory.FullHouse,
  ScoreCategory.SmallStraight,
  ScoreCategory.LargeStraight,
  ScoreCategory.Yahtzee,
  ScoreCategory.Chance,
];
