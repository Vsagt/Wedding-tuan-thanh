"use client"

import React, { createContext, useContext, useEffect, useRef, useState, useCallback } from 'react';

interface MusicContextType {
  playMusic: () => void;
  pauseMusic: () => void;
  toggleMusic: () => void;
  isPlaying: boolean;
  showMusic: boolean;
  setShowMusic: (show: boolean) => void;
}

const MusicContext = createContext<MusicContextType | undefined>(undefined);

export const MusicProvider = ({ children }: { children: React.ReactNode }) => {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = React.useState(false);
  const [showMusic, setShowMusic] = React.useState(false);

  useEffect(() => {
    const audio = new Audio('/music/le-duong.mp3');
    audio.preload = 'auto';
    audioRef.current = audio;

    const handleStateChange = () => {
      setIsPlaying(audio.paused ? false : true);
    };

    audio.addEventListener('play', handleStateChange);
    audio.addEventListener('pause', handleStateChange);

    return () => {
      audio.pause();
      audio.removeEventListener('play', handleStateChange);
      audio.removeEventListener('pause', handleStateChange);
    };
  }, []);

  // Sử dụng useCallback để hàm không bị tạo mới mỗi lần render
  const playMusic = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.play().catch(err => console.error("Autoplay blocked:", err));
    }
  }, []);

  const pauseMusic = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause();
    }
  }, []);

  const toggleMusic = useCallback(() => {
    if (audioRef.current) {
      if (audioRef.current.paused) {
        audioRef.current.play().catch(err => console.error("Autoplay blocked:", err));
      } else {
        audioRef.current.pause();
      }
    }
  }, []);

  return (
    <MusicContext.Provider value={{ 
      playMusic, 
      pauseMusic, 
      toggleMusic, 
      isPlaying, 
      showMusic, 
      setShowMusic 
    }}>
      {children}
    </MusicContext.Provider>
  );
};

export const useMusic = () => {
  const context = useContext(MusicContext);
  if (!context) {
    throw new Error('useMusic must be used within a MusicProvider');
  }
  return context;
};
