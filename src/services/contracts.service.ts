import type { Contract } from '../types';
import { rentalsService } from './rentals.service';
import { clientsService } from './clients.service';

// Données mockées de contrats
const mockContracts: Contract[] = [
  {
    id: '1',
    rentalId: '1',
    clientId: '1',
    status: 'signed',
    signedDate: '2024-01-14',
    yousignDocumentId: 'doc_123456'
  },
  {
    id: '2',
    rentalId: '2',
    clientId: '2',
    status: 'signed',
    signedDate: '2024-01-19',
    yousignDocumentId: 'doc_789012'
  },
  {
    id: '3',
    rentalId: '3',
    clientId: '3',
    status: 'pending',
    yousignDocumentId: 'doc_345678'
  }
];

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const contractsService = {
  getAll: async (): Promise<Contract[]> => {
    await delay(300);
    const contracts = [...mockContracts];
    
    // Enrichir avec les données location et client
    for (const contract of contracts) {
      if (!contract.rental) {
        const rental = await rentalsService.getById(contract.rentalId);
        if (rental) contract.rental = rental;
      }
      if (!contract.client) {
        const client = await clientsService.getById(contract.clientId);
        if (client) contract.client = client;
      }
    }
    
    return contracts;
  },

  getById: async (id: string): Promise<Contract | null> => {
    await delay(200);
    const contract = mockContracts.find(c => c.id === id);
    if (!contract) return null;

    if (!contract.rental) {
      const rental = await rentalsService.getById(contract.rentalId);
      if (rental) contract.rental = rental;
    }
    if (!contract.client) {
      const client = await clientsService.getById(contract.clientId);
      if (client) contract.client = client;
    }

    return contract;
  },

  create: async (contract: Omit<Contract, 'id'>): Promise<Contract> => {
    await delay(400);
    const newContract: Contract = {
      ...contract,
      id: Date.now().toString()
    };
    mockContracts.push(newContract);
    return newContract;
  },

  update: async (id: string, contract: Partial<Contract>): Promise<Contract> => {
    await delay(400);
    const index = mockContracts.findIndex(c => c.id === id);
    if (index === -1) {
      throw new Error('Contrat non trouvé');
    }
    mockContracts[index] = { ...mockContracts[index], ...contract };
    return mockContracts[index];
  }
};

