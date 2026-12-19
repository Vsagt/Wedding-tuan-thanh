"use client"

import React from 'react';
import Image from 'next/image';

interface WeddingMapProps {
  onMapClick?: () => void;
}

const WeddingMap = ({ onMapClick }: WeddingMapProps) => {
  const mapUrl = "https://maps.app.goo.gl/DX9SeP3y7ar9satz8";

  // Note: To get the exact interactive map, replace this with the Google Maps embed link.
  const mapEmbedUrl = "https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d3750.1335520739244!2d105.40876507618289!3d19.960884981434052!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMTnCsDU3JzM5LjIiTiAxMDXCsDI0JzQwLjgiRQ!5e0!3m2!1svi!2s!4v1797640693396!5m2!1svi!2s";

  return (
    <section className="w-full max-w-[430px] mx-auto px-6 py-12 flex flex-col items-center">
      {/* Tiêu đề */}
      <h2
        className="text-ux-burgundy text-2xl md:text-3xl font-bold mb-3 text-center leading-tight"
        style={{ fontFamily: 'var(--font-playfair)' }}
      >
        TIỆC CƯỚI SẼ TỔ CHỨC TẠI
      </h2>

      {/* Địa chỉ */}
      <p className=" text-left text-ux-burgundy font-medium mb-8 px-4 leading-relaxed">
        Tư gia nhà Trai, thôn Minh Thịnh, xã Kiên Thọ, tỉnh Thanh Hóa
      </p>

      {/* Khung bản đồ */}
      <div className="w-full aspect-[4/3] bg-gray-100 rounded-3xl shadow-xl overflow-hidden border border-gray-200 mb-8" style={{ touchAction: 'auto' }}>
        <iframe
          src={mapEmbedUrl}
          width="100%"
          height="100%"
          style={{ border: 0, pointerEvents: 'auto' }}
          loading="lazy"
          title="Wedding Location Map"
          allow="geolocation"
        />
      </div>

      {/* Nút Chỉ đường */}
      <a
        href={mapUrl}
        target="_blank"
        rel="noopener noreferrer"
        onClick={onMapClick}
        className="flex items-center gap-2 text-ux-burgundy font-bold text-lg hover:opacity-80 transition-opacity"
      >
        <Image
          src="/navigation-svgrepo-com.svg"
          alt="Navigation Icon"
          width={20}
          height={20}
          className="object-contain"
        />
        Chỉ đường
      </a>
    </section>
  );
};

export default WeddingMap;
