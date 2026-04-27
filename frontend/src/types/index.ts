export interface User {
  id: number;
  name: string;
  email: string;
  avatar?: string;
  role: 'customer' | 'owner';
  createdAt?: string;
}

export interface DashboardStats {
  stats: {
    totalOrders: number;
    totalRevenue: number;
    totalProducts: number;
    totalCustomers: number;
  };
  recentOrders: Order[];
  lowStockProducts: { id: number; name: string; stock: number; imageUrl: string }[];
  ordersByStatus: { status: string; _count: { status: number } }[];
}

export interface PaginatedOrders {
  orders: Order[];
  pagination: { total: number; page: number; limit: number; totalPages: number };
}

export interface PaginatedCustomers {
  customers: (User & { _count: { orders: number } })[];
  pagination: { total: number; page: number; limit: number; totalPages: number };
}

export interface Category {
  id: number;
  name: string;
  slug: string;
  description?: string;
  imageUrl?: string;
  _count?: { products: number };
}

export interface Product {
  id: number;
  name: string;
  slug: string;
  description: string;
  price: number;
  imageUrl: string;
  images?: string;
  rating: number;
  reviewCount: number;
  isPopular: boolean;
  isNew: boolean;
  isBestseller: boolean;
  badge?: string;
  ingredients?: string;
  allergens?: string;
  isOrganic: boolean;
  isGlutenFree: boolean;
  isArtisan: boolean;
  stock: number;
  categoryId: number;
  category?: Category;
}

export interface CartItem {
  id: number;
  quantity: number;
  productId: number;
  userId: number;
  product: Product;
}

export interface WishlistItem {
  id: number;
  productId: number;
  userId: number;
  product: Product;
}

export interface Address {
  id: number;
  label: string;
  street: string;
  city: string;
  state: string;
  zip: string;
  country: string;
  isDefault: boolean;
}

export interface OrderItem {
  id: number;
  quantity: number;
  price: number;
  product: Pick<Product, 'id' | 'name' | 'imageUrl'>;
}

export interface Order {
  id: number;
  orderNumber: string;
  status: string;
  subtotal: number;
  shipping: number;
  tax: number;
  total: number;
  createdAt: string;
  items: OrderItem[];
  address?: Address;
}

export interface PaginatedProducts {
  products: Product[];
  pagination: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}

export interface AuthResponse {
  token: string;
  user: User;
}
