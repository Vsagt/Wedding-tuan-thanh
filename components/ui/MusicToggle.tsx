"use client"

import React from 'react';
import { useMusic } from '../../context/MusicContext';
import { motion } from 'framer-motion';

const MusicToggle = () => {
  const { isPlaying, toggleMusic, showMusic } = useMusic();

  // Nếu biến showMusic là false (trang Cover), không render nút gì cả
  if (!showMusic) return null;

  return (
    <motion.button
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      onClick={toggleMusic}
      /* 
         CĂN CHỈNH VỊ TRÍ TẠI ĐÂY:
         Vì đã nằm ở ngoài MainLayout, thuộc tính 'fixed' sẽ hoạt động hoàn hảo.
         Bạn có thể tự do thay đổi bottom-6, right-6 để căn chỉnh.
      */
      className="fixed bottom-10 right-6 z-[999999] w-12 h-12 rounded-full bg-ux-burgundy flex items-center justify-center shadow-2xl border border-white/20"
      aria-label="Toggle Music"
    >
      {isPlaying ? (
        <svg
          className="w-6 h-6 text-white"
          fill="currentColor"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />
        </svg>
      ) : (
        <svg
          className="w-6 h-6 text-white"
          fill="currentColor"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M8 5v14l11-7z" />
        </svg>
      )}
    </motion.button>
  );
};

export default MusicToggle;
