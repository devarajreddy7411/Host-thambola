// import React, { useState, useCallback } from 'react';

// interface SpeechOptions {
//   rate?: number;
//   pitch?: number;
//   volume?: number;
//   voice?: SpeechSynthesisVoice | null;
// }

// export const useSpeech = () => {
//   const [isSupported, setIsSupported] = useState(() => 'speechSynthesis' in window);
//   const [isSpeaking, setIsSpeaking] = useState(false);
//   const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);

//   const loadVoices = useCallback(() => {
//     if (!isSupported) return;
    
//     const availableVoices = speechSynthesis.getVoices();
//     setVoices(availableVoices);
//   }, [isSupported]);

//   const speak = useCallback((text: string, options: SpeechOptions = {}) => {
//     if (!isSupported) {
//       console.warn('Speech synthesis not supported');
//       return;
//     }

//     // Cancel any ongoing speech
//     speechSynthesis.cancel();

//     const utterance = new SpeechSynthesisUtterance(text);
    
//     // Set options
//     utterance.rate = options.rate || 0.8;
//     utterance.pitch = options.pitch || 1;
//     utterance.volume = options.volume || 1;
    
//     // Try to use a clear English voice
//     if (options.voice) {
//       utterance.voice = options.voice;
//     } else {
//       const englishVoice = voices.find(voice => 
//         voice.lang.startsWith('en') && voice.name.includes('Google')
//       ) || voices.find(voice => voice.lang.startsWith('en'));
      
//       if (englishVoice) {
//         utterance.voice = englishVoice;
//       }
//     }

//     utterance.onstart = () => setIsSpeaking(true);
//     utterance.onend = () => setIsSpeaking(false);
//     utterance.onerror = () => setIsSpeaking(false);

//     speechSynthesis.speak(utterance);
//   }, [isSupported, voices]);

//   const stop = useCallback(() => {
//     if (!isSupported) return;
//     speechSynthesis.cancel();
//     setIsSpeaking(false);
//   }, [isSupported]);

//   // Load voices when they become available
//   React.useEffect(() => {
//     if (!isSupported) return;

//     loadVoices();
    
//     // Voices might load asynchronously
//     speechSynthesis.onvoiceschanged = loadVoices;
    
//     return () => {
//       speechSynthesis.onvoiceschanged = null;
//     };
//   }, [loadVoices, isSupported]);

//   return {
//     speak,
//     stop,
//     isSpeaking,
//     isSupported,
//     voices
//   };
// };
// hooks/useSpeech.ts
import { useState, useEffect } from "react";
import { Capacitor } from "@capacitor/core";
import { TextToSpeech } from "@capacitor-community/text-to-speech";

export const useSpeech = () => {
  const [isSupported, setIsSupported] = useState(false);
  const isNative = Capacitor.isNativePlatform();

  useEffect(() => {
    if (isNative) {
      setIsSupported(true); // Capacitor TTS always supported on mobile
    } else if ("speechSynthesis" in window) {
      setIsSupported(true); // Web Speech API available in browsers
    }
  }, [isNative]);

  const speak = async (text: string, lang: string = "en-US") => {
    try {
      if (isNative) {
        // Mobile (Capacitor TTS)
        await TextToSpeech.speak({
          text,
          lang,
          rate: 1.0,
          pitch: 1.0,
          volume: 1.0,
        });
      } else if ("speechSynthesis" in window) {
        // Browser (Web Speech API)
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = lang;
        utterance.rate = 1.0;
        utterance.pitch = 1.0;
        utterance.volume = 1.0;
        window.speechSynthesis.speak(utterance);
      } else {
        console.warn("Speech not supported on this platform.");
      }
    } catch (err) {
      console.error("TTS error:", err);
    }
  };

  return { speak, isSupported };
};
