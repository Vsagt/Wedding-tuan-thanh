"use client"

import React, { useState, useEffect } from 'react';
import RSVPForm from './RSVPForm';
import { AnimatePresence, motion } from 'framer-motion';

const WeddingInfoCountdown = () => {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });
  const [isRSVPModalOpen, setIsRSVPModalOpen] = useState(false);

  const handleRSVPSuccess = () => {
    console.log('RSVP Submitted successfully');
  };

  // Thiết lập ngày mục tiêu (Ngày cưới: 19/03/2027 lúc 18:30)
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
        {/* Tiêu đề chính */}
        <h2 className="text-3xl font-serif text-ux-burgundy mb-12" style={{ fontFamily: 'var(--font-playfair)' }}>
          THÔNG TIN TIỆC CƯỚI
        </h2>

        {/* Thông tin ngày giờ lễ cưới */}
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

        {/* Countdown */}
        <div className="mb-12">
          <h3 className="text-xl font-serif text-ux-burgundy mb-2" style={{ fontFamily: 'var(--font-playfair)' }}>
            CÙNG ĐẾM NGƯỢC
          </h3>
          <div className="text-2xl font-sans font-bold text-gray-800">
            {timeLeft.days} ngày {timeLeft.hours} giờ {timeLeft.minutes} phút {timeLeft.seconds} giây
          </div>
        </div>

        {/* Đón khách & Khai tiệc */}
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

                {/* Lịch tháng */}
        <div className="border border-red-100 p-4 rounded-2xl bg-white/50 shadow-sm inline-block mx-auto">
          <h4 className="text-2xl mb-4 italic" style={{ fontFamily: 'var(--font-great-vibes)' }}>
            Tháng 3 / 2027
          </h4>
          <div className="grid grid-cols-7 text-center text-[10px] font-bold text-gray-400 mb-2">
            <span>T2</span><span>T3</span><span>T4</span><span>T5</span><span>T6</span><span>T7</span><span>CN</span>
          </div>
          <div className="grid grid-cols-7 gap-y-2 text-center text-sm">
            {/* Row 1 */}
            <span>1</span><span>2</span><span>3</span><span>4</span><span>5</span><span>6</span><span>7</span>
            {/* Row 2 */}
            <span>8</span><span>9</span><span>10</span><span>11</span><span>12</span><span>13</span><span>14</span>
            {/* Row 3 */}
            <span>15</span><span>16</span><span>17</span><span>18</span>
            <span className="bg-ux-burgundy text-white rounded-full w-7 h-7 flex items-center justify-center mx-auto">19</span>
            <span>20</span><span>21</span>
            {/* Row 4 */}
            <span>22</span><span>23</span><span>24</span><span>25</span><span>26</span><span>27</span><span>28</span>
            {/* Row 5 */}
            <span>29</span><span>30</span><span>31</span>
          </div>
        </div>
      </div>
                              {/* RSVP Button & Form Area */}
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

    </section>
  );
};

export default WeddingInfoCountdown;
