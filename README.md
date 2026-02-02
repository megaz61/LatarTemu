# Latar Temu - Website Coffee Shop

Website modern untuk coffee shop "Latar Temu" yang dibangun dengan Next.js 15 dan desain Modern Earthy yang responsif.

## 🌟 Tentang Proyek

Latar Temu adalah website coffee shop yang menampilkan:

- Desain Modern Earthy dengan kontras tinggi
- Fully responsive untuk mobile dan desktop
- Animasi halus dengan Framer Motion
- Menu interaktif dengan kategori
- Integrasi WhatsApp untuk pemesanan

## 🛠️ Teknologi yang Digunakan

- **Framework**: Next.js 15 dengan App Router
- **Styling**: Tailwind CSS
- **Animasi**: Framer Motion
- **Icons**: Lucide React
- **Typography**: Oswald (headings) & JetBrains Mono (body)
- **Deployment**: Vercel (recommended)

## 🎨 Desain System

### Warna (Modern Earthy Theme)

- **Background**: `#FAFAFA` (Neutral Bright White)
- **Text Primary**: `#18181B` (Zinc 950)
- **Text Secondary**: `#52525B` (Zinc 600)
- **Primary Brand**: `#C2410C` (Orange-700/Burnt Terracotta)
- **Secondary Accent**: `#FDBA74` (Orange-300)

### Typography

- **Headings**: Oswald (font-heading)
- **Body Text**: JetBrains Mono (font-body)

## 📁 Struktur Proyek

```
src/
├── app/
│   ├── globals.css          # Global styles dan CSS variables
│   ├── layout.tsx           # Root layout dengan metadata
│   ├── page.tsx             # Homepage
│   └── menu/
│       └── page.tsx         # Menu page dengan kategori
├── components/
│   ├── Navbar.tsx           # Navigation bar
│   ├── Hero.tsx             # Hero section
│   ├── MenuHighlights.tsx   # Menu highlights cards
│   ├── TheSpace.tsx         # About section
│   └── LocationFooter.tsx  # Location info dan footer
└── public/
    ├── cafe.png             # Interior image
    └── menu/                # Menu item images
        ├── kopi.png
        ├── creamy.png
        └── matcha.png
```

## 🚀 Cara Menjalankan Proyek

### Prerequisites

- Node.js 18+
- npm atau yarn

### Instalasi

```bash
# Clone repository
git clone <repository-url>
cd windsurf-project

# Install dependencies
npm install

# Jalankan development server
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000) untuk melihat website.

### Build untuk Production

```bash
# Build project
npm run build

# Jalankan production server
npm start
```

## 📱 Fitur Utama

### 1. Responsive Design

- Mobile-first approach
- Breakpoints: sm (640px), md (768px), lg (1024px)
- Touch-friendly buttons dan navigation

### 2. Komponen

- **Navbar**: Fixed navigation dengan mobile menu
- **Hero**: Headline dengan CTA buttons
- **Menu Highlights**: Grid cards dengan hover effects
- **The Space**: About section dengan image gallery
- **Location Footer**: Map embed dan contact info

### 3. Animasi

- Fade-in effects pada scroll
- Hover animations pada buttons dan cards
- Smooth transitions

### 4. Menu Page

- Tabbed navigation untuk kategori
- Interactive category buttons
- Responsive grid layout
- WhatsApp integration untuk ordering

## 🎯 Best Practices

### SEO

- Metadata lengkap di layout.tsx
- Semantic HTML5 tags
- Alt text untuk images
- Proper heading hierarchy

### Performance

- Next.js Image optimization
- Lazy loading untuk images
- Minimal bundle size
- Optimized animations

### Accessibility

- High contrast colors (WCAG compliant)
- Semantic HTML structure
- Keyboard navigation support
- Screen reader friendly

## 🔧 Konfigurasi

### Environment Variables

```env
# Tidak ada environment variables yang diperlukan untuk development
```

### Tailwind Configuration

Custom colors dan fonts sudah dikonfigurasi di `globals.css`:

- CSS variables untuk colors
- Custom font imports
- Utility classes untuk shadows dan effects

## 📝 Customization

### Mengubah Warna

Edit CSS variables di `src/app/globals.css`:

```css
:root {
  --background: #fafafa;
  --foreground: #18181b;
  --accent: #c2410c;
  /* ... */
}
```

### Mengubah Fonts

Ganti font imports di `src/app/layout.tsx` dan update CSS variables.

### Menambah Menu Items

Edit array `menuItems` di `src/components/MenuHighlights.tsx` dan `src/app/menu/page.tsx`.

## 🚀 Deployment

### Vercel (Recommended)

1. Push ke GitHub repository
2. Connect ke Vercel
3. Auto-deployment akan berjalan

### Manual Build

```bash
npm run build
npm start
```

## 🤝 Kontribusi

1. Fork repository
2. Buat feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push ke branch (`git push origin feature/amazing-feature`)
5. Open Pull Request

## 📄 License

Proyek ini menggunakan MIT License - lihat [LICENSE](LICENSE) file untuk details.

---

Dibuat dengan ❤️ di Malang, Indonesia
