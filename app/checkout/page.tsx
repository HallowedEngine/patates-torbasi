'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useCartStore } from '@/lib/store';
import { mockRestaurants } from '@/lib/mock-data';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, CreditCard, Wallet, MapPin, Phone, User } from 'lucide-react';

export default function CheckoutPage() {
  const router = useRouter();
  const {
    items,
    restaurantId,
    getSubtotal,
    clearCart,
  } = useCartStore();

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    address: '',
    note: '',
    paymentMethod: 'CASH' as 'CASH' | 'CREDIT_CARD' | 'ONLINE',
  });

  const [loading, setLoading] = useState(false);

  const restaurant = mockRestaurants.find((r) => r.id === restaurantId);

  if (items.length === 0) {
    router.push('/cart');
    return null;
  }

  const subtotal = getSubtotal();
  const deliveryFee = restaurant?.deliveryFee || 0;
  const total = subtotal + deliveryFee;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Simulate order placement
    setTimeout(() => {
      alert('🎉 Siparişiniz başarıyla alındı!\n\nSipariş takip numaranız: #' + Math.floor(Math.random() * 100000));
      clearCart();
      router.push('/');
    }, 1500);
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  return (
    <div className="bg-gray-50 min-h-screen py-8">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="mb-6">
            <Link
              href="/cart"
              className="inline-flex items-center text-gray-600 hover:text-gray-900 mb-4"
            >
              <ArrowLeft className="w-5 h-5 mr-2" />
              Sepete Dön
            </Link>
            <h1 className="text-3xl font-bold text-gray-900">Sipariş Tamamla</h1>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="grid lg:grid-cols-3 gap-6">
              {/* Checkout Form */}
              <div className="lg:col-span-2 space-y-6">
                {/* Restaurant Info */}
                {restaurant && (
                  <div className="bg-white rounded-lg shadow-sm p-4 flex items-center gap-4">
                    <div className="relative w-16 h-16 rounded-lg overflow-hidden">
                      <Image
                        src={restaurant.image}
                        alt={restaurant.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <h2 className="font-bold text-gray-900">{restaurant.name}</h2>
                      <p className="text-sm text-gray-600">
                        Tahmini teslimat: {restaurant.deliveryTime}
                      </p>
                    </div>
                  </div>
                )}

                {/* Delivery Information */}
                <div className="bg-white rounded-lg shadow-sm p-6">
                  <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                    <MapPin className="w-5 h-5 mr-2 text-[#FF8C42]" />
                    Teslimat Bilgileri
                  </h2>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Ad Soyad
                      </label>
                      <div className="relative">
                        <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleInputChange}
                          required
                          className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FF8C42] focus:border-transparent"
                          placeholder="Adınız ve soyadınız"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Telefon
                      </label>
                      <div className="relative">
                        <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleInputChange}
                          required
                          className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FF8C42] focus:border-transparent"
                          placeholder="0555 555 5555"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Teslimat Adresi
                      </label>
                      <textarea
                        name="address"
                        value={formData.address}
                        onChange={handleInputChange}
                        required
                        rows={3}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FF8C42] focus:border-transparent resize-none"
                        placeholder="Mahalle, sokak, bina no, daire no"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Sipariş Notu (Opsiyonel)
                      </label>
                      <textarea
                        name="note"
                        value={formData.note}
                        onChange={handleInputChange}
                        rows={2}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FF8C42] focus:border-transparent resize-none"
                        placeholder="Ekstra ketçap, kapıda bekleyeceğim vs."
                      />
                    </div>
                  </div>
                </div>

                {/* Payment Method */}
                <div className="bg-white rounded-lg shadow-sm p-6">
                  <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                    <Wallet className="w-5 h-5 mr-2 text-[#FF8C42]" />
                    Ödeme Yöntemi
                  </h2>

                  <div className="space-y-3">
                    <label className="flex items-center p-4 border-2 border-gray-300 rounded-lg cursor-pointer hover:border-[#FF8C42] transition has-[:checked]:border-[#FF8C42] has-[:checked]:bg-red-50">
                      <input
                        type="radio"
                        name="paymentMethod"
                        value="CASH"
                        checked={formData.paymentMethod === 'CASH'}
                        onChange={handleInputChange}
                        className="w-5 h-5 text-[#FF8C42]"
                      />
                      <div className="ml-3 flex-1">
                        <div className="font-semibold text-gray-900">Kapıda Nakit</div>
                        <div className="text-sm text-gray-600">
                          Kurye ödeme alacak
                        </div>
                      </div>
                      <Wallet className="w-6 h-6 text-gray-400" />
                    </label>

                    <label className="flex items-center p-4 border-2 border-gray-300 rounded-lg cursor-pointer hover:border-[#FF8C42] transition has-[:checked]:border-[#FF8C42] has-[:checked]:bg-red-50">
                      <input
                        type="radio"
                        name="paymentMethod"
                        value="CREDIT_CARD"
                        checked={formData.paymentMethod === 'CREDIT_CARD'}
                        onChange={handleInputChange}
                        className="w-5 h-5 text-[#FF8C42]"
                      />
                      <div className="ml-3 flex-1">
                        <div className="font-semibold text-gray-900">
                          Kapıda Kredi Kartı
                        </div>
                        <div className="text-sm text-gray-600">
                          Kuryeye kartla ödeme
                        </div>
                      </div>
                      <CreditCard className="w-6 h-6 text-gray-400" />
                    </label>

                    <label className="flex items-center p-4 border-2 border-gray-300 rounded-lg cursor-pointer hover:border-[#FF8C42] transition has-[:checked]:border-[#FF8C42] has-[:checked]:bg-red-50">
                      <input
                        type="radio"
                        name="paymentMethod"
                        value="ONLINE"
                        checked={formData.paymentMethod === 'ONLINE'}
                        onChange={handleInputChange}
                        className="w-5 h-5 text-[#FF8C42]"
                      />
                      <div className="ml-3 flex-1">
                        <div className="font-semibold text-gray-900">
                          Online Ödeme
                        </div>
                        <div className="text-sm text-gray-600">
                          Kredi kartı ile şimdi öde
                        </div>
                      </div>
                      <CreditCard className="w-6 h-6 text-gray-400" />
                    </label>
                  </div>
                </div>
              </div>

              {/* Order Summary */}
              <div className="lg:col-span-1">
                <div className="bg-white rounded-lg shadow-sm p-6 sticky top-24">
                  <h2 className="text-xl font-bold text-gray-900 mb-4">
                    Sipariş Özeti
                  </h2>

                  {/* Items */}
                  <div className="space-y-2 mb-4 max-h-48 overflow-y-auto">
                    {items.map((item) => (
                      <div
                        key={item.menuItem.id}
                        className="flex justify-between text-sm"
                      >
                        <span className="text-gray-600">
                          {item.quantity}x {item.menuItem.name}
                        </span>
                        <span className="font-semibold text-gray-900">
                          {(item.menuItem.price * item.quantity).toFixed(2)} ₺
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="border-t pt-4 space-y-3 mb-6">
                    <div className="flex justify-between text-gray-600">
                      <span>Ara Toplam</span>
                      <span className="font-semibold">{subtotal.toFixed(2)} ₺</span>
                    </div>
                    <div className="flex justify-between text-gray-600">
                      <span>Teslimat Ücreti</span>
                      <span className="font-semibold">
                        {deliveryFee === 0
                          ? 'Ücretsiz'
                          : `${deliveryFee.toFixed(2)} ₺`}
                      </span>
                    </div>
                    <div className="border-t pt-3 flex justify-between text-lg font-bold text-gray-900">
                      <span>Toplam</span>
                      <span className="text-[#FF8C42]">{total.toFixed(2)} ₺</span>
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-[#FF8C42] text-white px-6 py-4 rounded-lg hover:bg-[#E67A2E] transition font-bold disabled:bg-gray-300 disabled:cursor-not-allowed"
                  >
                    {loading ? 'İşleniyor...' : 'Siparişi Onayla'}
                  </button>

                  <p className="text-xs text-center text-gray-500 mt-4">
                    Siparişi onaylayarak{' '}
                    <a href="#" className="text-[#FF8C42] hover:underline">
                      kullanım koşullarını
                    </a>{' '}
                    kabul etmiş olursunuz.
                  </p>
                </div>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
