"use client"

import React, { useState } from 'react';
import { motion } from 'framer-motion';

interface RSVPFormProps {
  onClose: () => void;
  onSuccess: () => void;
}

const RSVPForm = ({ onClose, onSuccess }: RSVPFormProps) => {
  const [name, setName] = useState('');
  const [wishes, setWishes] = useState('');
  const [attendance, setAttendance] = useState<'will_attend' | 'cannot_attend'>('will_attend');
  const [status, setStatus] = useState<'idle' | 'loading' | 'error' | 'success'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  // Danh sách tên đã đăng ký (Bạn có thể lấy danh sách này từ API hoặc State của Sổ lưu bút)
  const existingNames = ["Anh Tuấn", "Thanh Thanh"]; 

    const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    setErrorMessage('');

    try {
      const response = await fetch('/api/rsvp', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: name,
          wishes: wishes,
          attendance: attendance === 'will_attend' ? "Tôi sẽ đến" : "Rất tiếc, tôi không thể đến"
        }),
      });

      const result = await response.json();

      if (result.status === 'success') {
        setStatus('success');
        setTimeout(() => {
          onSuccess();
          onClose();
        }, 2000);
      } else if (result.status === 'duplicate') {
        // Hiển thị thông báo trùng tên từ Backend gửi về
        setStatus('error');
        setErrorMessage(result.message);
      } else {
        throw new Error(result.message || 'Lỗi kết nối');
      }
    } catch (error) {
      console.error('Submission error:', error);
      setStatus('error');
      setErrorMessage('Đã có lỗi xảy ra, vui lòng thử lại.');
    }
  };


  if (status === 'success') {
    return (
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="p-8 text-center bg-white rounded-2xl border border-red-50 shadow-lg"
      >
        <p className="text-ux-burgundy text-xl mb-4 font-bold">
          Lời chúc phúc của bạn đã đến được với chúng mình rồi. cảm ơn bạn nhé!
        </p>
        <button 
          onClick={onClose}
          className="px-6 py-2 bg-ux-burgundy text-white rounded-full shadow-md"
        >
          Đóng
        </button>
      </motion.div>
    );
  }

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="relative p-6 bg-white rounded-2xl border border-gray-100 shadow-xl"
    >
      {/* Nút đóng ở trên cùng bên phải */}
      <button 
        onClick={onClose}
        className="absolute top-3 right-3 text-gray-400 hover:text-ux-burgundy transition-colors text-sm"
      >
        Đóng
      </button>

      <h2 className="text-xl font-serif text-ux-burgundy mb-1" style={{ fontFamily: 'var(--font-playfair)' }}>
        Xác nhận tham dự
      </h2>
      <p className="text-gray-500 text-xs mb-6">Sự hiện diện của bạn là niềm vinh hạnh cho gia đình chúng tôi.</p>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-1">
          <label className="block text-sm font-bold text-gray-700">Tên của bạn*</label>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Nhập tên của bạn"
            className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-ux-burgundy"
          />
        </div>

        <div className="space-y-1">
          <label className="block text-sm font-bold text-gray-700">Lời chúc của bạn*</label>
          <textarea
            required
            value={wishes}
            onChange={(e) => setWishes(e.target.value)}
            placeholder="Nhập lời chúc"
            className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-ux-burgundy h-32"
          />
        </div>

        <div className="space-y-1">
          <label className="block text-sm font-bold text-gray-700">Bạn sẽ tham dự chứ?</label>
          <div className="flex gap-2">
            <label className="flex-1 flex items-center justify-center p-2 bg-gray-50 rounded-lg border border-gray-200">
              <input
                type="radio"
                name="attendance"
                checked={attendance === 'will_attend'}
                onChange={() => setAttendance('will_attend')}
                className="mr-2"
              />
              <span className="text-xs">Tôi sẽ đến</span>
            </label>
            <label className="flex-1 flex items-center justify-center p-2 bg-gray-50 rounded-lg border border-gray-200">
              <input
                type="radio"
                name="attendance"
                checked={attendance === 'cannot_attend'}
                onChange={() => setAttendance('cannot_attend')}
                className="mr-2"
              />
              <span className="text-xs">Không thể đến</span>
            </label>
          </div>
        </div>

        {errorMessage && (
          <p className="text-red-500 text-xs italic">{errorMessage}</p>
        )}

        <button
          type="submit"
          disabled={status === 'loading'}
          className="w-full py-4 bg-ux-burgundy text-white rounded-xl font-bold shadow-lg hover:opacity-90 transition-all active:scale-95"
        >
          {status === 'loading' ? 'Đang gửi...' : 'Gửi lời chúc'}
        </button>
      </form>
    </motion.div>
  );
};

export default RSVPForm;
