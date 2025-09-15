
export enum ScoreCategory {
  Ones = 'Ones',
  Twos = 'Twos',
  Threes = 'Threes',
  Fours = 'Fours',
  Fives = 'Fives',
  Sixes = 'Sixes',
  ThreeOfAKind = 'Three of a Kind',
  FourOfAKind = 'Four of a Kind',
  FullHouse = 'Full House',
  SmallStraight = 'Small Straight',
  LargeStraight = 'Large Straight',
  Yahtzee = 'Yahtzee',
  Chance = 'Chance',
}

export type Scores = {
  [key in ScoreCategory]: number | null;
};

export interface ScoreTotals {
  upperScore: number;
  bonus: number;
  upperTotal: number;
  lowerTotal: number;
  yahtzeeBonus: number;
  grandTotal: number;
}

export enum GameState {
  ROLLING = 'ROLLING',
  SELECTING_DICE = 'SELECTING_DICE',
  SCORING = 'SCORING',
  GAME_OVER = 'GAME_OVER',
}
