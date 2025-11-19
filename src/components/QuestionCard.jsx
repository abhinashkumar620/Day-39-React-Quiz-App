import React from 'react';

const QuestionCard = ({ data, onAnswer, selectedAnswer, showFeedback }) => {
  const { question, options, answer } = data;

  return (
    <div className='bg-gray-800 p-6 rounded-2xl shadow-lg w-full max-w-xl border border-gray-700'>
      <p className='mb-4 text-lg font-semibold'>{question}</p>

      <div className='grid gap-3'>
        {options.map((option, index) => {
          let bgColor = 'bg-blue-600';
          if (showFeedback) {
            if (option === answer) bgColor = 'bg-green-500';
            else if (option === selectedAnswer && option !== answer) bgColor = 'bg-red-500';
            else bgColor = 'bg-gray-600';
          }

          return (
            <button
              key={index}
              onClick={() => onAnswer(option)}
              className={`text-left px-4 py-3 cursor-pointer rounded-lg ${bgColor} hover:opacity-80 transition`}
            >
              {option}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default QuestionCard;
