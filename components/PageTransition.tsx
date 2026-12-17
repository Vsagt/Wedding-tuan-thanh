"use client"

import React, { useState, useEffect } from 'react';

const PageTransition = ({ children }: { children: React.ReactNode }) => {
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    // Tự động kích hoạt animation khi component mount
    const timer = setTimeout(() => setIsAnimating(true), 10);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="relative w-full min-h-screen">
      {/* Lớp phủ chuyển cảnh */}
      <div 
        className={`absolute inset-0 bg-white z-50 transition-opacity duration-1000 ease-in-out ${
          isAnimating ? 'opacity-0' : 'opacity-100'
        }`}
      />
      
      {/* Nội dung chính nằm dưới lớp phủ */}
      <div className={`transition-all duration-1000 ease-out ${
        isAnimating ? 'scale-100 opacity-100' : 'scale-95 opacity-0'
      }`}>
        {children}
      </div>
    </div>
  );
};

export default PageTransition;
