import React from 'react';

interface CurrentNumberProps {
  number: number | null;
}

const CurrentNumber: React.FC<CurrentNumberProps> = ({ number }) => {
  if (!number) {
    return (
      <div className="text-center mb-4 sm:mb-6 md:mb-8">
        <div className="bg-white/20 backdrop-blur-sm rounded-2xl sm:rounded-3xl p-4 sm:p-8 md:p-12 mx-auto max-w-md border border-white/30">
          <p className="text-lg sm:text-2xl md:text-3xl text-white/70 font-bold">
            Ready to start? 🎲
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="text-center mb-4 sm:mb-6 md:mb-8">
      <div className="bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-8 md:p-12 mx-auto max-w-md shadow-2xl border-2 sm:border-4 border-yellow-400 animate-pulse">
        <p className="text-sm sm:text-lg md:text-xl text-gray-600 mb-2 font-semibold">
          Current Number
        </p>
        <div className="text-6xl sm:text-8xl md:text-9xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600 animate-bounce leading-none">
          {number}
        </div>
        <div className="flex justify-center mt-2 sm:mt-4">
          <div className="flex space-x-1">
            <div className="w-2 h-2 sm:w-3 sm:h-3 bg-purple-500 rounded-full animate-bounce"></div>
            <div className="w-2 h-2 sm:w-3 sm:h-3 bg-pink-500 rounded-full animate-bounce delay-150"></div>
            <div className="w-2 h-2 sm:w-3 sm:h-3 bg-orange-500 rounded-full animate-bounce delay-300"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CurrentNumber;