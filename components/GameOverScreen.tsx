
import React from 'react';

interface GameOverScreenProps {
  score: number;
  onPlayAgain: () => void;
}

const GameOverScreen: React.FC<GameOverScreenProps> = ({ score, onPlayAgain }) => {
  return (
    <div className="bg-white rounded-2xl shadow-2xl p-8 text-center animate-tada">
      <h2 className="text-6xl font-display text-red-500 mb-4">Game Over!</h2>
      <p className="text-2xl text-gray-700 mb-2">Your final score is:</p>
      <p className="text-7xl font-bold text-blue-600 mb-8">{score}</p>
      <button
        onClick={onPlayAgain}
        className="w-full text-2xl font-bold text-white bg-green-500 hover:bg-green-600 rounded-lg py-4 transition-transform transform hover:scale-105"
      >
        Play Again
      </button>
    </div>
  );
};

export default GameOverScreen;
