import type { DashboardStats, RentalChartData } from '../types';
import { rentalsService } from './rentals.service';
import { vehiclesService } from './vehicles.service';

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const dashboardService = {
  getStats: async (): Promise<DashboardStats> => {
    await delay(300);
    const rentals = await rentalsService.getAll();
    const vehicles = await vehiclesService.getAll();

    const totalRevenue = rentals
      .filter(r => r.status === 'active' && r.totalPrice)
      .reduce((sum, r) => sum + (r.totalPrice || 0), 0);

    const totalRentals = rentals.length;
    const activeRentals = rentals.filter(r => r.status === 'active').length;
    const availableVehicles = vehicles.filter(v => v.status === 'available').length;

    return {
      totalRevenue,
      totalRentals,
      activeRentals,
      availableVehicles
    };
  },

  getRentalChartData: async (_period: 'day' | 'month' = 'month'): Promise<RentalChartData[]> => {
    await delay(300);
    const rentals = await rentalsService.getAll();

    // Générer des données pour les 12 derniers mois
    const data: RentalChartData[] = [];
    const now = new Date();

    for (let i = 11; i >= 0; i--) {
      const date = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;

      // Compter les locations pour ce mois
      const monthRentals = rentals.filter(r => {
        const rentalDate = new Date(r.startDate);
        return rentalDate.getFullYear() === date.getFullYear() &&
               rentalDate.getMonth() === date.getMonth();
      });

      const revenue = monthRentals
        .filter(r => r.totalPrice)
        .reduce((sum, r) => sum + (r.totalPrice || 0), 0);

      data.push({
        date: monthKey,
        count: monthRentals.length,
        revenue
      });
    }

    return data;
  }
};

