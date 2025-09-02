import React from 'react';

interface NumberGridProps {
  calledNumbers: number[];
  onNumberClick: (number: number) => void;
  manualMode: boolean;
}

const NumberGrid: React.FC<NumberGridProps> = ({ calledNumbers, onNumberClick, manualMode }) => {
  const numbers = Array.from({ length: 90 }, (_, i) => i + 1);

  return (
    <div className="bg-white/10 backdrop-blur-sm rounded-2xl sm:rounded-3xl p-3 sm:p-6 md:p-8 border border-white/20">
      <div className="grid grid-cols-9 gap-1 sm:gap-2 md:gap-3">
        {numbers.map((number) => {
          const isCalled = calledNumbers.includes(number);
          
          return (
            <button
              key={number}
              onClick={() => onNumberClick(number)}
              disabled={!manualMode}
              className={`
                aspect-square rounded-lg sm:rounded-xl font-bold text-xs sm:text-lg md:text-xl
                transition-all duration-200 transform border border-2 touch-manipulation
                min-h-[40px] sm:min-h-[50px] md:min-h-[60px]
                ${isCalled
                  ? 'bg-gradient-to-br from-yellow-400 to-orange-500 text-white border-yellow-300 shadow-lg scale-105 animate-pulse'
                  : 'bg-white/80 text-gray-800 border-gray-200 hover:bg-white hover:scale-105 shadow-md'
                }
                ${manualMode ? 'cursor-pointer hover:shadow-xl active:scale-95' : 'cursor-default'}
                ${manualMode && !isCalled ? 'hover:bg-gradient-to-br hover:from-blue-400 hover:to-purple-500 hover:text-white' : ''}
              `}
            >
              {number}
            </button>
          );
        })}
      </div>
      
      {/* Grid Footer */}
      <div className="mt-3 sm:mt-6 text-center">
        <p className="text-white/80 text-xs sm:text-sm md:text-base">
          {manualMode ? '🎯 Manual Mode: Click numbers to select/deselect' : '🎲 Auto Mode: Use "Next Number" button'}
        </p>
        <p className="text-white/60 text-xs sm:text-sm mt-1">
          Called: {calledNumbers.length}/90 numbers
        </p>
      </div>
    </div>
  );
};

export default NumberGrid;