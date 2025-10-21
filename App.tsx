
import React, { useState, useEffect, useCallback } from 'react';
import { GameState, Difficulty, Question } from './types';
import WelcomeScreen from './components/WelcomeScreen';
import GameScreen from './components/GameScreen';
import GameOverScreen from './components/GameOverScreen';

const GAME_DURATION = 60; // seconds

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>(GameState.Welcome);
  const [difficulty, setDifficulty] = useState<Difficulty | null>(null);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(GAME_DURATION);
  const [currentQuestion, setCurrentQuestion] = useState<Question | null>(null);

  const generateQuestion = useCallback((level: Difficulty): Question => {
    let num1: number, num2: number, operator: '+' | '-' | '×' | '÷', answer: number;

    switch (level) {
      case Difficulty.Medium:
        const operatorsMed: Array<'+' | '-' | '×'> = ['+', '-', '×'];
        operator = operatorsMed[Math.floor(Math.random() * operatorsMed.length)];
        if (operator === '+') {
          num1 = Math.floor(Math.random() * 40) + 10;
          num2 = Math.floor(Math.random() * 40) + 10;
          answer = num1 + num2;
        } else if (operator === '-') {
          num1 = Math.floor(Math.random() * 40) + 10;
          num2 = Math.floor(Math.random() * num1); // ensure positive result
          answer = num1 - num2;
        } else { // '×'
          num1 = Math.floor(Math.random() * 9) + 2;
          num2 = Math.floor(Math.random() * 9) + 2;
          answer = num1 * num2;
        }
        break;
      case Difficulty.Hard:
        const operatorsHard: Array<'+' | '-' | '×' | '÷'> = ['+', '-', '×', '÷'];
        operator = operatorsHard[Math.floor(Math.random() * operatorsHard.length)];
        if (operator === '+') {
            num1 = Math.floor(Math.random() * 90) + 10;
            num2 = Math.floor(Math.random() * 90) + 10;
            answer = num1 + num2;
        } else if (operator === '-') {
            num1 = Math.floor(Math.random() * 90) + 10;
            num2 = Math.floor(Math.random() * num1);
            answer = num1 - num2;
        } else if (operator === '×') {
            num1 = Math.floor(Math.random() * 11) + 2;
            num2 = Math.floor(Math.random() * 11) + 2;
            answer = num1 * num2;
        } else { // '÷'
            num2 = Math.floor(Math.random() * 11) + 2;
            answer = Math.floor(Math.random() * 11) + 2;
            num1 = num2 * answer;
        }
        break;
      case Difficulty.Easy:
      default:
        const operatorsEasy: Array<'+' | '-'> = ['+', '-'];
        operator = operatorsEasy[Math.floor(Math.random() * operatorsEasy.length)];
        if (operator === '+') {
            num1 = Math.floor(Math.random() * 10) + 1;
            num2 = Math.floor(Math.random() * 10) + 1;
            answer = num1 + num2;
        } else { // '-'
            num1 = Math.floor(Math.random() * 10) + 5;
            num2 = Math.floor(Math.random() * (num1 - 1)) + 1;
            answer = num1 - num2;
        }
        break;
    }
    return { num1, num2, operator, answer };
  }, []);

  const nextQuestion = useCallback(() => {
    if (difficulty) {
      setCurrentQuestion(generateQuestion(difficulty));
    }
  }, [difficulty, generateQuestion]);


  useEffect(() => {
    if (gameState === GameState.Playing && timeLeft > 0) {
      const timer = setInterval(() => {
        setTimeLeft(prev => prev - 1);
      }, 1000);
      return () => clearInterval(timer);
    } else if (timeLeft === 0) {
      setGameState(GameState.GameOver);
    }
  }, [gameState, timeLeft]);

  const startGame = (level: Difficulty) => {
    setDifficulty(level);
    setScore(0);
    setTimeLeft(GAME_DURATION);
    setCurrentQuestion(generateQuestion(level));
    setGameState(GameState.Playing);
  };
  
  const handleAnswerSubmit = (isCorrect: boolean) => {
    if (isCorrect) {
      setScore(prev => prev + 10);
    }
    nextQuestion();
  };

  const playAgain = () => {
    setGameState(GameState.Welcome);
    setDifficulty(null);
  };
  
  const renderContent = () => {
    switch (gameState) {
      case GameState.Playing:
        return currentQuestion && (
          <GameScreen
            question={currentQuestion}
            onAnswerSubmit={handleAnswerSubmit}
            score={score}
            timeLeft={timeLeft}
          />
        );
      case GameState.GameOver:
        return <GameOverScreen score={score} onPlayAgain={playAgain} />;
      case GameState.Welcome:
      default:
        return <WelcomeScreen onStartGame={startGame} />;
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-cyan-200 to-blue-300">
      <main className="w-full max-w-lg mx-auto">
        {renderContent()}
      </main>
    </div>
  );
};

export default App;
