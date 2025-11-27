import { Restaurant, MenuItem, Category } from '@/types';

export const mockRestaurants: Restaurant[] = [
  {
    id: '1',
    name: 'Burger King',
    slug: 'burger-king',
    description: 'Dünyanın en sevilen burger zinciri',
    image: 'https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=800&h=600&fit=crop',
    coverImage: 'https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=1200&h=400&fit=crop',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/85/Burger_King_logo_%281999%29.svg/200px-Burger_King_logo_%281999%29.svg.png',
    address: 'Bağdat Caddesi No:123, Kadıköy',
    phone: '0216 555 0123',
    email: 'burgerking@example.com',
    cuisine: ['Burger', 'Fast Food', 'Amerikan'],
    rating: 4.5,
    reviewCount: 1250,
    deliveryTime: '20-30 dk',
    minimumOrder: 40,
    deliveryFee: 0,
    openingTime: '10:00',
    closingTime: '23:00',
    isOpen: true,
    district: 'Kadıköy',
    city: 'İstanbul',
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: '2',
    name: 'Sushi World',
    slug: 'sushi-world',
    description: 'Taze ve lezzetli Japon mutfağı',
    image: 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=800&h=600&fit=crop',
    coverImage: 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=1200&h=400&fit=crop',
    address: 'Nişantaşı, Teşvikiye Cad. No:45',
    phone: '0212 555 0456',
    cuisine: ['Japon', 'Sushi', 'Asya'],
    rating: 4.8,
    reviewCount: 890,
    deliveryTime: '35-45 dk',
    minimumOrder: 80,
    deliveryFee: 15,
    openingTime: '11:00',
    closingTime: '22:30',
    isOpen: true,
    district: 'Şişli',
    city: 'İstanbul',
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: '3',
    name: 'Pizza House',
    slug: 'pizza-house',
    description: 'İtalyan usulü pizza ve makarna',
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800&h=600&fit=crop',
    coverImage: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=1200&h=400&fit=crop',
    address: 'Bebek Mahallesi, Cevdetpaşa Cad. No:78',
    phone: '0212 555 0789',
    cuisine: ['İtalyan', 'Pizza', 'Makarna'],
    rating: 4.3,
    reviewCount: 2340,
    deliveryTime: '25-35 dk',
    minimumOrder: 50,
    deliveryFee: 10,
    openingTime: '11:30',
    closingTime: '23:30',
    isOpen: true,
    district: 'Beşiktaş',
    city: 'İstanbul',
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: '4',
    name: 'Kebapçı Halil',
    slug: 'kebapci-halil',
    description: 'Geleneksel Türk mutfağı ve kebap çeşitleri',
    image: 'https://images.unsplash.com/photo-1529042410759-befb1204b468?w=800&h=600&fit=crop',
    coverImage: 'https://images.unsplash.com/photo-1529042410759-befb1204b468?w=1200&h=400&fit=crop',
    address: 'Ataşehir, Atatürk Mah. No:234',
    phone: '0216 555 0321',
    cuisine: ['Türk', 'Kebap', 'Et'],
    rating: 4.7,
    reviewCount: 567,
    deliveryTime: '30-40 dk',
    minimumOrder: 60,
    deliveryFee: 12,
    openingTime: '10:00',
    closingTime: '22:00',
    isOpen: true,
    district: 'Ataşehir',
    city: 'İstanbul',
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: '5',
    name: 'Vegan Corner',
    slug: 'vegan-corner',
    description: 'Sağlıklı ve lezzetli vegan seçenekler',
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800&h=600&fit=crop',
    coverImage: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=1200&h=400&fit=crop',
    address: 'Moda Caddesi No:567, Kadıköy',
    phone: '0216 555 0654',
    cuisine: ['Vegan', 'Sağlıklı', 'Organik'],
    rating: 4.6,
    reviewCount: 432,
    deliveryTime: '20-30 dk',
    minimumOrder: 45,
    deliveryFee: 8,
    openingTime: '09:00',
    closingTime: '21:00',
    isOpen: true,
    district: 'Kadıköy',
    city: 'İstanbul',
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: '6',
    name: 'Taco Loco',
    slug: 'taco-loco',
    description: 'Otantik Meksika lezzetleri',
    image: 'https://images.unsplash.com/photo-1565299507177-b0ac66763828?w=800&h=600&fit=crop',
    coverImage: 'https://images.unsplash.com/photo-1565299507177-b0ac66763828?w=1200&h=400&fit=crop',
    address: 'Levent, Büyükdere Cad. No:89',
    phone: '0212 555 0987',
    cuisine: ['Meksika', 'Latin', 'Taco'],
    rating: 4.4,
    reviewCount: 678,
    deliveryTime: '25-35 dk',
    minimumOrder: 55,
    deliveryFee: 10,
    openingTime: '11:00',
    closingTime: '23:00',
    isOpen: true,
    district: 'Beşiktaş',
    city: 'İstanbul',
    createdAt: new Date(),
    updatedAt: new Date(),
  },
];

export const mockCategories: Category[] = [
  {
    id: 'cat1',
    name: 'Burgerler',
    description: 'Lezzetli burger çeşitleri',
    restaurantId: '1',
    sortOrder: 1,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: 'cat2',
    name: 'Yan Ürünler',
    description: 'Patates, soğan halkası ve daha fazlası',
    restaurantId: '1',
    sortOrder: 2,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: 'cat3',
    name: 'İçecekler',
    description: 'Soğuk ve sıcak içecekler',
    restaurantId: '1',
    sortOrder: 3,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
];

export const mockMenuItems: MenuItem[] = [
  {
    id: 'item1',
    name: 'Whopper',
    description: 'Klasik Whopper burger, marul, domates, turşu ve özel sos ile',
    price: 89.90,
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=400&fit=crop',
    restaurantId: '1',
    categoryId: 'cat1',
    isAvailable: true,
    isPopular: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: 'item2',
    name: 'Double Whopper',
    description: 'Çift kat et, çift kat lezzet',
    price: 119.90,
    image: 'https://images.unsplash.com/photo-1572802419224-296b0aeee0d9?w=400&h=400&fit=crop',
    restaurantId: '1',
    categoryId: 'cat1',
    isAvailable: true,
    isPopular: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: 'item3',
    name: 'Chicken Royale',
    description: 'Çıtır tavuk göğsü, marul ve mayonez',
    price: 79.90,
    image: 'https://images.unsplash.com/photo-1562547562-caa8e3734487?w=400&h=400&fit=crop',
    restaurantId: '1',
    categoryId: 'cat1',
    isAvailable: true,
    isPopular: false,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: 'item4',
    name: 'Soğan Halkası',
    description: 'Çıtır çıtır soğan halkaları (8 adet)',
    price: 39.90,
    image: 'https://images.unsplash.com/photo-1639024471283-03518883512d?w=400&h=400&fit=crop',
    restaurantId: '1',
    categoryId: 'cat2',
    isAvailable: true,
    isPopular: false,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: 'item5',
    name: 'King Patates',
    description: 'Büyük boy patates kızartması',
    price: 34.90,
    image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=400&h=400&fit=crop',
    restaurantId: '1',
    categoryId: 'cat2',
    isAvailable: true,
    isPopular: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: 'item6',
    name: 'Coca Cola',
    description: 'Orta boy soğuk içecek',
    price: 24.90,
    image: 'https://images.unsplash.com/photo-1554866585-cd94860890b7?w=400&h=400&fit=crop',
    restaurantId: '1',
    categoryId: 'cat3',
    isAvailable: true,
    isPopular: false,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
];

export function getRestaurantsByFilters(filters: {
  search?: string;
  cuisine?: string[];
  district?: string;
}) {
  let filtered = [...mockRestaurants];

  if (filters.search) {
    const search = filters.search.toLowerCase();
    filtered = filtered.filter(
      (r) =>
        r.name.toLowerCase().includes(search) ||
        r.description.toLowerCase().includes(search) ||
        r.cuisine.some((c) => c.toLowerCase().includes(search))
    );
  }

  if (filters.cuisine && filters.cuisine.length > 0) {
    filtered = filtered.filter((r) =>
      r.cuisine.some((c) => filters.cuisine!.includes(c))
    );
  }

  if (filters.district) {
    filtered = filtered.filter((r) => r.district === filters.district);
  }

  return filtered;
}

export function getRestaurantBySlug(slug: string) {
  return mockRestaurants.find((r) => r.slug === slug);
}

export function getMenuItemsByRestaurant(restaurantId: string) {
  return mockMenuItems.filter((item) => item.restaurantId === restaurantId);
}

export function getCategoriesByRestaurant(restaurantId: string) {
  return mockCategories.filter((cat) => cat.restaurantId === restaurantId);
}
