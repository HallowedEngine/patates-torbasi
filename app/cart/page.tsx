'use client';

import { useCartStore } from '@/lib/store';
import { mockRestaurants } from '@/lib/mock-data';
import Image from 'next/image';
import Link from 'next/link';
import { Plus, Minus, Trash2, ShoppingBag, ArrowLeft } from 'lucide-react';

export default function CartPage() {
  const {
    items,
    restaurantId,
    updateQuantity,
    removeItem,
    getSubtotal,
    clearCart,
  } = useCartStore();

  const restaurant = mockRestaurants.find((r) => r.id === restaurantId);

  if (items.length === 0) {
    return (
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-md mx-auto text-center">
          <div className="text-8xl mb-6">🛒</div>
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            Sepetiniz Boş
          </h1>
          <p className="text-gray-600 mb-8">
            Lezzetli yemekleri keşfetmek için restoranları inceleyin
          </p>
          <Link
            href="/"
            className="inline-flex items-center space-x-2 bg-[#ff0000] text-white px-6 py-3 rounded-lg hover:bg-[#cc0000] transition font-semibold"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Restoranları Keşfet</span>
          </Link>
        </div>
      </div>
    );
  }

  const subtotal = getSubtotal();
  const deliveryFee = restaurant?.deliveryFee || 0;
  const total = subtotal + deliveryFee;

  const canCheckout = restaurant && subtotal >= restaurant.minimumOrder;

  return (
    <div className="bg-gray-50 min-h-screen py-8">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="mb-6">
            <Link
              href="/"
              className="inline-flex items-center text-gray-600 hover:text-gray-900 mb-4"
            >
              <ArrowLeft className="w-5 h-5 mr-2" />
              Alışverişe Devam Et
            </Link>
            <h1 className="text-3xl font-bold text-gray-900">Sepetim</h1>
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">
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
                    <p className="text-sm text-gray-600">{restaurant.district}</p>
                  </div>
                </div>
              )}

              {/* Cart Items List */}
              <div className="bg-white rounded-lg shadow-sm divide-y">
                {items.map((item) => (
                  <div key={item.menuItem.id} className="p-4">
                    <div className="flex gap-4">
                      {item.menuItem.image && (
                        <div className="relative w-20 h-20 rounded-lg overflow-hidden flex-shrink-0">
                          <Image
                            src={item.menuItem.image}
                            alt={item.menuItem.name}
                            fill
                            className="object-cover"
                          />
                        </div>
                      )}
                      <div className="flex-1 min-w-0">
                        <h3 className="font-bold text-gray-900 mb-1">
                          {item.menuItem.name}
                        </h3>
                        {item.menuItem.description && (
                          <p className="text-sm text-gray-600 mb-2 line-clamp-1">
                            {item.menuItem.description}
                          </p>
                        )}
                        <div className="flex items-center justify-between">
                          <span className="text-lg font-bold text-[#ff0000]">
                            {(item.menuItem.price * item.quantity).toFixed(2)} ₺
                          </span>

                          {/* Quantity Controls */}
                          <div className="flex items-center gap-3">
                            <div className="flex items-center gap-2 bg-gray-100 rounded-lg">
                              <button
                                onClick={() =>
                                  updateQuantity(item.menuItem.id, item.quantity - 1)
                                }
                                className="p-2 hover:bg-gray-200 rounded-lg transition"
                              >
                                <Minus className="w-4 h-4" />
                              </button>
                              <span className="font-semibold w-8 text-center">
                                {item.quantity}
                              </span>
                              <button
                                onClick={() =>
                                  updateQuantity(item.menuItem.id, item.quantity + 1)
                                }
                                className="p-2 hover:bg-gray-200 rounded-lg transition"
                              >
                                <Plus className="w-4 h-4" />
                              </button>
                            </div>

                            <button
                              onClick={() => removeItem(item.menuItem.id)}
                              className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition"
                            >
                              <Trash2 className="w-5 h-5" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Clear Cart Button */}
              <button
                onClick={() => {
                  if (confirm('Sepeti temizlemek istediğinize emin misiniz?')) {
                    clearCart();
                  }
                }}
                className="w-full bg-white text-red-500 border border-red-500 px-4 py-3 rounded-lg hover:bg-red-50 transition font-semibold"
              >
                Sepeti Temizle
              </button>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-lg shadow-sm p-6 sticky top-24">
                <h2 className="text-xl font-bold text-gray-900 mb-4">
                  Sipariş Özeti
                </h2>

                <div className="space-y-3 mb-4">
                  <div className="flex justify-between text-gray-600">
                    <span>Ara Toplam</span>
                    <span className="font-semibold">{subtotal.toFixed(2)} ₺</span>
                  </div>
                  <div className="flex justify-between text-gray-600">
                    <span>Teslimat Ücreti</span>
                    <span className="font-semibold">
                      {deliveryFee === 0 ? 'Ücretsiz' : `${deliveryFee.toFixed(2)} ₺`}
                    </span>
                  </div>
                  <div className="border-t pt-3 flex justify-between text-lg font-bold text-gray-900">
                    <span>Toplam</span>
                    <span className="text-[#ff0000]">{total.toFixed(2)} ₺</span>
                  </div>
                </div>

                {restaurant && subtotal < restaurant.minimumOrder && (
                  <div className="mb-4 p-3 bg-yellow-50 border border-yellow-200 rounded-lg text-sm text-yellow-800">
                    Minimum sepet tutarı: {restaurant.minimumOrder} ₺
                    <br />
                    Kalan: {(restaurant.minimumOrder - subtotal).toFixed(2)} ₺
                  </div>
                )}

                <Link
                  href="/checkout"
                  className={`w-full flex items-center justify-center space-x-2 px-6 py-4 rounded-lg font-bold transition ${
                    canCheckout
                      ? 'bg-[#ff0000] text-white hover:bg-[#cc0000]'
                      : 'bg-gray-300 text-gray-500 cursor-not-allowed pointer-events-none'
                  }`}
                >
                  <ShoppingBag className="w-5 h-5" />
                  <span>Siparişi Tamamla</span>
                </Link>

                {!canCheckout && (
                  <p className="text-xs text-center text-gray-500 mt-2">
                    Sipariş vermek için minimum tutarı tamamlayın
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
