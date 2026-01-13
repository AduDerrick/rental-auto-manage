import type { Vehicle } from '../types';

// Données mockées de véhicules
const mockVehicles: Vehicle[] = [
  {
    id: '1',
    brand: 'Peugeot',
    model: '308',
    registration: 'AB-123-CD',
    status: 'available',
    year: 2022,
    color: 'Blanc',
    mileage: 15000
  },
  {
    id: '2',
    brand: 'Renault',
    model: 'Clio',
    registration: 'EF-456-GH',
    status: 'occupied',
    year: 2021,
    color: 'Rouge',
    mileage: 25000
  },
  {
    id: '3',
    brand: 'Citroën',
    model: 'C3',
    registration: 'IJ-789-KL',
    status: 'available',
    year: 2023,
    color: 'Bleu',
    mileage: 8000
  },
  {
    id: '4',
    brand: 'Volkswagen',
    model: 'Golf',
    registration: 'MN-012-OP',
    status: 'maintenance',
    year: 2020,
    color: 'Gris',
    mileage: 45000
  },
  {
    id: '5',
    brand: 'BMW',
    model: 'Série 3',
    registration: 'QR-345-ST',
    status: 'available',
    year: 2023,
    color: 'Noir',
    mileage: 12000
  },
  {
    id: '6',
    brand: 'Mercedes',
    model: 'Classe A',
    registration: 'UV-678-WX',
    status: 'occupied',
    year: 2022,
    color: 'Argent',
    mileage: 18000
  }
];

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const vehiclesService = {
  getAll: async (): Promise<Vehicle[]> => {
    await delay(300);
    return [...mockVehicles];
  },

  getById: async (id: string): Promise<Vehicle | null> => {
    await delay(200);
    return mockVehicles.find(v => v.id === id) || null;
  },

  create: async (vehicle: Omit<Vehicle, 'id'>): Promise<Vehicle> => {
    await delay(400);
    const newVehicle: Vehicle = {
      ...vehicle,
      id: Date.now().toString()
    };
    mockVehicles.push(newVehicle);
    return newVehicle;
  },

  update: async (id: string, vehicle: Partial<Vehicle>): Promise<Vehicle> => {
    await delay(400);
    const index = mockVehicles.findIndex(v => v.id === id);
    if (index === -1) {
      throw new Error('Véhicule non trouvé');
    }
    mockVehicles[index] = { ...mockVehicles[index], ...vehicle };
    return mockVehicles[index];
  },

  delete: async (id: string): Promise<void> => {
    await delay(300);
    const index = mockVehicles.findIndex(v => v.id === id);
    if (index === -1) {
      throw new Error('Véhicule non trouvé');
    }
    mockVehicles.splice(index, 1);
  }
};

