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
            <p className="text-center md:text-lg mr-6 mb-0 font-semibold text-ux-burgundy">
  <span className="relative inline-block -translate-x-[5px] text-xs md:text-sm font-normal text-gray-500 mr-1">Ông:</span>
  Vì Văn Hùng</p> 
            <p className="text-center md:text-lg ml-3 mb-2 font-semibold text-ux-burgundy">
  <span className="relative inline-block -translate-x-[5px] text-xs md:text-sm font-normal text-gray-500 mr-1">Bà:</span>
  Nguyễn Thị Sinh</p>
            <p className="text-xs md:text-sm text-foreground">Thôn Minh Thịnh, xã Kiên Thọ, tỉnh Thanh Hóa</p>
          </div>

          {/* Thanh dọc phân cách - Hiển thị trên mọi thiết bị */}
          <div className="w-[1px] h-12 md:h-20 bg-red-200"></div>

          <div className="space-y-2 flex-1">
            <p className="text-foreground uppercase font-bold tracking-widest text-[13px] md:text-xs">Nhà Gái</p>
            <p className="text-center md:text-lg mr-6 mb-0 font-semibold text-ux-burgundy">
  <span className="relative inline-block -translate-x-[5px] text-xs md:text-sm font-normal text-gray-500 mr-1">Ông:</span>
  Lê Văn Trọng
</p>
            <p className="text-center md:text-lg mr-3 mb-2 font-semibold text-ux-burgundy">
  <span className="relative inline-block -translate-x-[5px] text-xs md:text-sm font-normal text-gray-500 mr-1">Bà:</span>
  Phan Thị Lịch
</p>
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

   <div className="mt-12 space-y-1 text-center">
          <h3 className="text-lg md:text-2xl font-serif text-ux-burgundy leading-tight">
            LỄ THÀNH HÔN ĐƯỢC CỬ HÀNH TẠI
          </h3>
          <h3 className="text-lg md:text-2xl font-serif text-ux-burgundy">
            TƯ GIA NHÀ TRAI
          </h3>
          <p className="text-[11px] md:text-sm font-sans text-ux-foreground tracking-[0.2em] uppercase mt-2">
            VÀO LÚC 09:30, THỨ SÁU
          </p>
          
          <div className="flex items-center justify-center gap-4 md:gap-6 mt-6">
            <span className="text-7xl md:text-9xl font-serif text-ux-burgundy leading-none">
              19
            </span>
            <div className="w-[1px] h-12 md:h-20 bg-red-200"></div>
            <div className="flex flex-col items-start justify-center text-left">
              <span className="text-xl md:text-2xl font-serif text-ux-burgundy leading-none">
                THÁNG 3
              </span>
              <span className="text-xl md:text-2xl font-serif text-ux-burgundy leading-none">
                2027
              </span>
            </div>
          </div>
          
          <p className="text-[11px] md:text-xs text-ux-foreground mt-4 italic">
            (TỨC NGÀY 12 THÁNG 02 NĂM ĐINH MÙI)
          </p>
        </div>
      </div>
    </section>
  );
};

export default Family;
