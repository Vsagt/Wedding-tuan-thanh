"use client"

import React, { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';

/**
 * PhotoGallery Component - Fixed Smooth Transition
 * 
 * Đặc điểm:
 * - Hiệu ứng Stacked Card: Thẻ trung tâm nổi bật, các thẻ bên cạnh thu nhỏ và lùi về sau.
 * - Vô cực (Infinite): Ảnh cuối nối liền với ảnh đầu mượt mà nhờ logic modulo.
 * - Chuyển động mượt (Smooth Animation): Sử dụng key cố định để React di chuyển các thẻ thay vì render lại.
 * - Tự động chạy (Auto-play) với cơ chế "Pause on Interaction".
 */
const PhotoGallery = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [dragStart, setDragStart] = useState(0);
  const [dragCurrent, setDragCurrent] = useState(0);
  const [lastInteractionTime, setLastInteractionTime] = useState<number>(Date.now() - 10000);

  const images = [
    '/album/album1.webp',
    '/album/album2.webp',
    '/album/album3.webp',
    '/album/album4.webp',
    '/album/album5.webp',
    '/album/album6.webp',
    '/album/album7.webp',
  ];

  const totalImages = images.length;

  const updateInteraction = useCallback(() => {
    setLastInteractionTime(Date.now());
  }, []);

  const handleNext = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % totalImages);
    updateInteraction();
  }, [totalImages, updateInteraction]);

  const handlePrev = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + totalImages) % totalImages);
    updateInteraction();
  }, [totalImages, updateInteraction]);

  const onDragStart = (e: React.MouseEvent | React.TouchEvent) => {
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    setDragStart(clientX);
  };

  const onDrag = (e: React.MouseEvent | React.TouchEvent) => {
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    setDragCurrent(clientX);
  };

  const onDragEnd = () => {
    const diff = dragStart - dragCurrent;
    if (Math.abs(diff) > 50) {
      if (diff > 0) {
        handleNext();
      } else {
        handlePrev();
      }
    }
    setDragStart(0);
    setDragCurrent(0);
    updateInteraction();
  };

  useEffect(() => {
    const interval = setInterval(() => {
      const timeSinceInteraction = Date.now() - lastInteractionTime;
      if (timeSinceInteraction > 3000) {
        handleNext();
      }
    }, 5000);

    return () => clearInterval(interval);
  }, [handleNext, lastInteractionTime]);

  // Tính toán 3 index hiển thị (Trái, Giữa, Phải) cho hiệu ứng vô cực
  const leftIndex = (currentIndex - 1 + totalImages) % totalImages;
  const centerIndex = currentIndex;
  const rightIndex = (currentIndex + 1) % totalImages;

  // Tạo danh sách các tấm thẻ cần hiển thị
  // Chúng ta map qua một mảng cố định 3 vị trí để đảm bảo cấu trúc DOM ổn định
  const displayIndices = [leftIndex, centerIndex, rightIndex];

  return (
    <section className="flex flex-col items-center justify-center min-h-[600px] w-full max-w-[430px] mx-auto px-4 py-16 bg-[#FFFDFB]">
      <h2 className="text-3xl font-serif text-[#7D1128] mb-12 tracking-widest uppercase text-right w-full">
        ALBUM ẢNH
      </h2>

      <div className="relative w-full h-[400px] flex items-center justify-center">
        {/* Nút điều hướng Trái */}
        <button
          onClick={handlePrev}
          className="absolute bottom-[-70px] left-[50px] p-1.5 bg-[#7D1128] text-white rounded-full shadow-xl hover:scale-110 transition-all active:scale-95"
          aria-label="Previous image"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>
        </button>

        <div className="relative w-full h-full flex items-center justify-center">
          {displayIndices.map((idx, i) => {
            const isCenter = i === 1;
            const isLeft = i === 0;
            const isRight = i === 2;

            return (
              <motion.div
                key={images[idx]} // KEY CỐ ĐỊNH: Giúp React di chuyển thẻ thay vì render lại
                initial={{ opacity: 0, scale: 0.8, x: 0 }}
                animate={{
                  opacity: isCenter ? 1 : 0.6,
                  scale: isCenter ? 1 : 0.85,
                  x: isCenter ? 0 : isLeft ? -70 : isRight ? 70 : 0,
                  zIndex: isCenter ? 30 : isLeft ? 20 : isRight ? 20 : 10,
                }}
                transition={{
                  type: "spring",
                  stiffness: 300,
                  damping: 30,
                }}
                className="absolute w-[85%] h-full rounded-[24px] overflow-hidden shadow-2xl border border-[#7D1128]/10"
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                onDragStart={onDragStart}
                onDrag={onDrag}
                onDragEnd={onDragEnd}
              >
                <Image
                  src={images[idx]}
                  alt={`Album image ${idx + 1}`}
                  fill
                  className="object-cover"
                  priority={isCenter}
                />
              </motion.div>
            );
          })}
        </div>

        {/* Nút điều hướng Phải */}
        <button
          onClick={handleNext}
          className="absolute bottom-[-70px] right-[50px] z-50 p-1.5 bg-[#7D1128] text-white rounded-full shadow-xl hover:scale-110 transition-all active:scale-95"
          aria-label="Next image"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>
        </button>
      </div>

      {/* Pagination Dots */}
      <div className="mt-12 flex items-center justify-center gap-2">
        {images.map((_, index) => (
          <div
            key={index}
            className={`h-2 rounded-full transition-all duration-300 ${
              index === currentIndex 
                ? 'w-6 bg-[#7D1128]' 
                : 'w-2 bg-[#A84A62]/40'
            }`}
          />
        ))}
      </div>
    </section>
  );
};

export default PhotoGallery;
