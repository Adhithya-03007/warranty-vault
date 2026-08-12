export type WarrantyStatus = 'active' | 'expiring_soon' | 'expired';

export type ProductCategory = 
  | 'Electronics'
  | 'Home Appliances'
  | 'Furniture'
  | 'Automotive'
  | 'Tools & Hardware'
  | 'Fashion & Wearables'
  | 'Fitness & Sports'
  | 'Laptops & Computers'
  | 'Other';

export interface Warranty {
  id: string;
  user_id: string;
  title: string;
  brand: string;
  category: ProductCategory;
  retailer: string;
  purchase_date: string; // ISO format YYYY-MM-DD
  warranty_months: number;
  expiry_date: string; // ISO format YYYY-MM-DD
  serial_number?: string;
  price: number;
  receipt_url?: string;
  notes?: string;
  status: WarrantyStatus;
  created_at: string;
}

export interface UserSettings {
  user_id: string;
  email_notifications: boolean;
  reminder_days: number;
  updated_at?: string;
}

export interface VisionScanResult {
  title: string;
  brand: string;
  category: ProductCategory;
  retailer: string;
  purchase_date: string;
  warranty_months: number;
  expiry_date: string;
  serial_number: string;
  price: number;
  notes: string;
  confidence: number;
}

export interface DashboardStats {
  totalWarranties: number;
  activeCount: number;
  expiringCount: number;
  expiredCount: number;
  totalValue: number;
}

export interface CategoryBreakdown {
  category: string;
  count: number;
  value: number;
}

export interface ExpiryTimelineData {
  month: string;
  count: number;
  expiringValue: number;
}
