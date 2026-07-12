export interface Choice {
  name: string;
  priceModifier: number;
}

export interface CustomizationOption {
  id: string;
  name: string;
  type: 'single' | 'multiple';
  choices: Choice[];
  required?: boolean;
}

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: 'burgers' | 'sides' | 'drinks' | 'sweets';
  image: string;
  tags: string[];
  customizable: boolean;
  customizationOptions?: CustomizationOption[];
  allergens?: string[];
  nutrition?: {
    calories: number;
    protein: number;
    carbs: number;
    fat: number;
  };
}

export interface CartItem {
  id: string; // unique ID representing item + customizations combo
  menuItem: MenuItem;
  quantity: number;
  selectedCustomizations: {
    [optionName: string]: string[]; // array of chosen choices
  };
  specialInstructions?: string;
}

export interface CustomerInfo {
  name: string;
  email: string;
  phone: string;
  address?: string;
  city?: string;
  zipCode?: string;
  paymentMethod: 'card' | 'cash';
  cardDetails?: {
    number: string;
    expiry: string;
    cvv: string;
  };
}

export interface Order {
  id: string;
  items: CartItem[];
  customerInfo: CustomerInfo;
  type: 'delivery' | 'pickup';
  status: 'received' | 'preparing' | 'cooking' | 'delivering' | 'completed';
  subtotal: number;
  deliveryFee: number;
  tax: number;
  total: number;
  createdAt: string;
  estimatedTimeRemaining: number; // in minutes
}

export interface Review {
  id: string;
  name: string;
  rating: number;
  comment: string;
  date: string;
  isCustom?: boolean;
}

export interface ContactMessage {
  name: string;
  email: string;
  subject: string;
  message: string;
}
