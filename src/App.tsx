import React, { useState, useEffect } from 'react';
import SplashScreen from './components/SplashScreen';
import GameBoard from './components/GameBoard';

function App() {
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSplash(false);
    }, 2500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 via-pink-500 to-orange-400">
      {showSplash ? (
        <SplashScreen />
      ) : (
        <GameBoard />
      )}
    </div>
  );
}

export default App;