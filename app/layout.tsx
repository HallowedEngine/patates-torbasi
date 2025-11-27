import type { Metadata } from 'next';
import './globals.css';
import Header from '@/components/layout/Header';

export const metadata: Metadata = {
  title: 'Patates Torbası - Lezzet Dolu Sipariş',
  description: 'Binlerce restorandan online yemek siparişi verin. Hızlı teslimat, taze lezzetler.',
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
        <footer className="bg-gradient-to-br from-[#8B4513] to-[#654321] text-white py-8 mt-16">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              <div>
                <div className="flex items-center space-x-2 mb-4">
                  <div className="text-3xl">🥔</div>
                  <h3 className="text-xl font-bold text-[#FFA865]">Patates Torbası</h3>
                </div>
                <p className="text-gray-300 text-sm">
                  Türkiye'nin en taze yemek sipariş platformu
                </p>
              </div>
              <div>
                <h4 className="font-semibold mb-3">Hakkımızda</h4>
                <ul className="space-y-2 text-sm text-gray-300">
                  <li className="hover:text-[#FFA865] cursor-pointer transition">Biz Kimiz</li>
                  <li className="hover:text-[#FFA865] cursor-pointer transition">Kariyer</li>
                  <li className="hover:text-[#FFA865] cursor-pointer transition">İletişim</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-3">Yardım</h4>
                <ul className="space-y-2 text-sm text-gray-300">
                  <li className="hover:text-[#FFA865] cursor-pointer transition">SSS</li>
                  <li className="hover:text-[#FFA865] cursor-pointer transition">Gizlilik Politikası</li>
                  <li className="hover:text-[#FFA865] cursor-pointer transition">Kullanım Koşulları</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-3">İş Ortağımız Olun</h4>
                <ul className="space-y-2 text-sm text-gray-300">
                  <li className="hover:text-[#FFA865] cursor-pointer transition">Restoran Kayıt</li>
                  <li className="hover:text-[#FFA865] cursor-pointer transition">Kurye Başvurusu</li>
                </ul>
              </div>
            </div>
            <div className="border-t border-[#A0714A] mt-8 pt-6 text-center text-sm text-gray-300">
              © 2024 Patates Torbası. Tüm hakları saklıdır. 🥔 Made with love & potatoes
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
