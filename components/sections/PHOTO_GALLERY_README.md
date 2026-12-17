# PhotoGallery - Component Album Ảnh

## Vị trí file
`components/sections/PhotoGallery.tsx`

## Hướng dẫn sử dụng
Component này đã được tích hợp sẵn trong `MainPage.tsx` và không cần thay đổi gì thêm.

## Tính năng
- ✅ Tiêu đề "ALBUM" viết hoa ở trên cùng
- ✅ Hiển thị 1 ảnh duy nhất ở giữa, bo góc (borderRadius: '20px')
- ✅ Hiệu ứng chuyển ảnh mượt mà: `transition-all duration-700 ease-in-out` với opacity/blur/scale transition
- ✅ Tự động chuyển ảnh mỗi 4 giây
- ✅ Thanh tiến trình progress bar dưới ảnh cho biết "Ảnh X / Y"
- ✅ Background gradient hai bên để tạo hiệu ứng mượt mà
- ✅ Sử dụng ảnh từ thư mục `/album/album-1.webp` đến `/album/album-7.webp`

## Cấu trúc
```
components/sections/
  ├── PhotoGallery.tsx      <- Component này
  ├── Hero.tsx               <- Đã hoàn thành
  ├── Family.tsx             <- Đã hoàn thành
  └── Flower.tsx             <- Đã hoàn thành
```

## Cách xem component hoạt động
1. Mở trình duyệt và truy cập vào trang ứng dụng: `http://localhost:3000`
2. Click qua CoverPage để vào MainPage
3. Scroll xuống phần "ALBUM" để xem galeri ảnh tự động chuyển

## Cấu hình ảnh
Thay đổi đường dẫn ảnh trong file `components/sections/PhotoGallery.tsx`, dòng 10-18:
```typescript
const images = [
  '/album/album-1.webp',
  '/album/album-2.webp',
  // ... thêm ảnh cần thiết
];
```

## Thay đổi thời gian chuyển ảnh
Để chỉnh sửa tốc độ tự động chuyển ảnh, thay đổi dòng 58:
```typescript
const interval = setInterval(() => {
  setCurrentImageIndex((prev) => (prev + 1) % images.length);
}, 4000); // Thay 4000 bằng milliseconds mong muốn (ví dụ: 3000 cho 3 giây)
```

## Styling tùy chỉnh
- Bo góc ảnh: `borderRadius: '20px'` (dòng 80, 92)
- Bỏ bo góc nếu cần: đổi thành `borderRadius: '0'` hoặc giá trị khác
- Màu background progress bar: dòng 121 (`bg-pink-500`) - thay đổi thành màu khác
