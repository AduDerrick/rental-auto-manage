import { useEffect } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { vehiclesService } from '../services/vehicles.service';
import { clientsService } from '../services/clients.service';
import { rentalsService } from '../services/rentals.service';
import { contractsService } from '../services/contracts.service';

/**
 * Souscrit aux changements Supabase Realtime et invalide les queries React Query
 * pour garder l'UI synchronisée avec la base (multi-onglets, autre device, etc.).
 */
export function useRealtimeSync() {
  const queryClient = useQueryClient();

  useEffect(() => {
    const unsubVehicles = vehiclesService.subscribe(() => {
      queryClient.invalidateQueries({ queryKey: ['vehicles'] });
      queryClient.invalidateQueries({ queryKey: ['dashboard-stats'] });
      queryClient.invalidateQueries({ queryKey: ['dashboard-chart'] });
    });
    const unsubClients = clientsService.subscribe(() => {
      queryClient.invalidateQueries({ queryKey: ['clients'] });
    });
    const unsubRentals = rentalsService.subscribe(() => {
      queryClient.invalidateQueries({ queryKey: ['rentals'] });
      queryClient.invalidateQueries({ queryKey: ['dashboard-stats'] });
      queryClient.invalidateQueries({ queryKey: ['dashboard-chart'] });
    });
    const unsubContracts = contractsService.subscribe(() => {
      queryClient.invalidateQueries({ queryKey: ['contracts'] });
    });

    return () => {
      unsubVehicles();
      unsubClients();
      unsubRentals();
      unsubContracts();
    };
  }, [queryClient]);
}
