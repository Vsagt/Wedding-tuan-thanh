"use client"

import React from 'react';

const FallingPetals = () => {
  // Danh sách các cánh hoa với vị trí và độ trễ khác nhau
  const petals = Array.from({ length: 15 }).map((_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    duration: `${Math.random() * 5 + 5}s`, // Thời gian rơi từ 5-10 giây
    delay: `${Math.random() * 5}s`,       // Độ trễ bắt đầu
    size: `${Math.random() * 20 + 10}px`, // Kích thước ngẫu nhiên
    opacity: Math.random() * 0.7 + 0.3,
  }));

  return (
    <div className="fixed inset-0 z-20 pointer-events-none overflow-hidden">
      {petals.map((p) => (
        <div
          key={p.id}
          className="absolute animate-fall"
          style={{
            left: p.left,
            animationDuration: p.duration,
            animationDelay: p.delay,
            width: p.size,
            height: p.size,
            opacity: p.opacity,
            transform: `translateY(-100%) rotate(${Math.random() * 360}deg)`,
          }}
        >
          <img 
            src="/decorations/flower1-decoration.png" 
            alt="petal" 
            className="w-full h-full object-contain"
          />
        </div>
      ))}
      <style jsx>{`
        @keyframes fall {
          0% {
            transform: translateY(-10vh) rotate(0deg);
            opacity: 0;
          }
          10% {
            opacity: ${petals[0]?.opacity || '1'};
          }
          100% {
            transform: translateY(110vh) rotate(360deg);
            opacity: 0;
          }
        }
        .animate-fall {
          animation: fall ${petals[0]?.duration || '6s'} linear infinite;
        }
      `}</style>
    </div>
  );
};

export default FallingPetals;
