"use client"

import React from 'react';

const Family = () => {
  return (
    <section className="w-full py-12 px-4 bg-red-50/30 border-y border-red-100">
      <h2 className="text-2xl font-serif text-red-900 text-center mb-8">THÔNG TIN LỄ CƯỚI</h2>
      
      <div className="space-y-8 text-center">
        {/* Phần thông tin Ông Bà - Hiển thị cạnh nhau trên cả Mobile và Desktop */}
        <div className="flex flex-row items-center justify-center gap-4 md:gap-12">
          <div className="space-y-2 flex-1">
            <p className="text-foreground uppercase font-bold tracking-widest text-[13px] md:text-xs">Nhà Trai</p>
            <p className="text-base md:text-lg mb-0 font-semibold  text-ux-burgundy">Vì Anh Hùng</p>
            <p className="text-base md:text-lg mb-2 font-semibold text-ux-burgundy">Nguyễn Thị Sinh</p>
            <p className="text-xs md:text-sm text-foreground">Thôn Minh Thịnh, xã Kiên Thọ, tỉnh Thanh Hóa</p>
          </div>

          {/* Thanh dọc phân cách - Hiển thị trên mọi thiết bị */}
          <div className="w-[1px] h-12 md:h-20 bg-red-200"></div>

          <div className="space-y-2 flex-1">
            <p className="text-foreground uppercase font-bold tracking-widest text-[13px] md:text-xs">Nhà Gái</p>
            <p className="text-base md:text-lg mb-0 font-semibold text-ux-burgundy">Lê Văn Trọng</p>
            <p className="text-base md:text-lg mb-2 font-semibold text-ux-burgundy">Phan Thị Lịch</p>
            <p className="text-xs md:text-sm text-foreground">Thôn Phố Cát, xã Vân Du, tỉnh Thanh Hóa</p>
          </div>
        </div>

        <div className="mt-12 p-6 border border-red-200 rounded-lg bg-white/50 shadow-sm">
          <p className="text-red-800 font-bold mb-4">TRÂN TRỌNG BÁO TIN LỄ THÀNH HÔN CỦA HAI CON CHÚNG TÔI</p>
          <div className="flex flex-col items-center space-y-2">
            <h3 className="text-4xl font-serif text-red-900"
            style={{ fontFamily: 'var(--font-carattere)' }}
            >Vì Anh Tuấn</h3>
            <p className="text-sm text-gray-500 italic">QUÝ NAM</p>
            <span className="text-2xl font-serif text-red-900">&</span>
            <h3 className="text-4xl font-serif text-red-900"
             style={{ fontFamily: 'var(--font-carattere)' }}
            >Lê Thị Thanh</h3>
            <p className="text-sm text-gray-500 italic">TRƯỞNG NỮ</p>
          </div>
        </div>

        <div className="space-y-2">
          <p className="text-gray-500 uppercase tracking-widest text-xs">Lễ thành hôn được cử hành tại Tư gia</p>
          <p className="text-lg font-semibold text-gray-800">VÀO LÚC 09:30 - THỨ BẢY, 19 THÁNG 12, 2026</p>
          <p className="text-sm text-gray-500">(Tức ngày 11 tháng 11 năm Bính Ngọ)</p>
        </div>
      </div>
    </section>
  );
};

export default Family;
