
import React from 'react';
import { Difficulty } from '../types';

interface WelcomeScreenProps {
  onStartGame: (difficulty: Difficulty) => void;
}

const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onStartGame }) => {
  return (
    <div className="bg-white rounded-2xl shadow-2xl p-8 text-center animate-boing">
      <h1 className="text-5xl md:text-6xl font-display text-blue-600 mb-2">Math Whiz Kids</h1>
      <p className="text-gray-600 mb-8 text-lg">Choose a level to start the fun!</p>
      <div className="space-y-4">
        <button
          onClick={() => onStartGame(Difficulty.Easy)}
          className="w-full text-2xl font-bold text-white bg-green-500 hover:bg-green-600 rounded-lg py-4 transition-transform transform hover:scale-105"
        >
          Easy
        </button>
        <button
          onClick={() => onStartGame(Difficulty.Medium)}
          className="w-full text-2xl font-bold text-white bg-yellow-500 hover:bg-yellow-600 rounded-lg py-4 transition-transform transform hover:scale-105"
        >
          Medium
        </button>
        <button
          onClick={() => onStartGame(Difficulty.Hard)}
          className="w-full text-2xl font-bold text-white bg-red-500 hover:bg-red-600 rounded-lg py-4 transition-transform transform hover:scale-105"
        >
          Hard
        </button>
      </div>
    </div>
  );
};

export default WelcomeScreen;
