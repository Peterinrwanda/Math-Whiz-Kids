
import React, { useState, useEffect, useRef } from 'react';
import { Question } from '../types';
import CheckIcon from './icons/CheckIcon';
import XIcon from './icons/XIcon';
import StarIcon from './icons/StarIcon';
import TimerIcon from './icons/TimerIcon';

interface GameScreenProps {
  question: Question;
  onAnswerSubmit: (isCorrect: boolean) => void;
  score: number;
  timeLeft: number;
}

const GameScreen: React.FC<GameScreenProps> = ({ question, onAnswerSubmit, score, timeLeft }) => {
  const [userAnswer, setUserAnswer] = useState('');
  const [feedback, setFeedback] = useState<'correct' | 'incorrect' | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, [question]);

  useEffect(() => {
    setUserAnswer('');
    setFeedback(null);
  }, [question]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (userAnswer.trim() === '') return;

    const isCorrect = parseInt(userAnswer, 10) === question.answer;
    setFeedback(isCorrect ? 'correct' : 'incorrect');

    setTimeout(() => {
      onAnswerSubmit(isCorrect);
    }, 500);
  };
  
  const getFeedbackAnimation = () => {
    if (feedback === 'correct') return 'animate-tada';
    if (feedback === 'incorrect') return 'animate-shake';
    return 'animate-boing';
  };

  return (
    <div className="bg-white rounded-2xl shadow-2xl p-6 md:p-8 w-full">
      <div className="flex justify-between items-center mb-6 text-xl md:text-2xl font-bold">
        <div className="flex items-center bg-yellow-100 text-yellow-600 px-4 py-2 rounded-full">
          <StarIcon />
          <span className="ml-2">{score}</span>
        </div>
        <div className="flex items-center bg-blue-100 text-blue-600 px-4 py-2 rounded-full">
          <TimerIcon />
          <span className="ml-2">{timeLeft}s</span>
        </div>
      </div>

      <div className={`bg-gray-100 rounded-lg p-8 my-8 text-center transition-transform duration-500 ${getFeedbackAnimation()}`}>
        <p className="text-5xl md:text-7xl font-display text-gray-800 tracking-wider">
          {question.num1} {question.operator} {question.num2}
        </p>
      </div>

      <form onSubmit={handleSubmit}>
        <input
          ref={inputRef}
          type="number"
          value={userAnswer}
          onChange={(e) => setUserAnswer(e.target.value)}
          className="w-full text-center text-4xl p-4 border-4 border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 transition-colors"
          disabled={feedback !== null}
        />
        <button
          type="submit"
          className="w-full mt-4 py-4 text-2xl font-bold text-white bg-blue-500 hover:bg-blue-600 rounded-lg transition-transform transform hover:scale-105 disabled:bg-gray-400"
          disabled={feedback !== null}
        >
          Submit
        </button>
      </form>
      
      <div className="h-12 mt-4 flex items-center justify-center">
        {feedback === 'correct' && <CheckIcon />}
        {feedback === 'incorrect' && <XIcon />}
      </div>
    </div>
  );
};

export default GameScreen;
