'use client';

import { useState, useMemo } from 'react';
import RestaurantCard from '@/components/restaurant/RestaurantCard';
import { mockRestaurants } from '@/lib/mock-data';
import { Filter } from 'lucide-react';

const cuisineTypes = ['Burger', 'Pizza', 'Sushi', 'Kebap', 'İtalyan', 'Japon', 'Meksika', 'Türk', 'Vegan'];
const districts = ['Kadıköy', 'Beşiktaş', 'Şişli', 'Ataşehir'];

export default function Home() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCuisines, setSelectedCuisines] = useState<string[]>([]);
  const [selectedDistrict, setSelectedDistrict] = useState('');
  const [showFilters, setShowFilters] = useState(false);

  const filteredRestaurants = useMemo(() => {
    return mockRestaurants.filter((restaurant) => {
      const matchesSearch =
        !searchQuery ||
        restaurant.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        restaurant.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        restaurant.cuisine.some((c) =>
          c.toLowerCase().includes(searchQuery.toLowerCase())
        );

      const matchesCuisine =
        selectedCuisines.length === 0 ||
        restaurant.cuisine.some((c) => selectedCuisines.includes(c));

      const matchesDistrict =
        !selectedDistrict || restaurant.district === selectedDistrict;

      return matchesSearch && matchesCuisine && matchesDistrict;
    });
  }, [searchQuery, selectedCuisines, selectedDistrict]);

  const toggleCuisine = (cuisine: string) => {
    setSelectedCuisines((prev) =>
      prev.includes(cuisine)
        ? prev.filter((c) => c !== cuisine)
        : [...prev, cuisine]
    );
  };

  return (
    <div className="bg-[#FFF8F0] min-h-screen">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-[#FF8C42] via-[#FFA865] to-[#FFB87A] text-white py-16 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="text-9xl absolute top-4 left-10 rotate-12">🥔</div>
          <div className="text-7xl absolute bottom-8 right-20 -rotate-12">🥔</div>
          <div className="text-6xl absolute top-1/2 right-1/3">🥔</div>
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <h1 className="text-4xl md:text-6xl font-bold mb-4 drop-shadow-lg">
            🥔 Taze Lezzetler, Hemen Kapında!
          </h1>
          <p className="text-xl md:text-2xl mb-6 drop-shadow">
            Patates Torbası ile binlerce restorandan seç, mutluluğu torbala!
          </p>
          <div className="flex flex-wrap gap-4 text-sm md:text-base">
            <div className="bg-white/25 backdrop-blur-md px-6 py-3 rounded-full shadow-lg border-2 border-white/30">
              🚀 Süper Hızlı Teslimat
            </div>
            <div className="bg-white/25 backdrop-blur-md px-6 py-3 rounded-full shadow-lg border-2 border-white/30">
              🌟 İlk Siparişe %25 İndirim
            </div>
            <div className="bg-white/25 backdrop-blur-md px-6 py-3 rounded-full shadow-lg border-2 border-white/30">
              🔒 %100 Güvenli Ödeme
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Filters */}
        <div className="mb-6">
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center space-x-2 px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition md:hidden"
          >
            <Filter className="w-5 h-5" />
            <span>Filtrele</span>
          </button>

          <div
            className={`mt-4 bg-white rounded-lg p-4 shadow-sm ${
              showFilters ? 'block' : 'hidden md:block'
            }`}
          >
            {/* District filter */}
            <div className="mb-4">
              <h3 className="font-semibold mb-2 text-gray-900">Semt</h3>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => setSelectedDistrict('')}
                  className={`px-4 py-2 rounded-full text-sm transition ${
                    !selectedDistrict
                      ? 'bg-[#FF8C42] text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  Tümü
                </button>
                {districts.map((district) => (
                  <button
                    key={district}
                    onClick={() => setSelectedDistrict(district)}
                    className={`px-4 py-2 rounded-full text-sm transition ${
                      selectedDistrict === district
                        ? 'bg-[#FF8C42] text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {district}
                  </button>
                ))}
              </div>
            </div>

            {/* Cuisine filter */}
            <div>
              <h3 className="font-semibold mb-2 text-gray-900">Mutfak</h3>
              <div className="flex flex-wrap gap-2">
                {cuisineTypes.map((cuisine) => (
                  <button
                    key={cuisine}
                    onClick={() => toggleCuisine(cuisine)}
                    className={`px-4 py-2 rounded-full text-sm transition ${
                      selectedCuisines.includes(cuisine)
                        ? 'bg-[#FF8C42] text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {cuisine}
                  </button>
                ))}
              </div>
            </div>

            {/* Clear filters */}
            {(selectedCuisines.length > 0 || selectedDistrict) && (
              <button
                onClick={() => {
                  setSelectedCuisines([]);
                  setSelectedDistrict('');
                }}
                className="mt-4 text-sm text-[#FF8C42] hover:underline"
              >
                Filtreleri Temizle
              </button>
            )}
          </div>
        </div>

        {/* Results count */}
        <div className="mb-4">
          <h2 className="text-2xl font-bold text-gray-900">
            {filteredRestaurants.length} Restoran Bulundu
          </h2>
        </div>

        {/* Restaurant grid */}
        {filteredRestaurants.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredRestaurants.map((restaurant) => (
              <RestaurantCard key={restaurant.id} restaurant={restaurant} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              Restoran bulunamadı
            </h3>
            <p className="text-gray-600">
              Farklı filtreler deneyerek daha fazla sonuç bulabilirsiniz
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
