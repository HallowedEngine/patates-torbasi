'use client';

import Link from 'next/link';
import { ShoppingCart, User, Search, MapPin } from 'lucide-react';
import { useCartStore } from '@/lib/store';
import { useEffect, useState } from 'react';

export default function Header() {
  const [itemCount, setItemCount] = useState(0);
  const getItemCount = useCartStore((state) => state.getItemCount);

  // Only access cart on client side after hydration
  useEffect(() => {
    setItemCount(getItemCount());
  }, [getItemCount]);

  // Subscribe to cart changes
  useEffect(() => {
    const unsubscribe = useCartStore.subscribe((state) => {
      setItemCount(state.getItemCount());
    });
    return unsubscribe;
  }, []);

  return (
    <header className="sticky top-0 z-50 bg-white shadow-md">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="text-2xl font-bold text-[#ff0000]">
              Yemeksepeti
            </div>
          </Link>

          {/* Search and Location */}
          <div className="hidden md:flex items-center space-x-4 flex-1 max-w-2xl mx-8">
            <div className="flex items-center space-x-2 text-gray-600">
              <MapPin className="w-5 h-5" />
              <span className="text-sm font-medium">İstanbul</span>
            </div>
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Restoran veya yemek ara..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#ff0000] focus:border-transparent"
              />
            </div>
          </div>

          {/* Right side actions */}
          <div className="flex items-center space-x-4">
            <button className="hidden md:flex items-center space-x-2 px-4 py-2 text-gray-700 hover:text-[#ff0000] transition">
              <User className="w-5 h-5" />
              <span className="text-sm font-medium">Giriş Yap</span>
            </button>

            <Link
              href="/cart"
              className="relative flex items-center space-x-2 px-4 py-2 bg-[#ff0000] text-white rounded-lg hover:bg-[#cc0000] transition"
            >
              <ShoppingCart className="w-5 h-5" />
              <span className="text-sm font-medium hidden sm:inline">Sepet</span>
              {itemCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-[#ffd500] text-[#ff0000] font-bold text-xs w-6 h-6 rounded-full flex items-center justify-center">
                  {itemCount}
                </span>
              )}
            </Link>
          </div>
        </div>

        {/* Mobile search */}
        <div className="md:hidden pb-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Restoran veya yemek ara..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#ff0000] focus:border-transparent"
            />
          </div>
        </div>
      </div>
    </header>
  );
}
