export interface Client {
  id: string;
  firstName: string;
  lastName: string;
  dateOfBirth: string;
  birthPlace: string;
  address: string;
  licenseNumber: string;
  licenseDate: string;
  email?: string;
  phone?: string;
}

export interface Vehicle {
  id: string;
  brand: string;
  model: string;
  registration: string;
  status: 'available' | 'occupied' | 'maintenance';
  image?: string;
  year?: number;
  color?: string;
  mileage?: number;
  price?: number;
  transmission?: 'manual' | 'automatic';
  deposit?: number;
}

export interface Rental {
  id: string;
  clientId: string;
  vehicleId: string;
  startDate: string;
  endDate: string;
  deposit: number;
  depositStatus: 'paid' | 'pending' | 'none';
  status: 'active' | 'passed' | 'pending' | 'returned';
  totalPrice?: number;
  isReturned?: boolean;
  comment?: string;
  client?: Client;
  vehicle?: Vehicle;
}

export interface Contract {
  id: string;
  rentalId: string;
  clientId: string;
  status: 'signed' | 'pending';
  signedDate?: string;
  rental?: Rental;
  client?: Client;
}

export interface DashboardStats {
  totalRevenue: number;
  totalRentals: number;
  activeRentals: number;
  availableVehicles: number;
}

export interface RentalChartData {
  date: string;
  count: number;
  revenue: number;
}

export interface CompanySettings {
  name: string;
  address: string;
  phone: string;
  email: string;
  siret?: string;
}

