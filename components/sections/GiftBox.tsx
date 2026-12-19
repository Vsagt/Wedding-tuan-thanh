"use client"

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';

const GiftBox = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleModal = () => setIsOpen(!isOpen);

  // --- PHẦN CẤU HÌNH HÌNH ẢNH (Bạn hãy chỉnh các số ở đây) ---
  // Cấu hình cho Phong Bao 1 (Cái bé hơn)
  const env1 = {
    x: 100,           // Di chuyển trái/phải (số dương là sang phải)
    y: 90,           // Di chuyển lên/xuống (số dương là xuống dưới)
    rotate: 30,     // Xoay (độ)
    scale: 0.5,     // Độ lớn (1.1 = lớn hơn 10% so với gốc)
    zIndex: 1,
  };

  // Cấu hình cho Phong Bao 2 (Cái lớn hơn, xòe ra)
  const env2 = {
    x: 45,          // Ví dụ: dịch sang phải 60px
    y:80,         // Ví dụ: dịch lên trên 40px
    rotate: -5,     // Xoay sang phải 15 độ
    scale: 0.7,    // Nhỏ hơn gốc 15%
    zIndex: 2,
  };
  // --------------------------------------------------------------

  const downloadQR = (url: string, name: string) => {
    const link = document.createElement('a');
    link.href = url;
    link.download = `QR-${name}.jpg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section className="relative py-20 px-4 max-w-[430px] mx-auto overflow-hidden text-center">
      <div className="flex flex-col items-center justify-center">
         <h2 
          className="text-ux-burgundy text-[22px] md:text-3xl font-bold mb-8 text-center leading-tight"
          style={{ 
            fontFamily: 'var(--font-playfair)',
            transform: 'translate(55px, 120px)', // Chỉnh số ở đây cho đến khi ưng ý
          }}
          >
          HỘP QUÀ MỪNG
        </h2>
        <div className="relative w-[300px] h-[300px] md:w-[350px] md:h-[350px] flex items-center justify-center">
          <AnimatePresence mode="wait">
            {!isOpen ? (
              <motion.div
                key="image"
                initial={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.4 } }}
                animate={{ 
                  y: [0, -10, 0],
                  transition: {
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }
                }}
                whileHover={{ 
                  rotate: [0, -5, 5, 0],
                  transition: { duration: 0.5 }
                }}
                className="absolute inset-0 cursor-pointer z-10"
                onClick={toggleModal}
              >
                {/* Phong bao thứ nhất */}
                <div 
                  className="absolute inset-0"
                  style={{
                    transform: `translate(${env1.x}px, ${env1.y}px) rotate(${env1.rotate}deg) scale(${env1.scale})`,
                    zIndex: env1.zIndex,
                  }}
                >
                  <Image
                    src="/decorations/gift-box.png"
                    alt="Phong bao 1"
                    fill
                    className="object-contain"
                    priority
                  />
                </div>

                {/* Phong bao thứ hai */}
                <div 
                  className="absolute inset-0"
                  style={{
                    transform: `translate(${env2.x}px, ${env2.y}px) rotate(${env2.rotate}deg) scale(${env2.scale})`,
                    zIndex: env2.zIndex,
                  }}
                >
                  <Image
                    src="/decorations/gift-box.png"
                    alt="Phong bao 2"
                    fill
                    className="object-contain"
                    priority
                  />
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="content"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
                className="absolute inset-0 flex flex-col items-center justify-center p-4 bg-white rounded-[32px] shadow-xl border border-gray-100 z-20"
              >
                <div className="w-full flex justify-between items-center mb-4 border-b pb-2">
                  <h3 className="text-xl font-serif text-ux-burgundy">HỘP QUÀ MỪNG</h3>
                  <button
                    onClick={toggleModal}
                    className="text-gray-400 hover:text-ux-burgundy text-xl"
                  >
                    ✕
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-3 w-full">
                  {/* Chủ Rể */}
                  <div className="flex flex-col items-center border-2 border-gray-50 p-2 rounded-2xl bg-gray-50/50">
                    <span className="mb-1 font-bold text-ux-burgundy text-[10px] md:text-xs">
                      Chú Rể
                    </span>
                    <div className="relative w-20 h-20 md:w-24 md:h-24 mb-2">
                      <Image
                        src="/qrbank/QR-Chu-re.jpg"
                        alt="QR Chủ Rể"
                        fill
                        className="object-contain"
                      />
                    </div>
                    <div className="text-[9px] text-center mb-2">
                      <p className="font-bold">VIETCOMBANK</p>
                      <p>9813889234</p>
                      <p className="font-bold">VI ANH TUAN</p>
                    </div>
                    <button 
                      onClick={() => downloadQR('/qrbank/QR-Chu-re.jpg', 'Chu-re')}
                      className="bg-ux-burgundy text-white text-[9px] px-3 py-1 rounded-full hover:opacity-90 transition-opacity"
                    >
                      ⬇ Lưu QR
                    </button>
                  </div>

                  {/* Cô Dâu */}
                  <div className="flex flex-col items-center border-2 border-gray-50 p-2 rounded-2xl bg-gray-50/50">
                    <span className="mb-1 font-bold text-ux-burgundy text-[10px] md:text-xs">
                      Cô Dâu
                    </span>
                    <div className="relative w-20 h-20 md:w-24 md:h-24 mb-2">
                      <Image
                        src="/qrbank/QR-Co-dau.jpg"
                        alt="QR Cô Dâu"
                        fill
                        className="object-contain"
                      />
                    </div>
                    <div className="text-[9px] text-center mb-2">
                      <p className="font-bold">SACOMBANK</p>
                      <p>030083971149</p>
                      <p className="font-bold">LE THI THANH</p>
                    </div>
                    <button 
                      onClick={() => downloadQR('/qrbank/QR-Co-dau.jpg', 'Co-dau')}
                      className="bg-ux-burgundy text-white text-[9px] px-3 py-1 rounded-full hover:opacity-90 transition-opacity"
                    >
                      ⬇ Lưu QR
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
        
        <motion.p
          animate={{ opacity: [0.6, 1, 0.6] }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="mt-4 text-ux-burgundy font-serif text-lg"
          style={{
            transform: 'translate(70px, 45px)', // Chỉnh số ở đây cho đến khi ưng ý
            margin: '0', // Đảm bảo không bị margin mặc định làm lệch
          }}
        >
          {isOpen ? "" : "Nhấn để mở"}
        </motion.p>
      </div>
    </section>
  );
};

export default GiftBox;
