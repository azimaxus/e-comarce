export interface User {
  uid: string;
  displayName: string;
  email: string;
  photoURL?: string;
  role: 'user' | 'admin';
  createdAt: string;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  imageURL?: string;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  discountPrice?: number;
  category: string;
  images: string[];
  rating: number;
  reviewsCount: number;
  stock: number;
}

export interface CartItem {
  productId: string;
  quantity: number;
}

export interface Cart {
  userId: string;
  items: CartItem[];
}

export interface Order {
  id: string;
  userId: string;
  items: (CartItem & { product: Product })[];
  totalAmount: number;
  status: 'placed' | 'processing' | 'shipped' | 'delivered';
  address: {
    name: string;
    street: string;
    city: string;
    phone: string;
  };
  paymentMethod: string;
  createdAt: string;
}
