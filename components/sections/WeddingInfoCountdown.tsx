"use client"

import React, { useState, useEffect } from 'react';
import RSVPForm from './RSVPForm';
import { AnimatePresence, motion } from 'framer-motion';

// Component trái tim được căn chỉnh lại tuyệt đối
const HeartPulse = ({ children }: { children: React.ReactNode }) => {
  return (
    <motion.div
      animate={{ scale: [1, 1.1, 1] }}
      transition={{
        duration: 0.8,
        repeat: Infinity,
        ease: "easeInOut",
      }}
      className="relative flex items-center justify-center w-8 h-8 mx-auto"
    >
      {/* Hình trái tim nền - Dùng absolute để không đẩy lệch chữ */}
      <svg
        viewBox="0 0 32 32"
        className="absolute w-full h-full fill-ux-burgundy"
        style={{ filter: 'drop-shadow(0px 2px 4px rgba(125, 17, 40, 0.3))' }}
      >
        <path d="M16 28.09l-10.25-5.61c-.61-1.18-1.15-2.42-1.15-3.72 0-2.68 2.26-4.87 5.02-4.87 1.95 0 3.82.85 5.18 2.23 1.36-1.38 3.23-2.23 5.18-2.23 2.76 0 5.02 2.19 5.02 4.87 0 1.3 0.54 2.54 1.15 3.72L16 28.09z" />
      </svg>
      {/* Nội dung số bên trong - Đảm bảo nằm giữa */}
      <span className="relative z-10 text-[10px] font-bold text-white">
        {children}
      </span>
    </motion.div>
  );
};

const WeddingInfoCountdown = () => {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });
  const [isRSVPModalOpen, setIsRSVPModalOpen] = useState(false);

  const targetDate = new Date('2027-03-19T18:30:00');

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      const difference = targetDate.getTime() - now.getTime();

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((difference % (1000 * 60)) / 1000),
        });
      } else {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        clearInterval(timer);
      }
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="w-full py-16 px-4 bg-white text-center">
      <div className="max-w-[430px] mx-auto">
        <h2 className="text-3xl font-serif text-ux-burgundy mb-12" style={{ fontFamily: 'var(--font-playfair)' }}>
          THÔNG TIN TIỆC CƯỚI
        </h2>

        <div className="space-y-2 mb-8">
          <p className="text-sm font-sans text-gray-600 tracking-widest">TIỆC CƯỚI SẼ DIỄN RA VÀO LÚC:</p>
          <div className="flex justify-center gap-4 items-center">
            <span className="text-xl font-semibold">18:30</span>
            <span className="text-xl font-semibold">THỨ SÁU</span>
          </div>
          <div className="flex justify-center items-center gap-2 my-4">
            <span className="text-7xl font-serif text-ux-burgundy leading-none">19</span>
            <div className="w-[1px] h-12 bg-red-200"></div>
            <div className="flex flex-col items-start justify-center text-left">
              <span className="text-xl font-serif text-ux-burgundy leading-none">THÁNG 3</span>
              <span className="text-xl font-serif text-ux-burgundy leading-none">2027</span>
            </div>
          </div>
          <p className="text-[11px] text-gray-500 italic">(TỨC NGÀY 12 THÁNG 2 NĂM ĐINH MÙI)</p>
        </div>

        <div className="mb-12">
          <h3 className="text-xl font-serif text-ux-burgundy mb-2" style={{ fontFamily: 'var(--font-playfair)' }}>
            CÙNG ĐẾM NGƯỢC
          </h3>
          <div className="text-2xl font-sans font-bold text-gray-800">
            {timeLeft.days} ngày {timeLeft.hours} giờ {timeLeft.minutes} phút {timeLeft.seconds} giây
          </div>
        </div>

        <div className="flex justify-center gap-8 mb-12">
          <div className="text-center">
            <p className="text-xs font-bold text-gray-500">ĐÓN KHÁCH</p>
            <p className="text-xl font-semibold text-ux-burgundy">17:30</p>
          </div>
          <div className="text-center">
            <p className="text-xs font-bold text-gray-500">KHAI TIỆC</p>
            <p className="text-xl font-semibold text-ux-burgundy">18:30</p>
          </div>
        </div>

        <div className="border border-red-100 p-4 rounded-2xl bg-white/50 shadow-sm inline-block mx-auto">
          <h4 className="text-2xl mb-4 italic" style={{ fontFamily: 'var(--font-great-vibes)' }}>
            Tháng 3 / 2027
          </h4>
          <div className="grid grid-cols-7 text-center text-[10px] font-bold text-gray-400 mb-2">
            <span>T2</span><span>T3</span><span>T4</span><span>T5</span><span>T6</span><span>T7</span><span>CN</span>
          </div>
          <div className="grid grid-cols-7 gap-y-2 text-center text-sm">
            <span>1</span><span>2</span><span>3</span><span>4</span><span>5</span><span>6</span><span>7</span>
            <span>8</span><span>9</span><span>10</span><span>11</span><span>12</span><span>13</span><span>14</span>
            <span>15</span><span>16</span><span>17</span><span>18</span>
            <HeartPulse>
              <span className="bg-ux-burgundy  text-white rounded-full w-6 h-6 flex items-center justify-center mx-auto">19</span>
            </HeartPulse>
            <span>20</span><span>21</span>
            <span>22</span><span>23</span><span>24</span><span>25</span><span>26</span><span>27</span><span>28</span>
            <span>29</span><span>30</span><span>31</span>
          </div>
        </div>

        <div className="mt-12 min-h-[100px] flex items-center justify-center">
          <AnimatePresence mode="wait">
            {!isRSVPModalOpen ? (
              <motion.button
                key="button"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                onClick={() => setIsRSVPModalOpen(true)}
                className="px-8 py-4 bg-ux-burgundy text-white rounded-full font-bold shadow-lg hover:scale-105 transition-transform"
              >
                Xác nhận tham dự
              </motion.button>
            ) : (
              <motion.div
                key="form"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="w-full"
              >
                <RSVPForm 
                  onClose={() => setIsRSVPModalOpen(false)} 
                  onSuccess={() => {
                    console.log('Submitted');
                    setIsRSVPModalOpen(false);
                  }} 
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default WeddingInfoCountdown;
