
export enum GameState {
  Welcome = 'welcome',
  Playing = 'playing',
  GameOver = 'gameOver',
}

export enum Difficulty {
  Easy = 'easy',
  Medium = 'medium',
  Hard = 'hard',
}

export interface Question {
  num1: number;
  num2: number;
  operator: '+' | '-' | '×' | '÷';
  answer: number;
}
