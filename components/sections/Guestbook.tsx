"use client"

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

interface Message {
  time: string;
  name: string;
  wishes: string;
  attendance: string;
}

const Guestbook = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMessages = async () => {
      try {
        const response = await fetch('/api/messages');
        const data = await response.json();
        if (Array.isArray(data)) {
          setMessages(data);
        }
      } catch (error) {
        console.error('Error fetching guestbook messages:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchMessages();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center p-20">
        <div className="animate-pulse text-ux-burgundy font-serif">Đang tải lời chúc...</div>
      </div>
    );
  }

  return (
    <section className="py-16 px-4 max-w-[430px] mx-auto">
      <div className="text-center mb-24">
        <h2 className="text-2xl font-serif text-ux-burgundy mb-2" style={{ fontFamily: 'var(--font-playfair)' }}>
          NHỮNG LỜI CHÚC DÀNH CHO ĐÔI TRẺ
        </h2>
        <div className="w-16 h-px bg-ux-burgundy mx-auto"></div>
      </div>

      <div className="space-y-6">
        {messages.length > 0 ? (
          messages.map((msg, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white p-6 rounded-2xl shadow-sm border border-gray-50"
            >
              <div className="flex justify-between items-start mb-3">
                <span className="font-bold text-ux-burgundy">
                  {msg.name}
                </span>
                <span className="text-[10px] text-gray-400">
                  {msg.time ? new Date(msg.time).toLocaleString('vi-VN', {
                    day: '2-digit',
                    month: '2-digit',
                    year: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit'
                  }) : ''}
                </span>
              </div>
              <p className="text-gray-600 text-sm leading-relaxed italic">
                "{msg.wishes}"
              </p>
            </motion.div>
          ))
        ) : (
          <p className="text-center text-gray-400 italic">Chưa có lời chúc nào được gửi đến.</p>
        )}
      </div>
    </section>
  );
};

export default Guestbook;
