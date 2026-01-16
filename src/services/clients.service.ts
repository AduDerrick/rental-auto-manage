import type { Client } from '../types';

// Données mockées de clients
const mockClients: Client[] = [
  {
    id: '1',
    firstName: 'Jean',
    lastName: 'Dupont',
    dateOfBirth: '1985-03-15',
    birthPlace: 'Paris, France',
    address: '123 Rue de la Paix, 75001 Paris',
    licenseNumber: '123456789012',
    licenseDate: '2003-06-20',
    email: 'jean.dupont@email.com',
    phone: '+33 6 12 34 56 78'
  },
  {
    id: '2',
    firstName: 'Marie',
    lastName: 'Martin',
    dateOfBirth: '1990-07-22',
    birthPlace: 'Lyon, France',
    address: '45 Avenue des Champs, 69000 Lyon',
    licenseNumber: '987654321098',
    licenseDate: '2008-09-10',
    email: 'marie.martin@email.com',
    phone: '+33 6 98 76 54 32'
  },
  {
    id: '3',
    firstName: 'Pierre',
    lastName: 'Bernard',
    dateOfBirth: '1988-11-05',
    birthPlace: 'Bordeaux, France',
    address: '78 Boulevard Saint-Michel, 33000 Bordeaux',
    licenseNumber: '456789012345',
    licenseDate: '2006-04-15',
    email: 'pierre.bernard@email.com',
    phone: '+33 6 45 67 89 01'
  }
];

// Simule un délai réseau
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const clientsService = {
  getAll: async (): Promise<Client[]> => {
    await delay(300);
    return [...mockClients];
  },

  getById: async (id: string): Promise<Client | null> => {
    await delay(200);
    return mockClients.find(c => c.id === id) || null;
  },

  create: async (client: Omit<Client, 'id'>): Promise<Client> => {
    await delay(400);
    const newClient: Client = {
      ...client,
      id: Date.now().toString()
    };
    mockClients.push(newClient);
    return newClient;
  },

  update: async (id: string, client: Partial<Client>): Promise<Client> => {
    await delay(400);
    const index = mockClients.findIndex(c => c.id === id);
    if (index === -1) {
      throw new Error('Client non trouvé');
    }
    mockClients[index] = { ...mockClients[index], ...client };
    return mockClients[index];
  },

  delete: async (id: string): Promise<void> => {
    await delay(300);
    const index = mockClients.findIndex(c => c.id === id);
    if (index === -1) {
      throw new Error('Client non trouvé');
    }
    mockClients.splice(index, 1);
  }
};

