# Architecture: Next.js Online Wedding Invitation

## 1. Tech Conventions & Mobile-First

| Aspect | Convention |
|--------|------------|
| **Framework** | Next.js 14+ App Router (RSC default) |
| **Language** | TypeScript strict mode (`strict: true`, `noUncheckedIndexedAccess: true`) |
| **Styling** | Tailwind CSS + CSS Custom Properties (design tokens) |
| **Fonts** | `next/font/google` — `Great Vibes` & `Alex Brush` (script, vietnamese subset), `Playfair Display` / `Cormorant Garamond` (serif, vietnamese subset), `Plus Jakarta Sans` (sans, vietnamese subset) |
| **Images** | `next/image` với `placeholder="blur"`, `blurDataURL` base64, `sizes` mobile-first, `priority` cho hero/cover |
| **Viewport** | `100dvh` / `100svh` cho full-screen sections, `min-height: 100dvh` |
| **RSC Boundaries** | Chỉ 5 Client Components: `Cover`, `RSVPForm`, `PhotoAlbum`, `MapLocation`, `Header` — đánh dấu `'use client'` ở đầu file |
| **Performance** | `dynamic()` cho heavy client components, `prefetch` links, `scriptStrategy: 'lazyNext'` cho third-party, `content-visibility: auto` cho below-fold |
| **Accessibility** | Semantic HTML, ARIA labels, focus-visible, `prefers-reduced-motion`, color contrast ≥ 4.5:1 |
| **Hydration Safety** | Không dùng `Date.now()`, `Math.random()`, `window`/`navigator` ở RSC; dùng `useEffect` + state cho client-only logic |

---

## 2. Design Tokens (Map → `--ux-*` CSS Variables & Tailwind)

### Colors

| Token | Hex | CSS Var | Tailwind | Usage |
|-------|-----|---------|----------|-------|
| `burgundy` | `#7D1128` | `--ux-burgundy` | `ux-burgundy` | Primary buttons, headings, borders, heart icons |
| `plum` | `#A84A62` | `--ux-plum` | `ux-plum` | Dress code swatches, thin borders, pagination active |
| `cream` | `#F3E2C7` | `--ux-cream` | `ux-cream` | Dress code swatch, lì xì envelope |
| `paper` | `#FFFDFB` | `--ux-paper` | `ux-paper` | Card backgrounds, main content bg |
| `ink` | `#2D2426` | `--ux-ink` | `ux-ink` | Primary text |
| `muted` | `#6E6265` | `--ux-muted` | `ux-muted` | Secondary text, timestamps |
| `blush-bg` | `#F6ECEF` | `--ux-blush-bg` | `ux-blush-bg` | Page background outside card |

### Typography

| Role | Font Family | CSS Var | Tailwind | Weight/Style |
|------|-------------|---------|----------|--------------|
| `script` | `Great Vibes`, `Alex Brush`, cursive | `--ux-font-script` | `font-script` | 400, italic |
| `serif` | `Playfair Display`, `Cormorant Garamond`, serif | `--ux-font-serif` | `font-serif` | 400, 600, 700 |
| `sans` | `Plus Jakarta Sans`, sans-serif | `--ux-font-sans` | `font-sans` | 300, 400, 500, 600, 700 |

### Spacing Scale (Base 4px)

| Step | Value | CSS Var | Tailwind |
|------|-------|---------|----------|
| 1 | 4px | `--ux-space-1` | `ux-1` |
| 2 | 8px | `--ux-space-2` | `ux-2` |
| 3 | 12px | `--ux-space-3` | `ux-3` |
| 4 | 16px | `--ux-space-4` | `ux-4` |
| 5 | 24px | `--ux-space-5` | `ux-5` |
| 6 | 32px | `--ux-space-6` | `ux-6` |
| 8 | 48px | `--ux-space-8` | `ux-8` |
| 10 | 64px | `--ux-space-10` | `ux-10` |
| 12 | 96px | `--ux-space-12` | `ux-12` |

### Motion Tokens

| Token | Value | CSS Var | Usage |
|-------|-------|---------|-------|
| `duration-fast` | `150ms` | `--ux-duration-fast` | Button press, hover |
| `duration-base` | `300ms` | `--ux-duration-base` | Section transitions, modal |
| `duration-slow` | `500ms` | `--ux-duration-slow` | Cover open, page transitions |
| `ease-out-cubic` | `cubic-bezier(0.33, 1, 0.68, 1)` | `--ux-ease-out-cubic` | Default easing |
| `ease-spring` | `cubic-bezier(0.34, 1.56, 0.64, 1)` | `--ux-ease-spring` | Bouncy elements (hearts, ribbons) |

---

## 3. Folder Tree

```
src/
├── app/
│   ├── layout.tsx          # Root layout: fonts, metadata, providers
│   ├── page.tsx            # Compose all sections in order
│   ├── globals.css         # Reset, base, @import variables.css
│   └── favicon.ico
├── components/
│   ├── sections/           # 8 section components (1 per screen)
│   │   ├── Cover.tsx
│   │   ├── CoupleIntro.tsx
│   │   ├── WeddingInfo.tsx
│   │   ├── PhotoAlbum.tsx
│   │   ├── RSVPForm.tsx
│   │   ├── QRGift.tsx
│   │   ├── MapLocation.tsx
│   │   └── ThankYou.tsx
│   ├── ui/                 # Reusable primitives (Lucian style)
│   │   ├── Button.tsx
│   │   ├── Input.tsx
│   │   ├── Textarea.tsx
│   │   ├── Card.tsx
│   │   ├── Modal.tsx
│   │   ├── Toast.tsx
│   │   ├── Ribbon.tsx      # Silk ribbon SVG
│   │   ├── Flower.tsx      # Anemone flower SVG
│   │   ├── Heart.tsx
│   │   ├── Countdown.tsx
│   │   ├── Carousel.tsx
│   │   └── MapEmbed.tsx
│   └── layout/
│       ├── Header.tsx      # Scroll spy, nav dots, music toggle
│       └── Footer.tsx
├── data/
│   └── wedding.ts          # Single source of truth: export weddingData: WeddingData
├── types/
│   └── index.ts            # All TypeScript interfaces (see §4)
├── lib/
│   ├── utils.ts            # cn(), formatDate(), scrollToSection()
│   ├── validation.ts       # Zod schemas for RSVP
│   └── constants.ts        # Static lists (months, lunar calendar helper)
├── hooks/
│   ├── useScrollSpy.ts
│   ├── useCountdown.ts
│   ├── useMediaQuery.ts
│   └── useMusic.ts
└── styles/
    └── variables.css       # :root { --ux-*: ... }
```

---

## 4. TypeScript Interfaces (src/types/index.ts)

```typescript
// Shared primitive types
export interface ParentInfo {
  title: string;           // "Ông Bà" / "Ông" / "Bà"
  fatherName: string;
  motherName: string;
  address: string;
}

export interface TimelineItem {
  time: string;            // "17:30"
  icon: 'ring' | 'champagne' | 'candle' | 'cake' | 'end';
  label: string;           // "Đón khách"
}

export interface BankAccount {
  label: string;           // "Chú rể" / "Cô dâu"
  bankName: string;
  accountNumber: string;
  accountName: string;
  qrImage?: string;        // path to QR image
}

export interface MapVenue {
  name: string;
  address: string;
  googleMapsUrl: string;
  embedUrl?: string;       // iframe embed URL
}

export interface PhotoAlbumItem {
  src: string;
  alt: string;
  blurDataURL: string;
  width: number;
  height: number;
}

export interface WishEntry {
  id: string;
  name: string;
  message: string;
  timestamp: string;       // ISO string
}

// 8 Section Data Types
export interface CoverData {
  coupleNames: string;           // "Minh Hoàng & Mỹ Ngọc"
  weddingDate: string;           // "19 tháng 12, 2026"
  inviteText: string;            // "Thân Mời"
  ctaText: string;               // "Mở thiệp"
  backgroundFlowers: {
    topLeft: string;
    bottomRight: string;
  };
}

export interface CoupleIntroData {
  groom: {
    name: string;                // "MINH HOÀNG"
    fullName: string;            // "Nguyễn Minh Hoàng"
    label: string;               // "TRƯỞNG NAM"
    photo: PhotoAlbumItem;
    rotation: number;            // -4
  };
  bride: {
    name: string;                // "MỸ NGỌC"
    fullName: string;            // "Trần Mỹ Ngọc"
    label: string;               // "ÚT NỮ"
    photo: PhotoAlbumItem;
    rotation: number;            // 3
  };
  ampSymbol: string;             // "&"
  ribbon: string;                // SVG path or component ref
}

export interface WeddingInfoData {
  title: string;                 // "THÔNG TIN LỄ CƯỚI"
  groomParents: ParentInfo;
  brideParents: ParentInfo;
  announcement: string;          // "TRÂN TRỌNG BÁO TIN / LỄ THÀNH HÔN CỦA CON CHÚNG TÔI"
  groomFullName: string;
  groomLabel: string;
  brideFullName: string;
  brideLabel: string;
  ceremonyVenue: string;         // "TƯ GIA"
  ceremonyTime: string;          // "09:30 THỨ BẢY"
  dateNumber: string;            // "19"
  monthYear: string;             // "THÁNG 12 / 2026"
  lunarDate: string;             // "(TỨC NGÀY 11 THÁNG 11 NĂM BÍNH NGỌ)"
}

export interface AlbumData {
  title: string;                 // "ALBUM ẢNH"
  photos: PhotoAlbumItem[];
  receptionTitle: string;        // "THÔNG TIN TIỆC CƯỚI"
  receptionTime: string;         // "18:30 THỨ BẢY"
  receptionDate: string;         // "19 | THÁNG 12 / 2026"
  receptionLunar: string;        // "(TỨC NGÀY 11 THÁNG 11 NĂM BÍNH NGỌ)"
  countdownTarget: string;       // ISO datetime "2026-12-19T18:30:00+07:00"
}

export interface RSVPData {
  title: string;                 // "LỊCH THÁNG, RSVP & BẢN ĐỒ"
  calendarMonth: string;         // "Tháng 12 / 2026"
  calendarYear: number;
  weddingDay: number;            // 19
  addToCalendarLabel: string;    // "Thêm vào lịch"
  confirmButtonText: string;     // "XÁC NHẬN THAM DỰ"
  modalTitle: string;
  modalAttendingLabel: string;   // "Sẽ tham dự"
  modalNotAttendingLabel: string;// "Không thể tham dự"
  guestCountLabel: string;       // "Số người"
  submitLabel: string;           // "GỬI"
}

export interface QRGiftData {
  title: string;                 // "HỘP QUÀ MỪNG"
  envelopeImage: string;
  envelopeAlt: string;
  tapToOpenText: string;         // "Nhấn để mở"
  modalTitle: string;
  groomAccount: BankAccount;
  brideAccount: BankAccount;
  copyButtonText: string;        // "Sao chép"
  copiedText: string;            // "Đã sao chép!"
}

export interface MapLocationData {
  title: string;                 // "TIỆC CƯỚI SẼ TỔ CHỨC TẠI"
  venue: MapVenue;
  openInMapsLabel: string;       // "Mở trong Maps"
}

export interface ThankYouData {
  title: string;                 // "Sổ lưu bút" (handled in separate section)
  message: string;               // "Sự hiện diện của quý khách là niềm vinh hạnh của gia đình chúng tôi!"
  signatures: {
    groom: string;
    bride: string;
  };
  socialLinks?: Array<{
    platform: string;
    url: string;
    icon: string;
  }>;
}

// Aggregate Wedding Data
export interface WeddingData {
  cover: CoverData;
  coupleIntro: CoupleIntroData;
  weddingInfo: WeddingInfoData;
  album: AlbumData;
  rsvp: RSVPData;
  qrGift: QRGiftData;
  mapLocation: MapLocationData;
  thankYou: ThankYouData;
}

// Section Props (for component typing)
export interface SectionProps<T> {
  data: T;
  className?: string;
}
```

---

## 5. Data Flow

```
src/data/wedding.ts (weddingData: WeddingData)
        │
        ▼
src/app/page.tsx (Server Component)
        │
        ├── Cover (Client) ──────────────────► reads weddingData.cover
        ├── CoupleIntro (Server) ───────────► reads weddingData.coupleIntro
        ├── WeddingInfo (Server) ───────────► reads weddingData.weddingInfo
        ├── PhotoAlbum (Client, dynamic) ───► reads weddingData.album
        ├── RSVPForm (Client) ──────────────► reads weddingData.rsvp
        ├── QRGift (Server) ────────────────► reads weddingData.qrGift
        ├── MapLocation (Client, dynamic) ──► reads weddingData.mapLocation
        └── ThankYou (Server) ──────────────► reads weddingData.thankYou
```

**Rules:**
- Mỗi section chỉ `import { weddingData } from '@/data/wedding'` và destructure field cần thiết.
- Không import lẫn nhau giữa các section components.
- `weddingData` là **single source of truth** — mọi thay đổi nội dung chỉ sửa file này.
- Client components nhận data qua props từ `page.tsx` (tránh import trực tiếp `weddingData` ở client để giảm bundle).

---

## 6. Client Boundaries (Explicit List)

| Component | File | Reason |
|-----------|------|--------|
| `Cover` | `src/components/sections/Cover.tsx` | Music autoplay, countdown timer, scroll indicator, Framer Motion animations |
| `PhotoAlbum` | `src/components/sections/PhotoAlbum.tsx` | Carousel (embla/react-swipe), lightbox, touch gestures |
| `RSVPForm` | `src/components/sections/RSVPForm.tsx` | Form state, Zod validation, toast, submit mutation |
| `MapLocation` | `src/components/sections/MapLocation.tsx` | Google Maps iframe, dynamic import, viewport interaction |
| `Header` | `src/components/layout/Header.tsx` | Scroll spy, nav dots, floating music toggle, IntersectionObserver |

**All other components are Server Components by default.**

---

## 7. Lucian UX/UI Element Mapping

| Lucian Element | Our Component | Location |
|----------------|---------------|----------|
| Button (primary, ghost, icon) | `Button.tsx` | `ui/` |
| Input / Textarea | `Input.tsx`, `Textarea.tsx` | `ui/` |
| Card (elevated, outlined) | `Card.tsx` | `ui/` |
| Modal (dialog, sheet) | `Modal.tsx` | `ui/` |
| Toast (success, error, info) | `Toast.tsx` | `ui/` |
| Carousel / Slider | `Carousel.tsx` | `ui/` |
| Scroll Spy / Nav Dots | `Header.tsx` | `layout/` |
| Floating Action Button | Music toggle in `Header.tsx` | `layout/` |
| Ribbon / Divider | `Ribbon.tsx` (SVG) | `ui/` |
| Decorative Flower | `Flower.tsx` (SVG) | `ui/` |

---

## 8. Performance & SEO Checklist

- [ ] `metadata` trong `layout.tsx`: title, description, Open Graph, Twitter Card, canonical
- [ ] `sitemap.ts` và `robots.ts` trong `app/`
- [ ] `next/image` cho tất cả ảnh: `priority` cho cover/hero, `placeholder="blur"`, `sizes="(max-width: 430px) 100vw, 430px"`
- [ ] `preload` fonts via `next/font` (preload: true)
- [ ] `scriptStrategy: 'lazyNext'` cho Google Maps, analytics
- [ ] `content-visibility: auto` cho sections below fold
- [ ] LCP < 2.5s, CLS < 0.1, INP < 200ms trên mobile 3G/4G
- [ ] `prefers-reduced-motion` tắt tất cả animation không cần thiết