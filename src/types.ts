export type OrderStatus = 'Completed' | 'Processing' | 'Pending' | 'Canceled';
export type ProductStatus = 'In Stock' | 'Low Stock' | 'Out of Stock';

export interface Order {
  id: string;
  customerName: string;
  company: string;
  date: string;
  time?: string;
  amount: number;
  status: OrderStatus;
  paymentStatus: 'Paid' | 'Unpaid';
  fulfillmentStatus: 'Processing' | 'Shipped' | 'Canceled' | 'Delivered';
}

export interface Product {
  id: string;
  name: string;
  category: 'Storage' | 'Refrigeration' | 'Cooking' | 'Dishwashing';
  price: number;
  stock: number;
  image: string;
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  company: string;
  phone: string;
  sector: string;
  totalOrders: number;
  totalSpent: number;
  image?: string;
}
