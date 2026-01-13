import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { vehiclesService } from '../services/vehicles.service';
import { Plus, Car } from 'lucide-react';

type VehicleStatus = 'all' | 'available' | 'occupied' | 'maintenance';

export const Vehicles = () => {
  const [statusFilter, setStatusFilter] = useState<VehicleStatus>('all');

  const { data: vehicles, isLoading } = useQuery({
    queryKey: ['vehicles'],
    queryFn: () => vehiclesService.getAll()
  });

  const filteredVehicles = vehicles?.filter(vehicle => {
    if (statusFilter === 'all') return true;
    return vehicle.status === statusFilter;
  });

  const getStatusBadge = (status: string) => {
    const styles = {
      available: { bg: 'bg-green-100', text: 'text-green-800', label: 'Disponible' },
      occupied: { bg: 'bg-red-100', text: 'text-red-800', label: 'Occupé' },
      maintenance: { bg: 'bg-orange-100', text: 'text-orange-800', label: 'Maintenance' }
    };
    const style = styles[status as keyof typeof styles] || styles.available;
    return (
      <span className={`px-3 py-1 rounded-full text-xs font-medium ${style.bg} ${style.text}`}>
        {style.label}
      </span>
    );
  };

  if (isLoading) {
    return <div className="text-center py-8">Chargement...</div>;
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Véhicules</h1>
        <button className="flex items-center gap-2 bg-gray-900 text-white px-4 py-2 rounded-lg hover:bg-gray-800 transition-colors">
          <Plus className="w-5 h-5" />
          Ajouter un véhicule
        </button>
      </div>

      {/* Filtres */}
      <div className="mb-6 flex gap-2">
        <button
          onClick={() => setStatusFilter('all')}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
            statusFilter === 'all'
              ? 'bg-gray-900 text-white'
              : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
          }`}
        >
          Tous
        </button>
        <button
          onClick={() => setStatusFilter('available')}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
            statusFilter === 'available'
              ? 'bg-gray-900 text-white'
              : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
          }`}
        >
          Disponible
        </button>
        <button
          onClick={() => setStatusFilter('occupied')}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
            statusFilter === 'occupied'
              ? 'bg-gray-900 text-white'
              : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
          }`}
        >
          Occupé
        </button>
        <button
          onClick={() => setStatusFilter('maintenance')}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
            statusFilter === 'maintenance'
              ? 'bg-gray-900 text-white'
              : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
          }`}
        >
          Maintenance
        </button>
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredVehicles?.map((vehicle) => (
          <div key={vehicle.id} className="bg-white rounded-lg shadow overflow-hidden hover:shadow-lg transition-shadow">
            {/* Image placeholder */}
            <div className="h-48 bg-gray-200 flex items-center justify-center">
              <Car className="w-16 h-16 text-gray-400" />
            </div>
            
            <div className="p-6">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h3 className="text-xl font-semibold text-gray-900">
                    {vehicle.brand} {vehicle.model}
                  </h3>
                  <p className="text-sm text-gray-500 mt-1">
                    {vehicle.year} • {vehicle.color}
                  </p>
                </div>
                {getStatusBadge(vehicle.status)}
              </div>
              
              <div className="mt-4 space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Immatriculation:</span>
                  <span className="font-medium text-gray-900">{vehicle.registration}</span>
                </div>
                {vehicle.mileage && (
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Kilométrage:</span>
                    <span className="font-medium text-gray-900">{vehicle.mileage.toLocaleString('fr-FR')} km</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

