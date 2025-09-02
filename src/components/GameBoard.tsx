// import React, { useState } from 'react';
// import { useSpeech } from '../hooks/useSpeech';
// import NumberGrid from './NumberGrid';
// import GameControls from './GameControls';
// import CurrentNumber from './CurrentNumber';
// import HistoryModal from './HistoryModal';

// const GameBoard: React.FC = () => {
//   const [calledNumbers, setCalledNumbers] = useState<number[]>([]);
//   const [currentNumber, setCurrentNumber] = useState<number | null>(null);
//   const [manualMode, setManualMode] = useState(false);
//   const [showHistory, setShowHistory] = useState(false);
//   const [speechEnabled, setSpeechEnabled] = useState(true);
//   const { speak, isSupported: speechSupported } = useSpeech();

//   const generateNextNumber = () => {
//     const available = Array.from({ length: 90 }, (_, i) => i + 1)
//       .filter(num => !calledNumbers.includes(num));
    
//     if (available.length === 0) return;
    
//     const randomIndex = Math.floor(Math.random() * available.length);
//     const nextNumber = available[randomIndex];
    
//     setCurrentNumber(nextNumber);
//     setCalledNumbers(prev => [...prev, nextNumber]);
    
//     // Announce the number
//     if (speechEnabled && speechSupported) {
//       speak(`Number ${nextNumber}`);
//     }
//   };

//   const toggleManualMode = () => {
//     setManualMode(!manualMode);
//   };

//   const toggleNumber = (number: number) => {
//     if (!manualMode) return;
    
//     if (calledNumbers.includes(number)) {
//       setCalledNumbers(prev => prev.filter(n => n !== number));
//       if (currentNumber === number) {
//         setCurrentNumber(null);
//       }
//     } else {
//       setCalledNumbers(prev => [...prev, number]);
//       setCurrentNumber(number);
      
//       // Announce the number in manual mode too
//       if (speechEnabled && speechSupported) {
//         speak(`Number ${number}`);
//       }
//     }
//   };

//   const resetGame = () => {
//     setCalledNumbers([]);
//     setCurrentNumber(null);
    
//     if (speechEnabled && speechSupported) {
//       speak('Game reset. Let\'s start fresh!');
//     }
//   };

//   const openHistory = () => {
//     setShowHistory(true);
//   };

//   const closeHistory = () => {
//     setShowHistory(false);
//   };

//   const toggleSpeech = () => {
//     setSpeechEnabled(!speechEnabled);
    
//     if (!speechEnabled && speechSupported) {
//       speak('Speech enabled');
//     }
//   };
//   return (
//     <div className="min-h-screen p-2 sm:p-4 md:p-8">
//       <div className="max-w-7xl mx-auto">
//         {/* Header */}
//         <div className="text-center mb-4 sm:mb-6 md:mb-8">
//           <h1 className="text-2xl sm:text-4xl md:text-6xl font-extrabold text-white mb-2">
//             🎉 Club Dev Housie 🎉
//           </h1>
//           <p className="text-sm sm:text-lg md:text-xl text-white/90">
//             Let's get this party started!
//           </p>
//         </div>

//         {/* Current Number Display */}
//         <CurrentNumber number={currentNumber} />

//         {/* Game Controls */}
//         <GameControls
//           onGenerateNext={generateNextNumber}
//           onReset={resetGame}
//           onShowHistory={openHistory}
//           onToggleManual={toggleManualMode}
//           onToggleSpeech={toggleSpeech}
//           manualMode={manualMode}
//           speechEnabled={speechEnabled}
//           speechSupported={speechSupported}
//           isGameComplete={calledNumbers.length === 90}
//         />

//         {/* Number Grid */}
//         <NumberGrid
//           calledNumbers={calledNumbers}
//           onNumberClick={toggleNumber}
//           manualMode={manualMode}
//         />

//         {/* History Modal */}
//         {showHistory && (
//           <HistoryModal
//             calledNumbers={calledNumbers}
//             onClose={closeHistory}
//           />
//         )}
//       </div>
//     </div>
//   );
// };

// export default GameBoard;
import React, { useState } from 'react';
import { useSpeech } from '../hooks/useSpeech';
import NumberGrid from './NumberGrid';
import GameControls from './GameControls';
import CurrentNumber from './CurrentNumber';
import HistoryModal from './HistoryModal';

const GameBoard: React.FC = () => {
  const [calledNumbers, setCalledNumbers] = useState<number[]>([]);
  const [currentNumber, setCurrentNumber] = useState<number | null>(null);
  const [manualMode, setManualMode] = useState(false);
  const [showHistory, setShowHistory] = useState(false);
  const [speechEnabled, setSpeechEnabled] = useState(true);
  const [selectedLang, setSelectedLang] = useState("en-US"); // ✅ new state for language
  const { speak, isSupported: speechSupported } = useSpeech();

  const generateNextNumber = () => {
    const available = Array.from({ length: 90 }, (_, i) => i + 1)
      .filter(num => !calledNumbers.includes(num));
    
    if (available.length === 0) return;
    
    const randomIndex = Math.floor(Math.random() * available.length);
    const nextNumber = available[randomIndex];
    
    setCurrentNumber(nextNumber);
    setCalledNumbers(prev => [...prev, nextNumber]);
    
    // Announce the number
    if (speechEnabled && speechSupported) {
      speak(`Number ${nextNumber}`, selectedLang);
    }
  };

  const toggleManualMode = () => {
    setManualMode(!manualMode);
  };

  const toggleNumber = (number: number) => {
    if (!manualMode) return;
    
    if (calledNumbers.includes(number)) {
      setCalledNumbers(prev => prev.filter(n => n !== number));
      if (currentNumber === number) {
        setCurrentNumber(null);
      }
    } else {
      setCalledNumbers(prev => [...prev, number]);
      setCurrentNumber(number);
      
      // Announce the number in manual mode too
      if (speechEnabled && speechSupported) {
        speak(`Number ${number}`, selectedLang);
      }
    }
  };

  const resetGame = () => {
    setCalledNumbers([]);
    setCurrentNumber(null);
    
    if (speechEnabled && speechSupported) {
      speak('Game reset. Let\'s start fresh!', selectedLang);
    }
  };

  const openHistory = () => {
    setShowHistory(true);
  };

  const closeHistory = () => {
    setShowHistory(false);
  };

  const toggleSpeech = () => {
    setSpeechEnabled(!speechEnabled);
    
    if (!speechEnabled && speechSupported) {
      speak('Speech enabled', selectedLang);
    }
  };

  return (
    <div className="min-h-screen p-2 sm:p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-4 sm:mb-6 md:mb-8">
          <h1 className="text-2xl sm:text-4xl md:text-6xl font-extrabold text-white mb-2">
            🎉 Club Dev Housie 🎉
          </h1>
          <p className="text-sm sm:text-lg md:text-xl text-white/90">
            Let's get this party started!
          </p>
        </div>

        {/* Current Number Display */}
        <CurrentNumber number={currentNumber} />

        {/* Game Controls */}
        <GameControls
          onGenerateNext={generateNextNumber}
          onReset={resetGame}
          onShowHistory={openHistory}
          onToggleManual={toggleManualMode}
          onToggleSpeech={toggleSpeech}
          manualMode={manualMode}
          speechEnabled={speechEnabled}
          speechSupported={speechSupported}
          isGameComplete={calledNumbers.length === 90}
          selectedLang={selectedLang} // ✅ pass language state
          onChangeLang={setSelectedLang} // ✅ pass setter
        />

        {/* Number Grid */}
        <NumberGrid
          calledNumbers={calledNumbers}
          onNumberClick={toggleNumber}
          manualMode={manualMode}
        />

        {/* History Modal */}
        {showHistory && (
          <HistoryModal
            calledNumbers={calledNumbers}
            onClose={closeHistory}
          />
        )}
      </div>
    </div>
  );
};

export default GameBoard;
