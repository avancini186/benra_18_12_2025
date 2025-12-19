import React from 'react';

export interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  originalPrice?: number;
  image: string;
  badges?: {
    text: string;
    color: string; // Tailwind color class, e.g., 'bg-red-600'
  }[];
}

export interface TeamMember {
  id: number;
  name: string;
  role: string;
  description: string;
  image: string;
}

export interface TimelineEvent {
  year: string;
  title: string;
  description: string;
  image: string;
}

export interface ValueItem {
  icon: React.ElementType;
  title: string;
  description: string;
  color: string;
}

export interface CartItem {
  id: number;
  name: string;
  price: number;
  image: string;
  size: string;
  color: string;
  quantity: number;
}