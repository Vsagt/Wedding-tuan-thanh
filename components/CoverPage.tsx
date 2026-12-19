"use client"

import React from 'react';

interface CoverPageProps {
  onOpenInvitation: () => void;
}

const CoverPage = ({ onOpenInvitation }: CoverPageProps) => {
  return (
    <div className="relative w-full h-screen flex flex-col items-center justify-center overflow-hidden">
      {/* Ảnh nền trang trí */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/decorations/cover2-decoration.png')" }}
      />
      
      {/* Lớp phủ mờ */}
      <div className="absolute inset-0 bg-black/20 z-10" />
    
      {/* Nội dung chính */}
      <div className="relative z-20 flex flex-col items-center text-center px-6">
        {/* Sử dụng style trực tiếp để đảm bảo font Carattere được áp dụng */}
        <h2 
          className="text-ux-burgundy text-4xl md:text-5xl mb-0 "
          style={{ fontFamily: 'var(--font-carattere)' }}
        >
          Anh Tuấn
        </h2>
         <h2 
          className="text-ux-burgundy text-1xl md:text-5xl mb-0 font-bold"
          style={{ fontFamily: 'var(--font-carattere)' }}
        >
          &
        </h2>
         <h2 
          className="text-ux-burgundy text-4xl md:text-5xl mb-1 "
          style={{ fontFamily: 'var(--font-carattere)' }}
        >
          Thanh Thanh
        </h2>
        
        <div className="flex justify-center mb-2">
          <div 
            className="w-8 h-8 md:w-10 md:h-10 bg-ux-burgundy rounded-full flex items-center justify-center shadow-sm"
            style={{ animation: 'heartbeat 1.5s ease-in-out infinite' }}
          >
            <svg 
              viewBox="0 0 24 24" 
              className="w-5 h-5 md:w-7 md:h-7 fill-white" 
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.59 0 3.09.69 4.23 2.09C13.73 3.69 15.39 3 17.5 3C20.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 10.03L12 21.35z" />
            </svg>
          </div>
        </div>
        <p className="font-['var(--font-playfair)'] text-foreground font-bold mt-2 mb-1">19 tháng 3, 2027</p>
        
        <p className="font-['var(--font-great-vibes)'] text-1xl text-ux-burgundy font-bold mb-10 ">
          Thân Mời
        </p>
        
        <button
          onClick={onOpenInvitation}
          className="bg-ux-burgundy px-8 py-3 rounded-full text-white shadow-lg hover:scale-105 active:scale-95 transition-all duration-500 ease-out relative overflow-hidden group"
          style={{
            animation: 'breathing 3s ease-in-out infinite'
          }}
        >
          <span className="relative z-10">Mở thiệp</span>
          <style>{`
            @keyframes breathing {
              0%, 100% {
                transform: scale(1);
                box-shadow: 0 0 0 0 rgba(125, 17, 40, 0.4);
              }
              50% {
                transform: scale(1.03);
                box-shadow: 0 0 20px 5px rgba(125, 17, 40, 0.3);
              }
            }
            @keyframes heartbeat {
              0% { transform: scale(1); }
              14% { transform: scale(1.3); }
              28% { transform: scale(1); }
              42% { transform: scale(1.3); }
              70% { transform: scale(1); }
              100% { transform: scale(1); }
            }
          `}</style>
        </button>
      </div>
    </div>
  );
};

export default CoverPage;
