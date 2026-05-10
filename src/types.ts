/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Review {
  id: string;
  userName: string;
  rating: number;
  comment: string;
  date: string;
}

export interface Cake {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: 'Celebration' | 'Wedding' | 'Daily' | 'Custom' | 'Theme' | 'Photo';
  tag?: 'BEST SELLER' | 'GOURMET' | 'SIGNATURE' | 'PREMIUM';
  reviews?: Review[];
}

export interface Workshop {
  id: string;
  title: string;
  date: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced' | 'All Levels';
  price: number;
  image: string;
  description: string;
  reviews?: Review[];
}

export type OrderStatus = 'Processing' | 'Baking' | 'Ready' | 'Out for Delivery' | 'Delivered';

export interface Order {
  id: string;
  status: OrderStatus;
  estimatedDelivery: string;
  items: string[];
  total: number;
}

export interface MysteryOffer {
  id: string;
  type: 'dessert' | 'coupon' | 'upgrade';
  name: string;
  description: string;
  value: string;
}

export interface Testimonial {
  id: string;
  userName: string;
  text: string;
  rating: number;
  avatar?: string;
  workshopName: string;
}

export interface YouTubeVideo {
  id: string;
  title: string;
  thumbnail: string;
  url: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}
