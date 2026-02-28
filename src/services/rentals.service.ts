import type { Rental } from '../types';
import { supabase } from '../lib/supabase';
import { clientsService } from './clients.service';
import { vehiclesService } from './vehicles.service';
import {
  dbRentalToRental,
  rentalToDb,
  type DbRental
} from '../lib/supabase-mappers';

async function enrichRental(row: DbRental): Promise<Rental> {
  const [client, vehicle] = await Promise.all([
    clientsService.getById(row.client_id),
    vehiclesService.getById(row.vehicle_id)
  ]);
  return dbRentalToRental(row, client ?? undefined, vehicle ?? undefined);
}

export const rentalsService = {
  getAll: async (): Promise<Rental[]> => {
    const { data, error } = await supabase
      .from('rentals')
      .select('*')
      .order('created_at', { ascending: false });
    if (error) throw new Error(error.message);
    const rows = (data as DbRental[]) || [];
    return Promise.all(rows.map(enrichRental));
  },

  getById: async (id: string): Promise<Rental | null> => {
    const { data, error } = await supabase
      .from('rentals')
      .select('*')
      .eq('id', id)
      .single();
    if (error) {
      if (error.code === 'PGRST116') return null;
      throw new Error(error.message);
    }
    return data ? enrichRental(data as DbRental) : null;
  },

  create: async (rental: Omit<Rental, 'id'>): Promise<Rental> => {
    const insert = rentalToDb(rental) as Omit<DbRental, 'id'>;
    const { data, error } = await supabase
      .from('rentals')
      .insert(insert)
      .select()
      .single();
    if (error) throw new Error(error.message);
    return enrichRental(data as DbRental);
  },

  update: async (id: string, rental: Partial<Rental>): Promise<Rental> => {
    const update = rentalToDb(rental);
    const { data, error } = await supabase
      .from('rentals')
      .update(update)
      .eq('id', id)
      .select()
      .single();
    if (error) throw new Error(error.message);
    return enrichRental(data as DbRental);
  },

  delete: async (id: string): Promise<void> => {
    const { error } = await supabase.from('rentals').delete().eq('id', id);
    if (error) throw new Error(error.message);
  },

  getByClientId: async (clientId: string): Promise<Rental[]> => {
    const { data, error } = await supabase
      .from('rentals')
      .select('*')
      .eq('client_id', clientId)
      .order('start_date', { ascending: false });
    if (error) throw new Error(error.message);
    const rows = (data as DbRental[]) || [];
    return Promise.all(rows.map(enrichRental));
  },

  subscribe: (onData: () => void) => {
    const channel = supabase
      .channel('rentals-changes')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'rentals' },
        onData
      )
      .subscribe();
    return () => {
      supabase.removeChannel(channel);
    };
  }
};
