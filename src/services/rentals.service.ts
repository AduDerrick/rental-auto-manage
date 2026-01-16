import type { Rental } from '../types';
import { clientsService } from './clients.service';
import { vehiclesService } from './vehicles.service';

// Données mockées de locations
const mockRentals: Rental[] = [
  {
    id: '1',
    clientId: '1',
    vehicleId: '2',
    startDate: '2024-01-15',
    endDate: '2024-01-25',
    deposit: 500,
    depositStatus: 'paid',
    status: 'active',
    totalPrice: 800
  },
  {
    id: '2',
    clientId: '2',
    vehicleId: '6',
    startDate: '2024-01-20',
    endDate: '2024-02-05',
    deposit: 600,
    depositStatus: 'paid',
    status: 'active',
    totalPrice: 1200
  },
  {
    id: '3',
    clientId: '3',
    vehicleId: '1',
    startDate: '2024-02-01',
    endDate: '2024-02-10',
    deposit: 500,
    depositStatus: 'pending',
    status: 'pending',
    totalPrice: 700
  }
];

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const rentalsService = {
  getAll: async (): Promise<Rental[]> => {
    await delay(300);
    const rentals = [...mockRentals];
    
    // Enrichir avec les données client et véhicule
    for (const rental of rentals) {
      if (!rental.client) {
        const client = await clientsService.getById(rental.clientId);
        if (client) rental.client = client;
      }
      if (!rental.vehicle) {
        const vehicle = await vehiclesService.getById(rental.vehicleId);
        if (vehicle) rental.vehicle = vehicle;
      }
    }
    
    return rentals;
  },

  getById: async (id: string): Promise<Rental | null> => {
    await delay(200);
    const rental = mockRentals.find(r => r.id === id);
    if (!rental) return null;

    if (!rental.client) {
      const client = await clientsService.getById(rental.clientId);
      if (client) rental.client = client;
    }
    if (!rental.vehicle) {
      const vehicle = await vehiclesService.getById(rental.vehicleId);
      if (vehicle) rental.vehicle = vehicle;
    }

    return rental;
  },

  create: async (rental: Omit<Rental, 'id'>): Promise<Rental> => {
    await delay(400);
    const newRental: Rental = {
      ...rental,
      id: Date.now().toString()
    };
    mockRentals.push(newRental);
    return newRental;
  },

  update: async (id: string, rental: Partial<Rental>): Promise<Rental> => {
    await delay(400);
    const index = mockRentals.findIndex(r => r.id === id);
    if (index === -1) {
      throw new Error('Location non trouvée');
    }
    mockRentals[index] = { ...mockRentals[index], ...rental };
    return mockRentals[index];
  },

  delete: async (id: string): Promise<void> => {
    await delay(300);
    const index = mockRentals.findIndex(r => r.id === id);
    if (index === -1) {
      throw new Error('Location non trouvée');
    }
    mockRentals.splice(index, 1);
  },

  getByClientId: async (clientId: string): Promise<Rental[]> => {
    await delay(300);
    const clientRentals = mockRentals.filter(r => r.clientId === clientId);
    
    // Enrichir avec les données client et véhicule
    for (const rental of clientRentals) {
      if (!rental.client) {
        const client = await clientsService.getById(rental.clientId);
        if (client) rental.client = client;
      }
      if (!rental.vehicle) {
        const vehicle = await vehiclesService.getById(rental.vehicleId);
        if (vehicle) rental.vehicle = vehicle;
      }
    }
    
    return clientRentals;
  }
};

