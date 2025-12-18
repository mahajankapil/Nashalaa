import React from 'react';

export interface NavItem {
  icon: string;
  label: string;
  path: string;
}

export interface Product {
  id: string;
  title: string;
  subtitle?: string;
  image: string;
  price?: string;
}

export interface BookingStep {
  id: number;
  title: string;
  component: React.ReactNode;
}