"use client"

import React from 'react';
import Hero from './sections/Hero';
import Family from './sections/Family';
import Flower from './sections/Flower';
import SectionRibbon from './decorations/SectionRibbon';
import PhotoGallery from './sections/PhotoGallery';

// Các component giả lập cho các phần chưa làm
const Countdown = () => <div className="p-20 text-center bg-gray-50">Đếm Ngược (Sẽ cập nhật)</div>;
const RSVP = () => <div className="p-20 text-center bg-gray-50">Xác Nhận Tham Dự (Sẽ cập nhật)</div>;
const Schedule = () => <div className="p-20 text-center bg-gray-50">Lịch Trình (Sẽ cập nhật)</div>;
const Guestbook = () => <div className="p-20 text-center bg-gray-50">Sổ Lưu Bút (Sẽ cập nhật)</div>;

const MainPage = () => {
  return (
    <div className="flex flex-col w-full">
      {/* Section: Hero */}
      <div className="relative">
        <Flower left="80%" top="10%" scale={2.7} rotate={-30} zIndex={0} />
        <Flower left="38%" top="97%" scale={1.8} rotate={-55} zIndex={0} />
        
        <div className="relative z-10">
          <Hero />
        </div>
      </div>
      <SectionRibbon />

      {/* Section: Family */}
      <div className="relative">
      
        <Flower left="68%" top="56%" scale={1} rotate={-32} zIndex={0} />
        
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

      {/* Section: Countdown */}
      <div className="relative">
        <Flower left="80%" top="40%" scale={1} rotate={-5} zIndex={0} />
        <Flower left="80%" top="40%" scale={1} rotate={-5} zIndex={0} />
        
        <div className="relative z-10">
          <Countdown />
        </div>
      </div>
      <SectionRibbon />

      {/* Section: RSVP */}
      <div className="relative">
        <Flower left="80%" top="40%" scale={1} rotate={-5} zIndex={0} />
        <Flower left="80%" top="40%" scale={1} rotate={-5} zIndex={0} />
        
        <div className="relative z-10">
          <RSVP />
        </div>
      </div>
      <SectionRibbon />

      {/* Section: Schedule */}
      <div className="relative">
        <Flower left="80%" top="40%" scale={1} rotate={-5} zIndex={0} />
        <Flower left="80%" top="40%" scale={1} rotate={-5} zIndex={0} />
        
        <div className="relative z-10">
          <Schedule />
        </div>
      </div>
      <SectionRibbon />

      {/* Section: Guestbook */}
      <div className="relative">
        <Flower left="80%" top="40%" scale={1} rotate={-5} zIndex={0} />
        <Flower left="80%" top="40%" scale={1} rotate={-5} zIndex={0} />
        
        <div className="relative z-10">
          <Guestbook />
        </div>
      </div>
      <SectionRibbon />
      
      <footer className="p-10 text-center text-gray-400 text-xs">
        <p>© 2026 Wedding Invitation. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default MainPage;
