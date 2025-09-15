
import { ScoreCategory, Scores, ScoreTotals } from '../types';
import { CATEGORIES, UPPER_SECTION, BONUS_THRESHOLD, BONUS_POINTS } from '../constants';

const countDice = (dice: number[]): { [key: number]: number } => {
  return dice.reduce((acc, die) => {
    acc[die] = (acc[die] || 0) + 1;
    return acc;
  }, {} as { [key: number]: number });
};

const sumDice = (dice: number[]): number => {
  return dice.reduce((sum, die) => sum + die, 0);
};

const sumOfSpecificDice = (dice: number[], value: number): number => {
  return dice.filter(d => d === value).reduce((sum, d) => sum + d, 0);
};

const ofAKind = (dice: number[], kind: number): number => {
  const counts = countDice(dice);
  const hasKind = Object.values(counts).some(count => count >= kind);
  return hasKind ? sumDice(dice) : 0;
};

const fullHouse = (dice: number[]): number => {
  const counts = Object.values(countDice(dice));
  const isFullHouse = counts.includes(3) && counts.includes(2);
  return isFullHouse ? 25 : 0;
};

const straight = (dice: number[], requiredLength: number): number => {
  const uniqueSorted = Array.from(new Set(dice)).sort();
  let maxLength = 0;
  let currentLength = 0;

  for (let i = 0; i < uniqueSorted.length; i++) {
    if (i > 0 && uniqueSorted[i] === uniqueSorted[i - 1] + 1) {
      currentLength++;
    } else {
      currentLength = 1;
    }
    maxLength = Math.max(maxLength, currentLength);
  }

  if (requiredLength === 4 && maxLength >= 4) return 30; // Small Straight
  if (requiredLength === 5 && maxLength >= 5) return 40; // Large Straight
  return 0;
};

const yahtzee = (dice: number[]): number => {
  const counts = countDice(dice);
  const isYahtzee = Object.values(counts).some(count => count >= 5);
  return isYahtzee ? 50 : 0;
};

export const calculateCategoryScore = (category: ScoreCategory, dice: number[]): number => {
  switch (category) {
    case ScoreCategory.Ones: return sumOfSpecificDice(dice, 1);
    case ScoreCategory.Twos: return sumOfSpecificDice(dice, 2);
    case ScoreCategory.Threes: return sumOfSpecificDice(dice, 3);
    case ScoreCategory.Fours: return sumOfSpecificDice(dice, 4);
    case ScoreCategory.Fives: return sumOfSpecificDice(dice, 5);
    case ScoreCategory.Sixes: return sumOfSpecificDice(dice, 6);
    case ScoreCategory.ThreeOfAKind: return ofAKind(dice, 3);
    case ScoreCategory.FourOfAKind: return ofAKind(dice, 4);
    case ScoreCategory.FullHouse: return fullHouse(dice);
    case ScoreCategory.SmallStraight: return straight(dice, 4);
    case ScoreCategory.LargeStraight: return straight(dice, 5);
    case ScoreCategory.Yahtzee: return yahtzee(dice);
    case ScoreCategory.Chance: return sumDice(dice);
    default: return 0;
  }
};

export const calculatePotentialScores = (dice: number[]): Scores => {
    return Object.fromEntries(
        CATEGORIES.map(cat => [cat, calculateCategoryScore(cat, dice)])
    ) as Scores;
};


export const calculateTotalScore = (scores: Scores, yahtzeeBonusCount: number): ScoreTotals => {
  const upperScore = UPPER_SECTION.reduce((total, cat) => total + (scores[cat] || 0), 0);
  const bonus = upperScore >= BONUS_THRESHOLD ? BONUS_POINTS : 0;
  const upperTotal = upperScore + bonus;

  const lowerTotal = CATEGORIES.filter(cat => !UPPER_SECTION.includes(cat))
                               .reduce((total, cat) => total + (scores[cat] || 0), 0);
  
  const yahtzeeBonus = yahtzeeBonusCount * 100;

  const grandTotal = upperTotal + lowerTotal + yahtzeeBonus;

  return { upperScore, bonus, upperTotal, lowerTotal, yahtzeeBonus, grandTotal };
};
