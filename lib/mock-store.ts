import { Warranty, DashboardStats, CategoryBreakdown, ExpiryTimelineData, ProductCategory } from './types';

const INITIAL_SAMPLE_WARRANTIES: Warranty[] = [
  {
    id: 'w-101',
    user_id: 'demo-user-123',
    title: 'MacBook Pro 16" M3 Max',
    brand: 'Apple',
    category: 'Laptops & Computers',
    retailer: 'Apple Store Fifth Ave',
    purchase_date: '2025-11-15',
    warranty_months: 24,
    expiry_date: '2027-11-15',
    serial_number: 'C02G4589MD6R',
    price: 3499.00,
    receipt_url: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&q=80&w=1000',
    notes: 'Includes AppleCare+ with coverage for accidental drops & spills.',
    status: 'active',
    created_at: '2025-11-15T10:30:00Z',
  },
  {
    id: 'w-102',
    user_id: 'demo-user-123',
    title: 'Sony WH-1000XM5 Noise Canceling Headphones',
    brand: 'Sony',
    category: 'Electronics',
    retailer: 'Best Buy NYC',
    purchase_date: '2025-09-01',
    warranty_months: 12,
    expiry_date: '2026-09-01',
    serial_number: 'SN-998412-XM5',
    price: 399.99,
    receipt_url: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&q=80&w=1000',
    notes: 'Warranty includes replacement drivers and headband cushion.',
    status: 'expiring_soon',
    created_at: '2025-09-01T14:20:00Z',
  },
  {
    id: 'w-103',
    user_id: 'demo-user-123',
    title: 'LG C3 65" 4K OLED Smart TV',
    brand: 'LG',
    category: 'Home Appliances',
    retailer: 'B&H Photo Video',
    purchase_date: '2024-08-10',
    warranty_months: 24,
    expiry_date: '2026-08-10',
    serial_number: 'OLED65C3-904128',
    price: 1899.99,
    receipt_url: 'https://images.unsplash.com/photo-1593784991095-a205069470b6?auto=format&fit=crop&q=80&w=1000',
    notes: 'Panel replacement covered under 2-year manufacturer warranty.',
    status: 'expired',
    created_at: '2024-08-10T09:15:00Z',
  },
  {
    id: 'w-104',
    user_id: 'demo-user-123',
    title: 'Dyson V15 Detect Cordless Vacuum',
    brand: 'Dyson',
    category: 'Home Appliances',
    retailer: 'Target Downtown',
    purchase_date: '2025-01-20',
    warranty_months: 24,
    expiry_date: '2027-01-20',
    serial_number: 'DY-V15-88301',
    price: 749.99,
    receipt_url: 'https://images.unsplash.com/photo-1558317374-067fb5f30001?auto=format&fit=crop&q=80&w=1000',
    notes: 'Battery degradation guarantee up to 80% original capacity.',
    status: 'active',
    created_at: '2025-01-20T11:45:00Z',
  },
  {
    id: 'w-105',
    user_id: 'demo-user-123',
    title: 'Breville Barista Touch Espresso Machine',
    brand: 'Breville',
    category: 'Home Appliances',
    retailer: 'Williams Sonoma',
    purchase_date: '2025-05-12',
    warranty_months: 18,
    expiry_date: '2026-11-12',
    serial_number: 'BES880BSS1BCA1',
    price: 999.95,
    receipt_url: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&q=80&w=1000',
    notes: 'Annual descaling kit voucher included with registration.',
    status: 'active',
    created_at: '2025-05-12T16:00:00Z',
  },
];

const STORAGE_KEY = 'wv_warranties_data_v1';

export function getStoredWarranties(): Warranty[] {
  if (typeof window === 'undefined') return INITIAL_SAMPLE_WARRANTIES;
  
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_SAMPLE_WARRANTIES));
      return INITIAL_SAMPLE_WARRANTIES;
    }
    const parsed: Warranty[] = JSON.parse(raw);
    
    // Auto-update status relative to current date
    const now = new Date();
    const updated = parsed.map((w) => {
      const exp = new Date(w.expiry_date);
      const diffDays = Math.ceil((exp.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
      
      let status: Warranty['status'] = 'active';
      if (diffDays < 0) {
        status = 'expired';
      } else if (diffDays <= 30) {
        status = 'expiring_soon';
      }
      return { ...w, status };
    });

    return updated;
  } catch (e) {
    console.error('Error loading warranties from localStorage:', e);
    return INITIAL_SAMPLE_WARRANTIES;
  }
}

export function saveWarranties(warranties: Warranty[]): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(warranties));
  } catch (e) {
    console.error('Error saving warranties:', e);
  }
}

export function addWarrantyToStore(data: Omit<Warranty, 'id' | 'created_at' | 'status'>): Warranty {
  const warranties = getStoredWarranties();
  const purchase = new Date(data.purchase_date);
  const expiry = new Date(purchase.setMonth(purchase.getMonth() + Number(data.warranty_months)));
  const expiryStr = data.expiry_date || expiry.toISOString().split('T')[0];

  const now = new Date();
  const diffDays = Math.ceil((new Date(expiryStr).getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
  let status: Warranty['status'] = 'active';
  if (diffDays < 0) status = 'expired';
  else if (diffDays <= 30) status = 'expiring_soon';

  const newWarranty: Warranty = {
    ...data,
    id: 'w-' + Date.now(),
    expiry_date: expiryStr,
    status,
    created_at: new Date().toISOString(),
  };

  const updated = [newWarranty, ...warranties];
  saveWarranties(updated);
  return newWarranty;
}

export function updateWarrantyInStore(id: string, data: Partial<Warranty>): Warranty | null {
  const warranties = getStoredWarranties();
  const index = warranties.findIndex((w) => w.id === id);
  if (index === -1) return null;

  const current = warranties[index];
  const updatedWarranty: Warranty = { ...current, ...data };

  // Recalculate status if expiry date changed
  if (data.expiry_date) {
    const now = new Date();
    const diffDays = Math.ceil((new Date(data.expiry_date).getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
    if (diffDays < 0) updatedWarranty.status = 'expired';
    else if (diffDays <= 30) updatedWarranty.status = 'expiring_soon';
    else updatedWarranty.status = 'active';
  }

  warranties[index] = updatedWarranty;
  saveWarranties(warranties);
  return updatedWarranty;
}

export function deleteWarrantyFromStore(id: string): boolean {
  const warranties = getStoredWarranties();
  const filtered = warranties.filter((w) => w.id !== id);
  saveWarranties(filtered);
  return filtered.length !== warranties.length;
}

export function calculateDashboardStats(warranties: Warranty[]): DashboardStats {
  let activeCount = 0;
  let expiringCount = 0;
  let expiredCount = 0;
  let totalValue = 0;

  warranties.forEach((w) => {
    totalValue += Number(w.price) || 0;
    if (w.status === 'active') activeCount++;
    else if (w.status === 'expiring_soon') expiringCount++;
    else if (w.status === 'expired') expiredCount++;
  });

  return {
    totalWarranties: warranties.length,
    activeCount,
    expiringCount,
    expiredCount,
    totalValue,
  };
}

export function calculateCategoryBreakdown(warranties: Warranty[]): CategoryBreakdown[] {
  const map = new Map<string, { count: number; value: number }>();

  warranties.forEach((w) => {
    const cat = w.category || 'Other';
    const current = map.get(cat) || { count: 0, value: 0 };
    map.set(cat, {
      count: current.count + 1,
      value: current.value + (Number(w.price) || 0),
    });
  });

  return Array.from(map.entries()).map(([category, data]) => ({
    category,
    count: data.count,
    value: data.value,
  }));
}

export function calculateExpiryTimeline(warranties: Warranty[]): ExpiryTimelineData[] {
  const monthMap = new Map<string, { count: number; expiringValue: number }>();

  // Pre-fill next 6 months
  const now = new Date();
  for (let i = 0; i < 6; i++) {
    const d = new Date(now.getFullYear(), now.getMonth() + i, 1);
    const label = d.toLocaleString('default', { month: 'short', year: '2-digit' });
    monthMap.set(label, { count: 0, expiringValue: 0 });
  }

  warranties.forEach((w) => {
    if (!w.expiry_date) return;
    const expDate = new Date(w.expiry_date);
    const label = expDate.toLocaleString('default', { month: 'short', year: '2-digit' });
    
    if (monthMap.has(label)) {
      const current = monthMap.get(label)!;
      monthMap.set(label, {
        count: current.count + 1,
        expiringValue: current.expiringValue + (Number(w.price) || 0),
      });
    }
  });

  return Array.from(monthMap.entries()).map(([month, data]) => ({
    month,
    count: data.count,
    expiringValue: data.expiringValue,
  }));
}
