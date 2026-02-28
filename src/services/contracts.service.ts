import type { Contract } from '../types';
import { supabase } from '../lib/supabase';
import { rentalsService } from './rentals.service';
import { clientsService } from './clients.service';
import {
  dbContractToContract,
  contractToDb,
  type DbContract
} from '../lib/supabase-mappers';

async function enrichContract(row: DbContract): Promise<Contract> {
  const [rental, client] = await Promise.all([
    rentalsService.getById(row.rental_id),
    clientsService.getById(row.client_id)
  ]);
  return dbContractToContract(row, rental ?? undefined, client ?? undefined);
}

export const contractsService = {
  getAll: async (): Promise<Contract[]> => {
    const { data, error } = await supabase
      .from('contracts')
      .select('*')
      .order('created_at', { ascending: false });
    if (error) throw new Error(error.message);
    const rows = (data as DbContract[]) || [];
    return Promise.all(rows.map(enrichContract));
  },

  getById: async (id: string): Promise<Contract | null> => {
    const { data, error } = await supabase
      .from('contracts')
      .select('*')
      .eq('id', id)
      .single();
    if (error) {
      if (error.code === 'PGRST116') return null;
      throw new Error(error.message);
    }
    return data ? enrichContract(data as DbContract) : null;
  },

  create: async (contract: Omit<Contract, 'id'>): Promise<Contract> => {
    const insert = contractToDb(contract) as Omit<DbContract, 'id'>;
    const { data, error } = await supabase
      .from('contracts')
      .insert(insert)
      .select()
      .single();
    if (error) throw new Error(error.message);
    return enrichContract(data as DbContract);
  },

  update: async (id: string, contract: Partial<Contract>): Promise<Contract> => {
    const update = contractToDb(contract);
    const { data, error } = await supabase
      .from('contracts')
      .update(update)
      .eq('id', id)
      .select()
      .single();
    if (error) throw new Error(error.message);
    return enrichContract(data as DbContract);
  },

  subscribe: (onData: () => void) => {
    const channel = supabase
      .channel('contracts-changes')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'contracts' },
        onData
      )
      .subscribe();
    return () => {
      supabase.removeChannel(channel);
    };
  }
};
