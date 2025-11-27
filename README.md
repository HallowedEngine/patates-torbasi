# 🍕 Yemeksepeti Clone

Yemeksepeti'nin (Türkiye'nin önde gelen yemek sipariş platformu) tam özellikli bir klonudur. Modern web teknolojileri kullanılarak geliştirilmiştir.

![Yemeksepeti Clone](https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1200&h=400&fit=crop)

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
- **Sipariş Takibi**: Sipariş numarası ile takip

### 🎨 Kullanıcı Arayüzü
- **Responsive Tasarım**: Mobil, tablet ve desktop uyumlu
- **Modern UI/UX**: Yemeksepeti'nin orijinal tasarımına benzer
- **Smooth Animasyonlar**: Akıcı geçiş efektleri
- **Loading States**: Kullanıcı dostu yükleme göstergeleri
- **Toast Notifications**: Bildirim mesajları

## 🚀 Teknoloji Stack

### Frontend
- **Next.js 14+** - React framework (App Router)
- **TypeScript** - Type-safe kod geliştirme
- **Tailwind CSS** - Utility-first CSS framework
- **Zustand** - State management
- **Lucide React** - Modern icon kütüphanesi

### Backend & Database (Hazır)
- **Prisma ORM** - Database schema ve type generation
- **SQLite** - Development database
- **PostgreSQL** - Production ready schema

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
git clone https://github.com/yourusername/patates-torbasi.git
cd patates-torbasi
```

2. **Bağımlılıkları yükleyin**
```bash
npm install
```

3. **Environment variables ayarlayın**
```bash
# .env dosyası zaten hazır
# İsterseniz değerleri güncelleyebilirsiniz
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
│   ├── page.tsx                 # Ana sayfa
│   └── globals.css              # Global stiller
├── components/                   # React componentleri
│   ├── layout/
│   │   └── Header.tsx           # Header/Navbar
│   ├── restaurant/
│   │   └── RestaurantCard.tsx   # Restoran kartı
│   ├── cart/                    # Sepet componentleri
│   └── ui/                      # Genel UI componentleri
├── lib/                         # Utility fonksiyonlar
│   ├── store.ts                 # Zustand store (sepet)
│   └── mock-data.ts             # Mock restoran verileri
├── types/                       # TypeScript type tanımları
│   └── index.ts                 # Tüm type'lar
├── prisma/                      # Database schema
│   └── schema.prisma            # Prisma schema
├── public/                      # Statik dosyalar
│   └── images/                  # Görseller
├── .env                         # Environment variables
├── next.config.ts               # Next.js konfigürasyonu
├── tailwind.config.ts           # Tailwind konfigürasyonu
├── tsconfig.json                # TypeScript konfigürasyonu
└── package.json                 # Proje bağımlılıkları
```

## 🎯 Özellik Detayları

### Ana Sayfa (/)
- Tüm restoranların listelenmesi
- Mutfak türüne göre filtreleme (Burger, Pizza, Sushi, vs.)
- Semte göre filtreleme
- Arama fonksiyonu
- Rating ve teslimat bilgileri
- Hero section

### Restoran Detay (/restaurant/[slug])
- Restoran bilgileri ve istatistikleri
- Kategorilere ayrılmış menü
- Ürün detayları ve fotoğrafları
- Sepete ekleme fonksiyonu
- Dinamik kategori filtresi
- Sticky sepet butonu

### Sepet (/cart)
- Sepetteki ürünlerin listesi
- Miktar güncelleme (+/-)
- Ürün silme
- Ara toplam ve toplam hesaplama
- Teslimat ücreti gösterimi
- Minimum sipariş kontrolü
- Sepeti temizleme

### Checkout (/checkout)
- Teslimat bilgileri formu (Ad, telefon, adres)
- Sipariş notu
- Ödeme yöntemi seçimi
- Sipariş özeti
- Form validasyonu
- Sipariş tamamlama

## 🎨 Tasarım

Yemeksepeti'nin orijinal tasarımına sadık kalınarak oluşturulmuştur:

- **Renk Paleti**:
  - Primary: `#ff0000` (Kırmızı)
  - Secondary: `#ffd500` (Sarı)
  - Background: `#f8f9fa`
  - Text: `#1a1a1a`

- **Typography**: System font stack (San Francisco, Segoe UI, Roboto)
- **Spacing**: Tailwind'in spacing scale'i
- **Border Radius**: Rounded-lg (8px) - modern ve yumuşak köşeler

## 📱 Responsive Tasarım

- **Mobile First**: Önce mobil için tasarlandı
- **Breakpoints**:
  - `sm`: 640px (Tablets)
  - `md`: 768px (Small laptops)
  - `lg`: 1024px (Desktops)
  - `xl`: 1280px (Large screens)

## 🔧 Geliştirme Komutları

```bash
# Development server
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
# Vercel CLI ile deploy
npm i -g vercel
vercel
```

### Diğer Platformlar
- Netlify
- Railway
- DigitalOcean
- AWS Amplify

## 🔐 Environment Variables

```env
# Database (Gelecek geliştirmeler için)
DATABASE_URL="file:./dev.db"

# NextAuth (Kullanıcı girişi için)
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-secret-key"

# App
NEXT_PUBLIC_APP_NAME="Yemeksepeti Clone"
NEXT_PUBLIC_APP_URL="http://localhost:3000"
```

## 📊 Veri Modeli

### Restaurant
- id, name, slug, description
- image, coverImage, logo
- address, phone, email
- cuisine (array)
- rating, reviewCount
- deliveryTime, minimumOrder, deliveryFee
- isOpen, district, city

### MenuItem
- id, name, description, price
- image, isAvailable, isPopular
- restaurantId, categoryId

### Category
- id, name, description
- restaurantId, sortOrder

### Order
- id, orderNumber, status
- userId, restaurantId
- subtotal, deliveryFee, total
- deliveryAddress, deliveryPhone
- paymentMethod, isPaid
- items (OrderItem[])

## 🎯 Gelecek Geliştirmeler

- [ ] Kullanıcı girişi ve kaydı (NextAuth.js)
- [ ] Gerçek database entegrasyonu (PostgreSQL)
- [ ] Admin paneli (restoran yönetimi)
- [ ] Restoran dashboard (sipariş yönetimi)
- [ ] Gerçek zamanlı sipariş takibi
- [ ] Yorum ve değerlendirme sistemi
- [ ] Favori restoranlar
- [ ] Sipariş geçmişi
- [ ] Kupon ve indirim sistemi
- [ ] Ödeme gateway entegrasyonu (Stripe, PayPal)
- [ ] Email bildirimleri
- [ ] Push notifications
- [ ] PWA support
- [ ] Google Maps entegrasyonu
- [ ] Çoklu dil desteği
- [ ] Dark mode
- [ ] SEO optimizasyonu

## 🤝 Katkıda Bulunma

1. Fork yapın
2. Feature branch oluşturun (`git checkout -b feature/amazing-feature`)
3. Commit yapın (`git commit -m 'feat: Add amazing feature'`)
4. Push yapın (`git push origin feature/amazing-feature`)
5. Pull Request açın

## 📝 License

Bu proje eğitim amaçlıdır. Ticari kullanım için izin gereklidir.

## 📞 İletişim

- **Developer**: Your Name
- **Email**: your.email@example.com
- **GitHub**: [@yourusername](https://github.com/yourusername)

## 🙏 Teşekkürler

- [Next.js](https://nextjs.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Zustand](https://github.com/pmndrs/zustand)
- [Lucide Icons](https://lucide.dev/)
- [Unsplash](https://unsplash.com/) - Görsel kaynağı

---

⭐ Bu projeyi beğendiyseniz yıldız vermeyi unutmayın!

**Made with ❤️ and ☕**
