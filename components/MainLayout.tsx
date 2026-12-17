"use client"

import React from 'react';

interface MainLayoutProps {
  children: React.ReactNode;
}

const MainLayout = ({ children }: MainLayoutProps) => {
  return (
    // Bỏ overflow-x-hidden ở div ngoài cùng để hoa không bị cắt
    <div className="relative min-h-screen w-full bg-white">
      {/* Lớp trang trí ở dưới cùng */}
      
      {/* Container chính cho giao diện dọc */}
      {/* Chúng ta giữ overflow-hidden ở đây để nội dung chính không bị tràn ra ngoài */}
      <main className="relative z-10 mx-auto max-w-[500px] min-h-screen w-full bg-white/90 backdrop-blur-sm shadow-2xl border-x border-gray-100 overflow-x-hidden">
        {children}
      </main>
    </div>
  );
};

export default MainLayout;
