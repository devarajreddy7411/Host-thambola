import React from "react";
import {
  Shuffle,
  RotateCcw,
  History,
  ToggleLeft,
  ToggleRight,
  Trophy,
  Volume2,
  VolumeX,
} from "lucide-react";

interface GameControlsProps {
  onGenerateNext: () => void;
  onReset: () => void;
  onShowHistory: () => void;
  onToggleManual: () => void;
  onToggleSpeech: () => void;
  manualMode: boolean;
  speechEnabled: boolean;
  speechSupported: boolean;
  isGameComplete: boolean;
  selectedLang: string;
  onChangeLang: (lang: string) => void;
}

const GameControls: React.FC<GameControlsProps> = ({
  onGenerateNext,
  onReset,
  onShowHistory,
  onToggleManual,
  onToggleSpeech,
  manualMode,
  speechEnabled,
  speechSupported,
  isGameComplete,
  selectedLang,
  onChangeLang,
}) => {
  return (
    <div className="flex flex-wrap justify-center gap-2 sm:gap-3 md:gap-4 mb-4 sm:mb-6 md:mb-8 px-2">
      {/* Generate Next Number Button */}
      <button
        onClick={onGenerateNext}
        disabled={isGameComplete}
        className={`
          flex items-center space-x-1 sm:space-x-2 px-3 sm:px-4 md:px-6 py-2 sm:py-3 rounded-xl 
          font-bold text-sm sm:text-base md:text-lg transition-all duration-200 transform 
          hover:scale-105 active:scale-95 shadow-lg touch-manipulation
          ${
            isGameComplete
              ? "bg-gray-400 text-gray-600 cursor-not-allowed"
              : "bg-gradient-to-r from-green-500 to-emerald-600 text-white hover:from-green-600 hover:to-emerald-700"
          }
        `}
      >
        {isGameComplete ? (
          <Trophy size={16} className="sm:w-5 sm:h-5" />
        ) : (
          <Shuffle size={16} className="sm:w-5 sm:h-5" />
        )}
        <span className="hidden sm:inline">
          {isGameComplete ? "Game Complete!" : "Next Number"}
        </span>
        <span className="sm:hidden">{isGameComplete ? "Done!" : "Next"}</span>
      </button>

      {/* Manual Mode Toggle */}
      <button
        onClick={onToggleManual}
        className={`
          flex items-center space-x-1 sm:space-x-2 px-3 sm:px-4 md:px-6 py-2 sm:py-3 rounded-xl 
          font-bold text-sm sm:text-base md:text-lg transition-all duration-200 transform 
          hover:scale-105 active:scale-95 shadow-lg touch-manipulation
          ${
            manualMode
              ? "bg-gradient-to-r from-blue-500 to-cyan-600 text-white"
              : "bg-white text-gray-700 hover:bg-gray-50"
          }
        `}
      >
        {manualMode ? (
          <ToggleRight size={16} className="sm:w-5 sm:h-5" />
        ) : (
          <ToggleLeft size={16} className="sm:w-5 sm:h-5" />
        )}
        <span className="hidden sm:inline">
          Manual {manualMode ? "ON" : "OFF"}
        </span>
        <span className="sm:hidden">{manualMode ? "Manual" : "Auto"}</span>
      </button>

      {/* Speech Toggle Button + Language Selector */}
      {speechSupported && (
        <>
          <button
            onClick={onToggleSpeech}
            className={`
              flex items-center space-x-1 sm:space-x-2 px-3 sm:px-4 md:px-6 py-2 sm:py-3 rounded-xl 
              font-bold text-sm sm:text-base md:text-lg transition-all duration-200 transform 
              hover:scale-105 active:scale-95 shadow-lg touch-manipulation
              ${
                speechEnabled
                  ? "bg-gradient-to-r from-orange-500 to-red-600 text-white"
                  : "bg-white text-gray-700 hover:bg-gray-50"
              }
            `}
          >
            {speechEnabled ? (
              <Volume2 size={16} className="sm:w-5 sm:h-5" />
            ) : (
              <VolumeX size={16} className="sm:w-5 sm:h-5" />
            )}
            <span className="hidden sm:inline">
              Audio {speechEnabled ? "ON" : "OFF"}
            </span>
            <span className="sm:hidden">
              {speechEnabled ? "🔊" : "🔇"}
            </span>
          </button>

          {/* ✅ Language Dropdown */}
          <select
            value={selectedLang}
            onChange={(e) => onChangeLang(e.target.value)}
            className="px-3 py-2 rounded-xl border text-black bg-white font-medium shadow-md hover:scale-105 transition-transform"
          >
            <option value="en-US">English (US)</option>
            <option value="en-GB">English (UK)</option>
            <option value="hi-IN">Hindi</option>
            <option value="te-IN">Telugu</option>
            <option value="ta-IN">Tamil</option>
          </select>
        </>
      )}

      {/* Show History Button */}
      <button
        onClick={onShowHistory}
        className="flex items-center space-x-1 sm:space-x-2 px-3 sm:px-4 md:px-6 py-2 sm:py-3 bg-gradient-to-r from-purple-500 to-indigo-600 text-white rounded-xl font-bold text-sm sm:text-base md:text-lg transition-all duration-200 transform hover:scale-105 hover:from-purple-600 hover:to-indigo-700 shadow-lg touch-manipulation"
      >
        <History size={16} className="sm:w-5 sm:h-5" />
        <span className="hidden sm:inline">History</span>
        <span className="sm:hidden">📋</span>
      </button>

      {/* Reset Button */}
      <button
        onClick={onReset}
        className="flex items-center space-x-1 sm:space-x-2 px-3 sm:px-4 md:px-6 py-2 sm:py-3 bg-gradient-to-r from-red-500 to-pink-600 text-white rounded-xl font-bold text-sm sm:text-base md:text-lg transition-all duration-200 transform hover:scale-105 hover:from-red-600 hover:to-pink-700 shadow-lg touch-manipulation"
      >
        <RotateCcw size={16} className="sm:w-5 sm:h-5" />
        <span className="hidden sm:inline">Reset</span>
        <span className="sm:hidden">🔄</span>
      </button>
    </div>
  );
};

export default GameControls;
