import React from 'react';
import { X, Clock, TrendingUp } from 'lucide-react';

interface HistoryModalProps {
  calledNumbers: number[];
  onClose: () => void;
}

const HistoryModal: React.FC<HistoryModalProps> = ({ calledNumbers, onClose }) => {
  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-2 sm:p-4 z-50">
      <div className="bg-white rounded-2xl sm:rounded-3xl max-w-2xl w-full max-h-[90vh] sm:max-h-[80vh] overflow-hidden shadow-2xl">
        {/* Header */}
        <div className="bg-gradient-to-r from-purple-600 to-pink-600 p-4 sm:p-6 text-white">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2 sm:space-x-3">
              <Clock size={20} className="sm:w-7 sm:h-7" />
              <h2 className="text-xl sm:text-2xl md:text-3xl font-bold">Call History</h2>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-white/20 rounded-full transition-colors touch-manipulation"
            >
              <X size={20} className="sm:w-6 sm:h-6" />
            </button>
          </div>
          
          <div className="flex items-center space-x-2 sm:space-x-4 mt-3 sm:mt-4">
            <div className="flex items-center space-x-1 sm:space-x-2">
              <TrendingUp size={16} className="sm:w-5 sm:h-5" />
              <span className="text-sm sm:text-lg">Total: {calledNumbers.length}</span>
            </div>
            <div className="text-sm sm:text-lg">
              Remaining: {90 - calledNumbers.length}
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-4 sm:p-6">
          {calledNumbers.length === 0 ? (
            <div className="text-center py-8 sm:py-12">
              <p className="text-gray-500 text-lg sm:text-xl">No numbers called yet!</p>
              <p className="text-gray-400 mt-2 text-sm sm:text-base">Start the game to see the history here.</p>
            </div>
          ) : (
            <div className="space-y-3 sm:space-y-4">
              <p className="text-gray-600 text-center mb-3 sm:mb-4 text-sm sm:text-base">
                Numbers called in order:
              </p>
              <div className="grid grid-cols-6 sm:grid-cols-8 md:grid-cols-10 gap-1 sm:gap-2 max-h-48 sm:max-h-60 overflow-y-auto">
                {calledNumbers.map((number, index) => (
                  <div
                    key={number}
                    className={`
                      aspect-square rounded-md sm:rounded-lg flex items-center justify-center font-bold text-xs sm:text-sm
                      min-h-[35px] sm:min-h-[40px]
                      ${index === calledNumbers.length - 1
                        ? 'bg-gradient-to-br from-purple-500 to-pink-500 text-white animate-pulse shadow-lg'
                        : 'bg-gradient-to-br from-gray-100 to-gray-200 text-gray-800'
                      }
                    `}
                  >
                    {number}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="bg-gray-50 p-3 sm:p-4 text-center">
          <button
            onClick={onClose}
            className="px-4 sm:px-6 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl font-semibold hover:from-purple-700 hover:to-pink-700 transition-all duration-200 touch-manipulation text-sm sm:text-base"
          >
            Close History
          </button>
        </div>
      </div>
    </div>
  );
};

export default HistoryModal;