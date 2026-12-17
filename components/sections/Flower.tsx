"use client"

import React from 'react';

interface FlowerProps {
  left: string;   // Vị trí ngang (Ví dụ: "10%", "50%", "calc((100% - 500px) / 2 - 20px)")
  top: string;     // Vị trí dọc (Ví dụ: "10%", "40%")
  scale?: number;
  rotate?: number;
  opacity?: number;
  zIndex?: number;
}

const Flower = ({ left, top, scale = 1, rotate = 0, opacity = 0.8, zIndex = 0 }: FlowerProps) => {
  return (
    <img 
      src="/decorations/flower1-decoration.png" 
      alt="Flower Decoration" 
      className={`absolute w-32 md:w-56 pointer-events-none`}
      style={{ 
        left: left,
        top: top,
        transform: `scale(${scale}) rotate(${rotate}deg)`,
        opacity: opacity,
        zIndex: zIndex
      }}
    />
  );
};

export default Flower;
