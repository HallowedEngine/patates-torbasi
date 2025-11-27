# 🥔 Patates Torbası - Lezzet Dolu Yemek Sipariş Platformu

**Patates Torbası**, modern web teknolojileri kullanılarak geliştirilmiş, tam özellikli bir yemek sipariş platformudur. Yemeksepeti'ne benzer işlevsellik sunar ancak kendine özgü patates temalı branding'i ile öne çıkar!

![Patates Torbası](https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1200&h=400&fit=crop)

## 🎨 Marka Kimliği

**Patates Torbası** - "Taze Lezzetler, Hemen Kapında!" sloganıyla Türkiye'nin en samimi ve güvenilir yemek sipariş platformu.

### Renk Paleti
- **Primary (Turuncu)**: `#FF8C42` - Patates kabuğu
- **Secondary (Kahverengi)**: `#8B4513` - Toprak
- **Accent (Yeşil)**: `#4CAF50` - Taze
- **Background (Krem)**: `#FFF8F0` - Doğal
- **Foreground**: `#2D1B0E` - Koyu kahve

### Logo & Branding
- 🥔 Patates emoji sembol olarak
- Modern, samimi ve güvenilir
- Doğal ve taze vurgusu

## ✨ Özellikler

### 🏪 Restoran Özellikleri
- **Restoran Listeleme**: Filtrelenebilir ve aranabilir restoran listesi
- **Detaylı Bilgiler**: Rating, teslimat süresi, minimum sipariş tutarı
- **Kategorilere Göre Filtreleme**: Mutfak türü, semt ve diğer kriterlere göre filtreleme
- **Restoran Detay Sayfası**: Menü, kategoriler ve restoran bilgileri

### 🍽️ Menü ve Sipariş
- **Menü Kategorileri**: Organize edilmiş menü kategorileri
- **Ürün Detayları**: Fotoğraf, açıklama, fiyat bilgileri
- **Popüler Ürünler**: Öne çıkan menü öğeleri
- **Stok Durumu**: Mevcut/tükendi gösterimi

### 🛒 Sepet Yönetimi
- **Dinamik Sepet**: Gerçek zamanlı sepet güncellemeleri
- **Miktar Kontrolü**: Ürün miktarını artırma/azaltma
- **Restoran Kısıtlaması**: Aynı anda tek restorandan sipariş
- **Minimum Sipariş Kontrolü**: Otomatik minimum tutar kontrolü
- **LocalStorage Persist**: Sepet verilerinin saklanması

### 📦 Sipariş İşlemleri
- **Teslimat Bilgileri**: Adres ve iletişim bilgileri formu
- **Ödeme Seçenekleri**:
  - Kapıda nakit ödeme
  - Kapıda kredi kartı
  - Online ödeme
- **Sipariş Özeti**: Detaylı tutar gösterimi
- **Sipariş Onayı**: Sipariş numarası ile takip

### 🎨 Kullanıcı Arayüzü
- **Responsive Tasarım**: Mobil, tablet ve desktop uyumlu
- **Patates Temalı UI**: Turuncu-kahverengi renk şeması
- **Smooth Animasyonlar**: Akıcı geçiş efektleri
- **Modern Tasarım**: Glassmorphism ve gradient efektler
- **Özel Hero Section**: Patates emoji animasyonlu

## 🚀 Teknoloji Stack

### Frontend
- **Next.js 16** - React framework (App Router, Turbopack)
- **TypeScript** - Type-safe kod geliştirme
- **Tailwind CSS 4** - Utility-first CSS framework
- **Zustand** - State management (cart)
- **Lucide React** - Modern icon kütüphanesi

### Backend & Database (Hazır)
- **Prisma ORM** - Database schema ve type generation
- **SQLite** - Development database
- **PostgreSQL Ready** - Production schema hazır

### DevOps & Tools
- **ESLint** - Code linting
- **PostCSS** - CSS processing
- **Git** - Version control

## 📦 Kurulum

### Gereksinimler
- Node.js 18.x veya üzeri
- npm veya yarn

### Adımlar

1. **Repository'yi klonlayın**
```bash
git clone <your-repo-url>
cd patates-torbasi
```

2. **Bağımlılıkları yükleyin**
```bash
npm install
```

3. **Environment variables kontrol edin**
```bash
# .env dosyası zaten hazır
cat .env
```

4. **Development server'ı başlatın**
```bash
npm run dev
```

5. **Tarayıcıda açın**
```
http://localhost:3000
```

## 🏗️ Proje Yapısı

```
patates-torbasi/
├── app/                          # Next.js App Router
│   ├── cart/                    # Sepet sayfası
│   ├── checkout/                # Sipariş tamamlama
│   ├── restaurant/[slug]/       # Restoran detay sayfası
│   ├── layout.tsx               # Root layout
│   ├── page.tsx                 # Ana sayfa (Hero + Listing)
│   └── globals.css              # Global stiller (Patates teması)
├── components/                   # React componentleri
│   ├── layout/
│   │   └── Header.tsx           # Header (Patates Torbası logo)
│   ├── restaurant/
│   │   └── RestaurantCard.tsx   # Restoran kartı
│   └── ui/                      # Genel UI componentleri
├── lib/                         # Utility fonksiyonlar
│   ├── store.ts                 # Zustand store (sepet)
│   └── mock-data.ts             # Mock restoran verileri (6 restoran)
├── types/                       # TypeScript type tanımları
│   └── index.ts                 # Tüm type'lar
├── prisma/                      # Database schema
│   └── schema.prisma            # Prisma schema
├── public/                      # Statik dosyalar
├── .env                         # Environment variables
├── next.config.ts               # Next.js konfigürasyonu
├── tailwind.config.ts           # Tailwind konfigürasyonu
├── tsconfig.json                # TypeScript konfigürasyonu
└── package.json                 # Proje bağımlılıkları
```

## 🎯 Sayfa Detayları

### Ana Sayfa (/)
- **Hero Section**: Patates temalı gradient background, animasyonlu emoji'ler
- **Restoran Listesi**: Grid layout, 6 örnek restoran
- **Filtreler**: Mutfak türü (Burger, Pizza, Sushi, etc.) ve semt filtreleme
- **Responsive**: Mobil uyumlu filtre gösterimi

### Restoran Detay (/restaurant/[slug])
- **Kapak Görseli**: Büyük header image
- **Restoran Bilgileri**: Rating, teslimat süresi, adres
- **Kategorili Menü**: Sidebar navigasyon (desktop) veya dropdown (mobile)
- **Ürün Kartları**: Görsel, açıklama, fiyat, "Sepete Ekle" butonu
- **Sticky Cart Button**: Sepet dolduğunda görünen floating button

### Sepet (/cart)
- **Sepet Listesi**: Ürün görselleri, miktar kontrolü
- **Restoran Bilgisi**: Hangi restorandan sipariş verildiği
- **Fiyat Hesaplama**: Ara toplam, teslimat ücreti, genel toplam
- **Minimum Sipariş Kontrolü**: Otomatik doğrulama
- **Sepeti Temizle**: Confirmation dialog ile

### Checkout (/checkout)
- **Kişisel Bilgiler**: Ad, telefon, adres formu
- **Sipariş Notu**: Opsiyonel not alanı
- **Ödeme Yöntemi**: Radio button ile seçim (Nakit/Kart/Online)
- **Sipariş Özeti**: Sidebar'da özet bilgi
- **Form Validasyonu**: Required field kontrolü
- **Sipariş Onayı**: Success mesajı ve sipariş numarası

## 🎨 Tasarım Felsefesi

**Patates Torbası**, doğal, samimi ve güvenilir bir marka kimliği sunar:

1. **Renk Seçimi**: Patates kabuğundan esinlenilen turuncu tonları, toprak rengini çağrıştıran kahverengi
2. **Typography**: Modern, okunabilir system font stack
3. **Spacing**: Geniş, havadar layout
4. **Animasyonlar**: Dikkat dağıtmayan, smooth geçişler
5. **Iconography**: Lucide React ile minimal, net ikonlar
6. **Branding**: 🥔 emoji sembol olarak, her yerde tutarlı kullanım

## 📱 Responsive Tasarım

**Mobile First** yaklaşımı ile tasarlandı:

- **Mobile (< 640px)**: Stack layout, drawer menüler, simplified UI
- **Tablet (640px - 1024px)**: 2-column grid, adaptive spacing
- **Desktop (> 1024px)**: 3-column grid, sidebar navigasyon, full features

## 🔧 Geliştirme Komutları

```bash
# Development server (Turbopack ile hızlı)
npm run dev

# Production build
npm run build

# Production server
npm start

# Linting
npm run lint

# Type checking
npx tsc --noEmit
```

## 🚀 Production Deployment

### Vercel (Önerilen)
```bash
npm i -g vercel
vercel
```

### Diğer Platformlar
- **Netlify**: Otomatik deploy
- **Railway**: Full-stack deploy
- **DigitalOcean**: VPS deployment
- **AWS Amplify**: Managed hosting

## 🔐 Environment Variables

```env
DATABASE_URL="file:./dev.db"
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="patates-torbasi-secret-key-2024"
NEXT_PUBLIC_APP_NAME="Patates Torbası"
NEXT_PUBLIC_APP_URL="http://localhost:3000"
NEXT_PUBLIC_BRAND_SLOGAN="Lezzet Dolu"
```

## 📊 Veri Modeli

Prisma schema ile tanımlanmış ilişkisel database:

### Temel Modeller
- **User**: Kullanıcı bilgileri ve rolleri
- **Restaurant**: Restoran detayları, rating, teslimat bilgileri
- **MenuItem**: Menü ürünleri, fiyat, kategori
- **Category**: Menü kategorileri
- **Order**: Sipariş detayları, durum, ödeme
- **OrderItem**: Sipariş kalemleri
- **Review**: Restoran yorumları ve puanlar
- **Favorite**: Favori restoranlar

## 🎯 Gelecek Geliştirmeler

### Fase 1 - Kullanıcı Özellikleri
- [ ] NextAuth.js ile kullanıcı girişi
- [ ] Profil yönetimi
- [ ] Sipariş geçmişi
- [ ] Favori restoranlar
- [ ] Adres defteri

### Fase 2 - Restoran Özellikleri
- [ ] Restoran admin paneli
- [ ] Sipariş yönetimi dashboard
- [ ] Menü CRUD işlemleri
- [ ] İstatistikler ve raporlar

### Fase 3 - Ödeme & Entegrasyonlar
- [ ] Stripe entegrasyonu
- [ ] İyzico entegrasyonu
- [ ] Email bildirimleri (Resend)
- [ ] SMS bildirimleri

### Fase 4 - İleri Özellikler
- [ ] Gerçek zamanlı sipariş takibi (WebSocket)
- [ ] Google Maps entegrasyonu
- [ ] PWA support
- [ ] Dark mode
- [ ] Çoklu dil desteği
- [ ] Kupon ve indirim sistemi
- [ ] Puan sistemi

## 🤝 Katkıda Bulunma

1. Fork yapın
2. Feature branch oluşturun (`git checkout -b feature/amazing-feature`)
3. Commit yapın (`git commit -m 'feat: Add amazing feature'`)
4. Push yapın (`git push origin feature/amazing-feature`)
5. Pull Request açın

## 📝 Commit Mesaj Formatı

```
feat: Yeni özellik ekleme
fix: Bug düzeltme
docs: Dokümantasyon güncelleme
style: Stil değişiklikleri (format, noktalama)
refactor: Code refactoring
test: Test ekleme/güncelleme
chore: Build process, dependencies
```

## 📄 License

Bu proje eğitim amaçlıdır. MIT License altında lisanslanmıştır.

## 📞 İletişim & Destek

- **GitHub Issues**: Bug report ve feature request için
- **Discussions**: Genel sorular ve tartışmalar için

## 🙏 Teşekkürler

Bu proje aşağıdaki harika teknolojiler kullanılarak geliştirilmiştir:

- [Next.js](https://nextjs.org/) - React Framework
- [Tailwind CSS](https://tailwindcss.com/) - CSS Framework
- [Zustand](https://github.com/pmndrs/zustand) - State Management
- [Prisma](https://www.prisma.io/) - ORM
- [Lucide Icons](https://lucide.dev/) - Icon Library
- [Unsplash](https://unsplash.com/) - Fotoğraf Kaynağı

---

<div align="center">

### 🥔 Patates Torbası - Lezzet Dolu

**Made with ❤️ and 🥔 in Turkey**

⭐ Bu projeyi beğendiyseniz yıldız vermeyi unutmayın!

[Demo](http://localhost:3000) · [Dokümantasyon](#) · [Bug Bildirin](../../issues)

</div>
