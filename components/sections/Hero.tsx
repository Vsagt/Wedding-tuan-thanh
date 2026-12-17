"use client"

import React from 'react';

const Hero = () => {
  return (
    <div className="flex flex-col items-center justify-center py-40 px-4">
      {/* Container for the overlapping photos */}
      <div className="relative w-full max-w-[400px] h-[300px] flex items-center justify-center">
        {/* Photo 1 (Left/Back) */}
        <div className="absolute left-5 rotate-[-9deg] top-0 w-[50%] z-0 shadow-lg">
          <img 
            src="/chu-re.webp" 
            alt="Chú rể" 
            className="w-full h-auto border-[3px] border-red-900"
          />
        </div>
        
        {/* Photo 2 (Right/Front) */}
        <div className="absolute right-5 rotate-[9deg] top-14 w-[50%] z-10 shadow-lg">
          <img 
            src="/co-dau.webp" 
            alt="Cô dâu" 
            className="w-full h-auto border-[3px] border-red-900"
          />
        </div>
      </div>

      {/* Names section - updated layout to match the new photo style */}
      <div className="mt-0 text-center space-y-2">
        <h1 className="text-4xl mr-44 font-serif text-red-900 mb-0"
      style={{ fontFamily: 'var(--font-carattere)' }}
      >
        Anh Tuấn
      </h1>
      <h1 className="text-5xl mr-8 font-serif font-bold text-red-200 mb-0"
      style={{ fontFamily: 'var(--font-great-vibes)' }}
      >
        &
      </h1>
      <h1 className="text-4xl ml-35 font-serif text-red-900 mb-10"
      style={{ fontFamily: 'var(--font-great-vibes)' }}
      >
        Thanh Thanh
      </h1>
            <h1 className="text-2xl ml-0 font-serif text-black mb-2"
      style={{ fontFamily: 'var(--font-great-vibes)' }}
      >
        "Hạnh phúc là khi bên nhau"
      </h1>
      </div>
    </div>
  );
};

export default Hero;
