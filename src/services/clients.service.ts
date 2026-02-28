import type { Client } from '../types';
import { supabase } from '../lib/supabase';
import { dbClientToClient, clientToDb, type DbClient } from '../lib/supabase-mappers';

export const clientsService = {
  getAll: async (): Promise<Client[]> => {
    const { data, error } = await supabase
      .from('clients')
      .select('*')
      .order('created_at', { ascending: false });
    if (error) throw new Error(error.message);
    return (data as DbClient[]).map(dbClientToClient);
  },

  getById: async (id: string): Promise<Client | null> => {
    const { data, error } = await supabase
      .from('clients')
      .select('*')
      .eq('id', id)
      .single();
    if (error) {
      if (error.code === 'PGRST116') return null;
      throw new Error(error.message);
    }
    return data ? dbClientToClient(data as DbClient) : null;
  },

  create: async (client: Omit<Client, 'id'>): Promise<Client> => {
    const insert = clientToDb(client) as Omit<DbClient, 'id'>;
    const { data, error } = await supabase
      .from('clients')
      .insert(insert)
      .select()
      .single();
    if (error) throw new Error(error.message);
    return dbClientToClient(data as DbClient);
  },

  update: async (id: string, client: Partial<Client>): Promise<Client> => {
    const update = clientToDb(client);
    const { data, error } = await supabase
      .from('clients')
      .update(update)
      .eq('id', id)
      .select()
      .single();
    if (error) throw new Error(error.message);
    return dbClientToClient(data as DbClient);
  },

  delete: async (id: string): Promise<void> => {
    const { error } = await supabase.from('clients').delete().eq('id', id);
    if (error) throw new Error(error.message);
  },

  subscribe: (onData: (clients: Client[]) => void) => {
    const channel = supabase
      .channel('clients-changes')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'clients' },
        async () => {
          const list = await clientsService.getAll();
          onData(list);
        }
      )
      .subscribe();
    return () => {
      supabase.removeChannel(channel);
    };
  }
};
