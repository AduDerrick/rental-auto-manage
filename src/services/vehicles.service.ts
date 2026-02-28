import type { Vehicle } from '../types';
import { supabase } from '../lib/supabase';
import { dbVehicleToVehicle, vehicleToDb, type DbVehicle } from '../lib/supabase-mappers';

export const vehiclesService = {
  getAll: async (): Promise<Vehicle[]> => {
    const { data, error } = await supabase
      .from('vehicles')
      .select('*')
      .order('created_at', { ascending: false });
    if (error) throw new Error(error.message);
    return (data as DbVehicle[]).map(dbVehicleToVehicle);
  },

  getById: async (id: string): Promise<Vehicle | null> => {
    const { data, error } = await supabase
      .from('vehicles')
      .select('*')
      .eq('id', id)
      .single();
    if (error) {
      if (error.code === 'PGRST116') return null;
      throw new Error(error.message);
    }
    return data ? dbVehicleToVehicle(data as DbVehicle) : null;
  },

  create: async (vehicle: Omit<Vehicle, 'id'>): Promise<Vehicle> => {
    const insert = vehicleToDb(vehicle) as Omit<DbVehicle, 'id'>;
    const { data, error } = await supabase
      .from('vehicles')
      .insert(insert)
      .select()
      .single();
    if (error) throw new Error(error.message);
    return dbVehicleToVehicle(data as DbVehicle);
  },

  update: async (id: string, vehicle: Partial<Vehicle>): Promise<Vehicle> => {
    const update = vehicleToDb(vehicle);
    const { data, error } = await supabase
      .from('vehicles')
      .update(update)
      .eq('id', id)
      .select()
      .single();
    if (error) throw new Error(error.message);
    return dbVehicleToVehicle(data as DbVehicle);
  },

  delete: async (id: string): Promise<void> => {
    const { error } = await supabase.from('vehicles').delete().eq('id', id);
    if (error) throw new Error(error.message);
  },

  subscribe: (onData: (vehicles: Vehicle[]) => void) => {
    const channel = supabase
      .channel('vehicles-changes')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'vehicles' },
        async () => {
          const list = await vehiclesService.getAll();
          onData(list);
        }
      )
      .subscribe();
    return () => {
      supabase.removeChannel(channel);
    };
  }
};
