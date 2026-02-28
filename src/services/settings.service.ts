import type { CompanySettings } from '../types';
import { supabase } from '../lib/supabase';

type DbSettings = {
  id: string;
  name: string;
  address: string;
  phone: string;
  email: string;
  siret: string | null;
};

function dbToSettings(row: DbSettings): CompanySettings {
  return {
    name: row.name,
    address: row.address,
    phone: row.phone,
    email: row.email,
    siret: row.siret ?? undefined
  };
}

export const settingsService = {
  get: async (): Promise<CompanySettings> => {
    const { data, error } = await supabase
      .from('company_settings')
      .select('*')
      .limit(1)
      .single();
    if (error) {
      if (error.code === 'PGRST116') {
        return {
          name: 'Rental Auto',
          address: '',
          phone: '',
          email: ''
        };
      }
      throw new Error(error.message);
    }
    return dbToSettings(data as DbSettings);
  },

  update: async (settings: Partial<CompanySettings>): Promise<CompanySettings> => {
    const { data: existing } = await supabase
      .from('company_settings')
      .select('id')
      .limit(1)
      .single();
    const payload: Partial<DbSettings> = {};
    if (settings.name !== undefined) payload.name = settings.name;
    if (settings.address !== undefined) payload.address = settings.address;
    if (settings.phone !== undefined) payload.phone = settings.phone;
    if (settings.email !== undefined) payload.email = settings.email;
    if (settings.siret !== undefined) payload.siret = settings.siret ?? null;
    if (existing?.id) {
      const { data, error } = await supabase
        .from('company_settings')
        .update(payload)
        .eq('id', existing.id)
        .select()
        .single();
      if (error) throw new Error(error.message);
      return dbToSettings(data as DbSettings);
    } else {
      const { data, error } = await supabase
        .from('company_settings')
        .insert({
          name: payload.name ?? 'Rental Auto',
          address: payload.address ?? '',
          phone: payload.phone ?? '',
          email: payload.email ?? '',
          siret: payload.siret ?? null
        })
        .select()
        .single();
      if (error) throw new Error(error.message);
      return dbToSettings(data as DbSettings);
    }
  }
};
