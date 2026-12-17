# Trạng thái dự án Thiệp cưới Online

## Đã hoàn thành
- **Cover Page**: `components/CoverPage.tsx` - Trang mở thiệp với tên couple (Anh Tuấn & Thanh Thanh), ngày 12/02/2027, nút "Mở thiệp"
- **Main Page**: `components/MainPage.tsx` - Trang chính với các section: Hero, Family, Album ảnh, Countdown, RSVP, Schedule, Guestbook
- **Hero Section**: `components/sections/Hero.tsx` - Hiển thị ảnh chú rể/cô dâu chồng xếp, tên couple, quote "Hạnh phúc là khi có nhau"
- **Family Section**: `components/sections/Family.tsx` - Thông tin lễ cưới: ông bà của Tuấn & Thanh Thanh, địa chỉ, giờ giấc (09:30, 19/12/2026)
- **Decorations**: `components/decorations/SectionRibbon.tsx` - Ruy băng trang trí giữa các section
- **Flower Decoration**: `components/sections/Flower.tsx` - Hoa trang trí 4 góc với vị trí/scale/rotate tùy chỉnh
- **Main Layout**: `components/MainLayout.tsx` - Layout mobile vertical với max-width 500px, background blur
- **Global Styles**: `app/globals.css` - TailwindCSS config, dark mode support
- **Falling Petals Fix**: `components/FallingPetals.tsx` - Fix lỗi TypeScript: dùng petals[0].duration/opacity trong style jsx
- **PhotoGallery với Smooth Transitions**: ✅ **ĐÃ HOÀN THÀNH** (Phiên bản cũ sử dụng 3 layers)


## Việc cần làm tiếp theo
### Bước 1: Viết lại Gallery
### Bước 2: Viết Xác nhận tham dự
### Bước 3: Viết sổ lưu bút

### Bước 4: Cấu trúc & Thẩm mỹ hệ thống (Foundation)
- [ ] Cập nhật `globals.css` với bảng màu Burgundy & Cream và các biến Typography chuẩn.
- [ ] Sửa lỗi đường dẫn font trong `layout.tsx`.
- [ ] Thống nhất cấu trúc thư mục (Chuyển toàn bộ component vào `src/components`).

### Bước 5: Tối ưu hiệu năng & Thành phần chính (Core)
- [ ] Thay thế toàn bộ thẻ `<img>` bằng `next/image` (tối ưu tốc độ load và SEO).
- [ ] Refactor `app/page.tsx` để tách biệt Server/Client component.
- [ ] Hoàn thiện hiệu ứng `PageTransition` để đảm bảo không bị lỗi hydration.

### Bước 6: Kiểm thử & Hoàn thiện (Final Polish)
- [ ] Kiểm tra Responsive trên các thiết bị di động (Mobile-first).
- [ ] Kiểm tra tính dễ tiếp cận (Accessibility - Alt tags, ARIA labels).
- [ ] Kiểm tra hiệu ứng nhạc nền (Floating Music Toggle).