import React from 'react';
import { Dice6, Sparkles } from 'lucide-react';

const SplashScreen: React.FC = () => {
  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden px-4">
      {/* Animated background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-5 sm:top-10 left-5 sm:left-10 w-3 sm:w-4 h-3 sm:h-4 bg-yellow-300 rounded-full animate-bounce"></div>
        <div className="absolute top-10 sm:top-20 right-10 sm:right-20 w-4 sm:w-6 h-4 sm:h-6 bg-pink-300 rounded-full animate-pulse"></div>
        <div className="absolute bottom-10 sm:bottom-20 left-10 sm:left-20 w-4 sm:w-5 h-4 sm:h-5 bg-green-300 rounded-full animate-bounce delay-300"></div>
        <div className="absolute bottom-5 sm:bottom-10 right-5 sm:right-10 w-2 sm:w-3 h-2 sm:h-3 bg-blue-300 rounded-full animate-pulse delay-500"></div>
      </div>

      <div className="text-center animate-fade-in">
        {/* App Icon */}
        <div className="mb-6 sm:mb-8 flex justify-center">
          <div className="relative">
            <div className="w-16 sm:w-20 md:w-24 h-16 sm:h-20 md:h-24 bg-white rounded-full flex items-center justify-center shadow-2xl animate-pulse">
              <Dice6 size={32} className="sm:w-10 sm:h-10 md:w-12 md:h-12 text-purple-600" />
            </div>
            <Sparkles className="absolute -top-1 sm:-top-2 -right-1 sm:-right-2 text-yellow-400 animate-spin w-4 h-4 sm:w-5 sm:h-5" />
          </div>
        </div>

        {/* Welcome Text */}
        <h1 className="text-2xl sm:text-4xl md:text-6xl font-bold text-white mb-2 sm:mb-4 animate-bounce">
          Welcome to Club
        </h1>
        
        {/* App Name */}
        <h2 className="text-4xl sm:text-6xl md:text-8xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-pink-300 to-blue-300 animate-pulse leading-none">
          Dev
        </h2>
        
        {/* Subtitle */}
        <p className="text-base sm:text-xl md:text-2xl text-white/90 mt-4 sm:mt-6 animate-fade-in-up px-4">
          Your Ultimate Housie Host Experience
        </p>

        {/* Loading dots */}
        <div className="flex justify-center space-x-1 sm:space-x-2 mt-6 sm:mt-8">
          <div className="w-2 h-2 sm:w-3 sm:h-3 bg-white rounded-full animate-bounce"></div>
          <div className="w-2 h-2 sm:w-3 sm:h-3 bg-white rounded-full animate-bounce delay-150"></div>
          <div className="w-2 h-2 sm:w-3 sm:h-3 bg-white rounded-full animate-bounce delay-300"></div>
        </div>
      </div>
    </div>
  );
};

export default SplashScreen;