"use client"

import React from 'react';

const SectionRibbon = () => {
  return (
    <div className="flex justify-center items-center py-8 w-full">
      <img 
        src="/decorations/ribbon-decoration.png" 
        alt="Ribbon" 
        className="w-[110%] h-auto object-fill scale-110" 
        style={{ 
          maxHeight: '120px',
          transform: 'scale(1.5)', // Giúp ruy băng to hơn và tràn nhẹ ra ngoài
          transition: 'all 0.3s ease' 
        }}
      />
    </div>
  );
};

export default SectionRibbon;
