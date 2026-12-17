"use client"

import React, { useEffect, useState } from 'react';
import CoverPage from '../components/CoverPage';
import MainPage from '../components/MainPage';
import { useMusic } from '../context/MusicContext';
import { Suspense } from 'react';

const PageTransition = ({ children }: { children: React.ReactNode }) => {
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsAnimating(true), 50);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="relative w-full min-h-screen overflow-hidden">
      <div className={`transition-all duration-1000 ease-out ${
        isAnimating ? 'scale-100 opacity-100' : 'scale-95 opacity-0'
      }`}>
        {children}
      </div>
    </div>
  );
};

function PageContent() {
  const [isOpened, setIsOpened] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const { playMusic, setShowMusic } = useMusic();

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 500);
    return () => clearTimeout(timer);
  }, []);

  // Khi trang chính mở ra, hiển thị nút nhạc và phát nhạc
  useEffect(() => {
    if (isOpened) {
      setShowMusic(true);
      playMusic();
    }
  }, [isOpened, playMusic, setShowMusic]);

  if (isLoading) {
    return <div className="flex items-center justify-center h-screen">Loading...</div>;
  }

  if (!isOpened) {
    return <CoverPage onOpenInvitation={() => setIsOpened(true)} />;
  }

  return (
    <PageTransition>
      <MainPage />
    </PageTransition>
  );
}

export default function Page() {
  return (
    <Suspense fallback={<div className="flex items-center justify-center h-screen">Loading...</div>}>
      <PageContent />
    </Suspense>
  );
}
