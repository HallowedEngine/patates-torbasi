import Link from 'next/link';
import Image from 'next/image';
import { Restaurant } from '@/types';
import { Star, Clock, Bike } from 'lucide-react';

interface RestaurantCardProps {
  restaurant: Restaurant;
}

export default function RestaurantCard({ restaurant }: RestaurantCardProps) {
  return (
    <Link href={`/restaurant/${restaurant.slug}`}>
      <div className="bg-white rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden cursor-pointer group">
        {/* Image */}
        <div className="relative h-48 overflow-hidden">
          <Image
            src={restaurant.image}
            alt={restaurant.name}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          {!restaurant.isOpen && (
            <div className="absolute inset-0 bg-black bg-opacity-60 flex items-center justify-center">
              <span className="text-white font-bold text-lg">Şu anda kapalı</span>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-4">
          <h3 className="text-lg font-bold text-gray-900 mb-1 truncate">
            {restaurant.name}
          </h3>

          <p className="text-sm text-gray-600 mb-3 line-clamp-2">
            {restaurant.description}
          </p>

          {/* Cuisine tags */}
          <div className="flex flex-wrap gap-2 mb-3">
            {restaurant.cuisine.slice(0, 3).map((c) => (
              <span
                key={c}
                className="text-xs px-2 py-1 bg-gray-100 text-gray-700 rounded-full"
              >
                {c}
              </span>
            ))}
          </div>

          {/* Rating and delivery info */}
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center space-x-3">
              <div className="flex items-center space-x-1">
                <Star className="w-4 h-4 fill-[#8B4513] text-[#8B4513]" />
                <span className="font-semibold text-gray-900">
                  {restaurant.rating.toFixed(1)}
                </span>
                <span className="text-gray-500">({restaurant.reviewCount})</span>
              </div>

              <div className="flex items-center space-x-1 text-gray-600">
                <Clock className="w-4 h-4" />
                <span>{restaurant.deliveryTime}</span>
              </div>
            </div>

            <div className="flex items-center space-x-1 text-gray-600">
              <Bike className="w-4 h-4" />
              <span className="font-semibold">
                {restaurant.deliveryFee === 0
                  ? 'Ücretsiz'
                  : `${restaurant.deliveryFee} ₺`}
              </span>
            </div>
          </div>

          {/* Minimum order */}
          {restaurant.minimumOrder > 0 && (
            <div className="mt-2 text-xs text-gray-500">
              Min. sepet tutarı: {restaurant.minimumOrder} ₺
            </div>
          )}
        </div>
      </div>
    </Link>
  );
}
