"use client"

import React from 'react';
import Hero from './sections/Hero';
import Family from './sections/Family';
import Flower from './sections/Flower';
import SectionRibbon from './decorations/SectionRibbon';
import PhotoGallery from './sections/PhotoGallery';
import WeddingInfoCountdown from './sections/WeddingInfoCountdown';
import Guestbook from './sections/Guestbook';
import GiftBox from './sections/GiftBox';
import WeddingMap from './sections/WeddingMap';

// Các component giả lập cho các phần chưa làm
const Countdown = () => <div className="p-20 text-center bg-gray-50">Đếm Ngược (Sẽ cập nhật)</div>;
const RSVP = () => <div className="p-20 text-center bg-gray-50">Xác Nhận Tham Dự (Sẽ cập nhật)</div>;
const MAP = () => <div className="p-20 text-center bg-gray-50">Bản Đồ (Sẽ cập nhật)</div>;

const MainPage = () => {
  return (
    <div className="flex flex-col w-full">
      {/* Section: Hero */}
      <div className="relative">
        <Flower left="80%" top="11%" scale={2.7} rotate={-30} zIndex={0} />
        <Flower left="80%" top="11%" scale={2.7} rotate={-30} zIndex={0} />
        <Flower left="38%" top="97%" scale={1.8} rotate={-55} zIndex={0} />
        <Flower left="38%" top="97%" scale={1.8} rotate={-55} zIndex={0} />
        
        <div className="relative z-10">
          <Hero />
        </div>
      </div>
      <SectionRibbon />

      {/* Section: Family */}
      <div className="relative">
      
        <Flower left="68%" top="48%" scale={1} rotate={-32} zIndex={0} />
        <Flower left="68%" top="48%" scale={1} rotate={-32} zIndex={0} />
        
        <div className="relative z-10">
          <Family />
        </div>
      </div>
      <SectionRibbon />

      {/* Section: Album */}
      <div className="relative">

        <div className="relative z-10">
          <PhotoGallery />
        </div>
      </div>
      <SectionRibbon />

      {/* Section: WeddingInfoCountdown */}
      <div className="relative"> 
        <div className="relative z-10">
          <WeddingInfoCountdown />
        </div>
      </div>
      <SectionRibbon />

      {/* Section: Wedding Map */}
      <div className="relative">
        <Flower left="-15%" top="92%" scale={2} rotate={40} zIndex={0} />
        <Flower left="-15%" top="92%" scale={2} rotate={40} zIndex={0} />
        
        <div className="relative z-10">
          <WeddingMap />
        </div>
      </div>
      <SectionRibbon />

      {/* Section: Guestbook */}
      <div className="relative">
        <Flower left="68%" top="13%" scale={2} rotate={-25} zIndex={0} />
        <Flower left="68%" top="13%" scale={2} rotate={-25} zIndex={0} />
        <Flower left="1%" top="105%" scale={2.3} rotate={25} zIndex={0} />
        <Flower left="1%" top="105%" scale={2.3} rotate={25} zIndex={0} />
        
        <div className="relative z-10">
          <Guestbook />
        </div>
      </div>
    
      <GiftBox />
      <footer className="p-10 text-center text-gray-400 text-xs">
        <p>Wedding Invitation. Vibe code 100%=gemma4.</p>
      </footer>
    </div>
  );
};

export default MainPage;
