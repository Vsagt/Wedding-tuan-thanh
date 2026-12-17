"use client"

import React from 'react';

const Decoration = () => {
  return (
    <div className="fixed inset-0 z-[-1] overflow-hidden pointer-events-none">
      {/* Các ảnh trang trí sẽ được đặt ở đây với vị trí cố định */}
      <img 
        src="/decorations/flower1-decoration.png" 
        alt="Decoration" 
        className="absolute -top-20 -left-20 w-96 opacity-50"
      />
      <img 
        src="/decorations/flower1-decoration.png" 
        alt="Flower Decoration" 
        className="absolute bottom-0 right-0 w-full max-w-md opacity-70"
      />
      <img 
        src="/decorations/ribbon-decoration.png" 
        alt="Ribbon Decoration" 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full opacity-30"
      />
      {/* Bạn có thể thêm nhiều ảnh trang trí khác vào đây */}
    </div>
  );
};

export default Decoration;
