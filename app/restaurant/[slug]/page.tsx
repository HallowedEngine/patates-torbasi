'use client';

import { useParams } from 'next/navigation';
import Image from 'next/image';
import { useState, useMemo } from 'react';
import {
  getRestaurantBySlug,
  getMenuItemsByRestaurant,
  getCategoriesByRestaurant,
} from '@/lib/mock-data';
import { useCartStore } from '@/lib/store';
import { Star, Clock, Bike, MapPin, Plus, Minus, ShoppingCart } from 'lucide-react';
import { MenuItem } from '@/types';
import Link from 'next/link';

export default function RestaurantPage() {
  const params = useParams();
  const slug = params.slug as string;

  const restaurant = getRestaurantBySlug(slug);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const { addItem, items, getItemCount } = useCartStore();

  if (!restaurant) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <div className="text-6xl mb-4">😞</div>
        <h1 className="text-2xl font-bold mb-2">Restoran bulunamadı</h1>
        <Link href="/" className="text-[#FF8C42] hover:underline">
          Ana sayfaya dön
        </Link>
      </div>
    );
  }

  const categories = getCategoriesByRestaurant(restaurant.id);
  const allMenuItems = getMenuItemsByRestaurant(restaurant.id);

  const filteredMenuItems = useMemo(() => {
    if (selectedCategory === 'all') return allMenuItems;
    return allMenuItems.filter((item) => item.categoryId === selectedCategory);
  }, [selectedCategory, allMenuItems]);

  const getItemQuantity = (menuItemId: string) => {
    const cartItem = items.find((item) => item.menuItem.id === menuItemId);
    return cartItem?.quantity || 0;
  };

  return (
    <div className="bg-gray-50 min-h-screen pb-24">
      {/* Cover Image */}
      <div className="relative h-64 md:h-80 w-full">
        <Image
          src={restaurant.coverImage || restaurant.image}
          alt={restaurant.name}
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
      </div>

      {/* Restaurant Info */}
      <div className="container mx-auto px-4">
        <div className="bg-white rounded-xl shadow-lg p-6 -mt-16 relative z-10">
          <div className="flex items-start gap-4">
            {restaurant.logo && (
              <div className="relative w-20 h-20 rounded-lg overflow-hidden shadow-md flex-shrink-0">
                <Image
                  src={restaurant.logo}
                  alt={restaurant.name}
                  fill
                  className="object-cover"
                />
              </div>
            )}
            <div className="flex-1">
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                {restaurant.name}
              </h1>
              <p className="text-gray-600 mb-3">{restaurant.description}</p>

              {/* Cuisine tags */}
              <div className="flex flex-wrap gap-2 mb-4">
                {restaurant.cuisine.map((c) => (
                  <span
                    key={c}
                    className="text-xs px-3 py-1 bg-gray-100 text-gray-700 rounded-full"
                  >
                    {c}
                  </span>
                ))}
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                <div className="flex items-center space-x-2">
                  <Star className="w-5 h-5 fill-[#8B4513] text-[#8B4513]" />
                  <div>
                    <div className="font-bold text-gray-900">
                      {restaurant.rating.toFixed(1)}
                    </div>
                    <div className="text-gray-500 text-xs">
                      {restaurant.reviewCount} değerlendirme
                    </div>
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  <Clock className="w-5 h-5 text-gray-600" />
                  <div>
                    <div className="font-bold text-gray-900">
                      {restaurant.deliveryTime}
                    </div>
                    <div className="text-gray-500 text-xs">Teslimat</div>
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  <Bike className="w-5 h-5 text-gray-600" />
                  <div>
                    <div className="font-bold text-gray-900">
                      {restaurant.deliveryFee === 0
                        ? 'Ücretsiz'
                        : `${restaurant.deliveryFee} ₺`}
                    </div>
                    <div className="text-gray-500 text-xs">Teslimat ücreti</div>
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  <MapPin className="w-5 h-5 text-gray-600" />
                  <div>
                    <div className="font-bold text-gray-900">{restaurant.district}</div>
                    <div className="text-gray-500 text-xs">{restaurant.city}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Menu Section */}
        <div className="mt-8 flex gap-8">
          {/* Categories Sidebar */}
          <div className="hidden lg:block w-64 flex-shrink-0">
            <div className="bg-white rounded-lg shadow-sm p-4 sticky top-24">
              <h3 className="font-bold text-gray-900 mb-3">Kategoriler</h3>
              <div className="space-y-2">
                <button
                  onClick={() => setSelectedCategory('all')}
                  className={`w-full text-left px-4 py-2 rounded-lg transition ${
                    selectedCategory === 'all'
                      ? 'bg-[#FF8C42] text-white'
                      : 'hover:bg-gray-100 text-gray-700'
                  }`}
                >
                  Tümü
                </button>
                {categories.map((category) => (
                  <button
                    key={category.id}
                    onClick={() => setSelectedCategory(category.id)}
                    className={`w-full text-left px-4 py-2 rounded-lg transition ${
                      selectedCategory === category.id
                        ? 'bg-[#FF8C42] text-white'
                        : 'hover:bg-gray-100 text-gray-700'
                    }`}
                  >
                    {category.name}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Menu Items */}
          <div className="flex-1">
            {/* Mobile category filter */}
            <div className="lg:hidden mb-4">
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FF8C42]"
              >
                <option value="all">Tüm Kategoriler</option>
                {categories.map((category) => (
                  <option key={category.id} value={category.id}>
                    {category.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-4">
              {filteredMenuItems.length > 0 ? (
                filteredMenuItems.map((item) => (
                  <MenuItemCard
                    key={item.id}
                    item={item}
                    onAddToCart={addItem}
                    quantity={getItemQuantity(item.id)}
                  />
                ))
              ) : (
                <div className="text-center py-16 bg-white rounded-lg">
                  <div className="text-4xl mb-2">🍽️</div>
                  <p className="text-gray-600">Bu kategoride ürün bulunmuyor</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Fixed Cart Button */}
      {getItemCount() > 0 && (
        <Link
          href="/cart"
          className="fixed bottom-6 right-6 bg-[#FF8C42] text-white px-6 py-4 rounded-full shadow-2xl hover:bg-[#E67A2E] transition flex items-center space-x-3 animate-slide-up z-50"
        >
          <ShoppingCart className="w-6 h-6" />
          <span className="font-bold">Sepeti Görüntüle</span>
          <span className="bg-white text-[#FF8C42] px-3 py-1 rounded-full font-bold">
            {getItemCount()}
          </span>
        </Link>
      )}
    </div>
  );
}

interface MenuItemCardProps {
  item: MenuItem;
  onAddToCart: (item: MenuItem) => void;
  quantity: number;
}

function MenuItemCard({ item, onAddToCart, quantity }: MenuItemCardProps) {
  return (
    <div className="bg-white rounded-lg shadow-sm p-4 hover:shadow-md transition">
      <div className="flex gap-4">
        {item.image && (
          <div className="relative w-24 h-24 rounded-lg overflow-hidden flex-shrink-0">
            <Image
              src={item.image}
              alt={item.name}
              fill
              className="object-cover"
            />
          </div>
        )}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <div className="flex-1">
              <h3 className="font-bold text-gray-900 mb-1">{item.name}</h3>
              {item.description && (
                <p className="text-sm text-gray-600 mb-2 line-clamp-2">
                  {item.description}
                </p>
              )}
              <div className="flex items-center gap-2">
                <span className="text-lg font-bold text-[#FF8C42]">
                  {item.price.toFixed(2)} ₺
                </span>
                {item.isPopular && (
                  <span className="text-xs bg-[#8B4513] text-gray-900 px-2 py-1 rounded-full font-semibold">
                    Popüler
                  </span>
                )}
              </div>
            </div>

            <button
              onClick={() => onAddToCart(item)}
              disabled={!item.isAvailable}
              className={`flex items-center justify-center px-4 py-2 rounded-lg font-semibold transition ${
                item.isAvailable
                  ? 'bg-[#FF8C42] text-white hover:bg-[#E67A2E]'
                  : 'bg-gray-200 text-gray-500 cursor-not-allowed'
              }`}
            >
              {item.isAvailable ? (
                <>
                  <Plus className="w-4 h-4 mr-1" />
                  Ekle
                </>
              ) : (
                'Tükendi'
              )}
            </button>
          </div>
          {quantity > 0 && (
            <div className="mt-2 text-sm text-[#FF8C42] font-semibold">
              Sepette: {quantity} adet
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
