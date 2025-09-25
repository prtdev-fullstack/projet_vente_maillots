export interface Product {
  id: string;
  name: string;
  team: string;
  league: string;
  price: number;
  originalPrice?: number;
  images: string[];
  sizes: string[];
  category: 'club' | 'national' | 'special';
  description: string;
  features: string[];
  inStock: boolean;
  rating: number;
  reviews: number;
}

export interface CartItem {
  product: Product;
  size: string;
  quantity: number;
}

export interface CartContextType {
  items: CartItem[];
  addToCart: (product: Product, size: string, quantity: number) => void;
  removeFromCart: (productId: string, size: string) => void;
  updateQuantity: (productId: string, size: string, quantity: number) => void;
  getCartTotal: () => number;
  getCartItemsCount: () => number;
}