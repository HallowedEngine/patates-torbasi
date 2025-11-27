import type { Metadata } from 'next';
import './globals.css';
import Header from '@/components/layout/Header';

export const metadata: Metadata = {
  title: 'Yemeksepeti Clone - Türkiye\'nin En İyi Yemek Sipariş Platformu',
  description: 'Binlerce restorandan online yemek siparişi verin. Hızlı teslimat, bol çeşit.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr">
      <body>
        <Header />
        <main className="min-h-screen">
          {children}
        </main>
        <footer className="bg-gray-900 text-white py-8 mt-16">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              <div>
                <h3 className="text-xl font-bold text-[#ff0000] mb-4">Yemeksepeti</h3>
                <p className="text-gray-400 text-sm">
                  Türkiye'nin en sevilen yemek sipariş platformu
                </p>
              </div>
              <div>
                <h4 className="font-semibold mb-3">Hakkımızda</h4>
                <ul className="space-y-2 text-sm text-gray-400">
                  <li>Biz Kimiz</li>
                  <li>Kariyer</li>
                  <li>İletişim</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-3">Yardım</h4>
                <ul className="space-y-2 text-sm text-gray-400">
                  <li>SSS</li>
                  <li>Gizlilik Politikası</li>
                  <li>Kullanım Koşulları</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-3">İş Ortağımız Olun</h4>
                <ul className="space-y-2 text-sm text-gray-400">
                  <li>Restoran Kayıt</li>
                  <li>Kurye Başvurusu</li>
                </ul>
              </div>
            </div>
            <div className="border-t border-gray-800 mt-8 pt-6 text-center text-sm text-gray-400">
              © 2024 Yemeksepeti Clone. Tüm hakları saklıdır.
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
