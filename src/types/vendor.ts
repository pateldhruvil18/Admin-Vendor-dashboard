export type VendorStatus = 'active' | 'pending' | 'suspended';

export interface Vendor {
  id: string;
  businessName: string;
  email: string;
  rating: number;
  status: VendorStatus;
  totalOrders: number;
  totalRevenue: number;
  avgDeliveryTime: number;
  createdAt: string;
}
