import React, { useState } from 'react';
import QuestionCard from './components/QuestionCard';
import { questions } from './data/question';

const App = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);
  const [showFeedback, setShowFeedback] = useState(false);

  const handleAnswer = (option) => {
    if (showFeedback) return;

    setSelectedAnswer(option);
    setShowFeedback(true);

    if (option === questions[currentQuestion].answer) {
      setScore(score + 1);
    }
    

    
    setTimeout(() => {
      const nextQuestion = currentQuestion + 1;
      if (nextQuestion < questions.length) {
        setCurrentQuestion(nextQuestion);
        setSelectedAnswer(null);
        setShowFeedback(false);
      } else {
        setIsFinished(true);
      }
    }, 1200);
  };

  if (isFinished) {
    return (
      <div className='min-h-screen bg-gray-900 text-white flex flex-col items-center justify-center px-4'>
        <h2 className='text-5xl font-bold text-purple-500 mb-6'>Quiz Finished!</h2>
        <p className='text-gray-400 text-2xl mb-4'>
          Your Score: <span className='text-white font-bold'>{score}</span> / {questions.length}
        </p>
        <p className='text-gray-400 text-lg mb-6'>
          {score === questions.length
            ? 'Perfect score! 🎉'
            : 'Try again to improve your score!'}
        </p>
        <button
          className='bg-purple-500 px-6 py-3 rounded-lg hover:bg-purple-600 transition'
          onClick={() => {
            setCurrentQuestion(0);
            setScore(0);
            setIsFinished(false);
            setSelectedAnswer(null);
            setShowFeedback(false);
          }}
        >
          Restart Quiz
        </button>
      </div>
    );
  }

  return (
    <div className='min-h-screen bg-gray-900 text-white flex items-center justify-center flex-col px-4'>
      <div className='text-center mb-6'>
        <h2 className='text-4xl font-bold text-purple-500 mb-2'>Quiz App</h2>
        <p className='text-gray-400'>Test your Knowledge</p>
      </div>

      <p className='mb-4 text-lg'>
        Question {currentQuestion + 1} of {questions.length} | Score: {score}
      </p>

      <QuestionCard
        score={score}
        data={questions[currentQuestion]}
        onAnswer={handleAnswer}
        selectedAnswer={selectedAnswer}
        showFeedback={showFeedback}
      />
    </div>
  );
};

export default App;
