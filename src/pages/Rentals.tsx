import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { rentalsService } from '../services/rentals.service';
import { clientsService } from '../services/clients.service';
import { vehiclesService } from '../services/vehicles.service';
import type { Rental, Client } from '../types';
import { Plus, Download, Upload, Edit, Eye } from 'lucide-react';

type RentalStatus = 'all' | 'active' | 'passed' | 'pending' | 'returned';

export const Rentals = () => {
  const [statusFilter, setStatusFilter] = useState<RentalStatus>('all');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isClientModalOpen, setIsClientModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [selectedClient, setSelectedClient] = useState<Client | null>(null);
  const [selectedRental, setSelectedRental] = useState<Rental | null>(null);

  const { data: rentals, isLoading } = useQuery({
    queryKey: ['rentals'],
    queryFn: () => rentalsService.getAll()
  });

  const filteredRentals = rentals?.filter(rental => {
    if (statusFilter === 'all') return true;
    if (statusFilter === 'returned') return rental.isReturned === true;
    return rental.status === statusFilter;
  });

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('fr-FR');
  };

  const calculateDays = (startDate: string, endDate: string): number => {
    const start = new Date(startDate);
    const end = new Date(endDate);
    const diffTime = Math.abs(end.getTime() - start.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const getStatusBadge = (status: string, isReturned?: boolean) => {
    if (isReturned) {
      return (
        <span className="px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
          Restitué
        </span>
      );
    }
    if (status === 'active') {
      return (
        <span className="px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
          Actif
        </span>
      );
    }
    if (status === 'pending') {
      return (
        <span className="px-2 py-1 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
          En attente
        </span>
      );
    }
    // Par défaut, afficher "En attente"
    return (
      <span className="px-2 py-1 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
        En attente
      </span>
    );
  };

  const getDepositBadge = (status: string) => {
    if (status === 'paid') {
      return (
        <span className="px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
          Payé
        </span>
      );
    } else if (status === 'none') {
      return (
        <span className="px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
          Sans
        </span>
      );
    } else {
      return (
        <span className="px-2 py-1 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
          En attente
        </span>
      );
    }
  };

  const handleClientClick = async (clientId: string) => {
    const client = await clientsService.getById(clientId);
    if (client) {
      setSelectedClient(client);
      setIsClientModalOpen(true);
    }
  };

  const handleEditRental = (rental: Rental) => {
    setSelectedRental(rental);
    setIsEditModalOpen(true);
  };

  const handleViewRental = (rental: Rental) => {
    setSelectedRental(rental);
    setIsViewModalOpen(true);
  };

  if (isLoading) {
    return <div className="text-center py-8">Chargement...</div>;
  }

  return (
    <div>
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900">Locations</h1>
        <div className="flex flex-wrap gap-2 md:gap-3 w-full sm:w-auto">
          <button className="flex items-center gap-2 border border-gray-300 text-gray-700 px-3 md:px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors text-sm">
            <Upload className="w-4 h-4" />
            <span className="hidden sm:inline">Importer</span>
          </button>
          <button className="flex items-center gap-2 border border-gray-300 text-gray-700 px-3 md:px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors text-sm">
            <Download className="w-4 h-4" />
            <span className="hidden sm:inline">Exporter</span>
          </button>
          <button
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-2 bg-gray-900 text-white px-3 md:px-4 py-2 rounded-lg hover:bg-gray-800 transition-colors text-sm"
          >
            <Plus className="w-5 h-5" />
            <span className="hidden sm:inline">Ajouter une location</span>
            <span className="sm:hidden">Ajouter</span>
          </button>
        </div>
      </div>

      {/* Filtres */}
      <div className="mb-6 flex flex-wrap gap-2">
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
          onClick={() => setStatusFilter('active')}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
            statusFilter === 'active'
              ? 'bg-gray-900 text-white'
              : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
          }`}
        >
          Actif
        </button>
        <button
          onClick={() => setStatusFilter('passed')}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
            statusFilter === 'passed'
              ? 'bg-gray-900 text-white'
              : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
          }`}
        >
          Passée
        </button>
        <button
          onClick={() => setStatusFilter('pending')}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
            statusFilter === 'pending'
              ? 'bg-gray-900 text-white'
              : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
          }`}
        >
          En attente
        </button>
        <button
          onClick={() => setStatusFilter('returned')}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
            statusFilter === 'returned'
              ? 'bg-gray-900 text-white'
              : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
          }`}
        >
          Restitué
        </button>
      </div>

      <div className="bg-white rounded-lg shadow overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-3 md:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Client
              </th>
              <th className="px-3 md:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Période
              </th>
              <th className="px-3 md:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Jours
              </th>
              <th className="px-3 md:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Véhicule loué
              </th>
              <th className="px-3 md:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Montant
              </th>
              <th className="px-3 md:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Caution
              </th>
              <th className="px-3 md:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Statut
              </th>
              <th className="px-3 md:px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {filteredRentals?.map((rental) => {
              const days = calculateDays(rental.startDate, rental.endDate);
              return (
                <tr key={rental.id} className={`hover:bg-gray-50 ${rental.isReturned ? 'bg-green-50' : ''}`}>
                  <td className="px-3 md:px-6 py-4 whitespace-nowrap">
                    <button
                      onClick={() => handleClientClick(rental.clientId)}
                      className="text-sm font-medium text-blue-600 hover:text-blue-900 hover:underline"
                    >
                      {rental.client ? `${rental.client.firstName} ${rental.client.lastName}` : 'N/A'}
                    </button>
                  </td>
                  <td className="px-3 md:px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">
                      {formatDate(rental.startDate)} - {formatDate(rental.endDate)}
                    </div>
                  </td>
                  <td className="px-3 md:px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900">
                      {days} jour{days > 1 ? 's' : ''}
                    </div>
                  </td>
                  <td className="px-3 md:px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">
                      {rental.vehicle ? `${rental.vehicle.brand} ${rental.vehicle.model}` : 'N/A'}
                    </div>
                    <div className="text-sm text-gray-500">
                      {rental.vehicle?.registration}
                    </div>
                  </td>
                  <td className="px-3 md:px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900">
                      {rental.totalPrice ? `${rental.totalPrice} €` : '-'}
                    </div>
                  </td>
                  <td className="px-3 md:px-6 py-4 whitespace-nowrap">
                    {getDepositBadge(rental.depositStatus)}
                  </td>
                  <td className="px-3 md:px-6 py-4 whitespace-nowrap">
                    {getStatusBadge(rental.status, rental.isReturned)}
                  </td>
                  <td className="px-3 md:px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <div className="flex justify-end gap-2">
                      <button
                        onClick={() => handleViewRental(rental)}
                        className="text-gray-600 hover:text-gray-900"
                        title="Voir les détails"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleEditRental(rental)}
                        className="text-blue-600 hover:text-blue-900"
                        title="Modifier"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
          </table>
        </div>
      </div>

      {isModalOpen && (
        <RentalModal onClose={() => setIsModalOpen(false)} />
      )}

      {isClientModalOpen && selectedClient && (
        <ClientRentalsModal
          client={selectedClient}
          onClose={() => {
            setIsClientModalOpen(false);
            setSelectedClient(null);
          }}
        />
      )}

      {isEditModalOpen && selectedRental && (
        <EditRentalModal
          rental={selectedRental}
          onClose={() => {
            setIsEditModalOpen(false);
            setSelectedRental(null);
          }}
        />
      )}

      {isViewModalOpen && selectedRental && (
        <ViewRentalModal
          rental={selectedRental}
          onClose={() => {
            setIsViewModalOpen(false);
            setSelectedRental(null);
          }}
        />
      )}
    </div>
  );
};

interface RentalModalProps {
  onClose: () => void;
}

const RentalModal = ({ onClose }: RentalModalProps) => {
  const [formData, setFormData] = useState({
    clientId: '',
    vehicleId: '',
    startDate: '',
    endDate: '',
    deposit: '',
    depositStatus: 'pending' as 'paid' | 'pending' | 'none',
    status: 'pending' as 'active' | 'passed' | 'pending',
    totalPrice: ''
  });

  const { data: clients } = useQuery({
    queryKey: ['clients'],
    queryFn: () => clientsService.getAll()
  });

  const { data: vehicles } = useQuery({
    queryKey: ['vehicles'],
    queryFn: () => vehiclesService.getAll()
  });

  const queryClient = useQueryClient();

  const createMutation = useMutation({
    mutationFn: () => rentalsService.create({
      ...formData,
      deposit: Number(formData.deposit),
      totalPrice: formData.totalPrice ? Number(formData.totalPrice) : undefined
    }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['rentals'] });
      onClose();
    }
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    createMutation.mutate();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg p-4 md:p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-4">Ajouter une location</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Client *</label>
              <select
                required
                value={formData.clientId}
                onChange={(e) => setFormData({ ...formData, clientId: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900"
              >
                <option value="">Sélectionner un client</option>
                {clients?.map(client => (
                  <option key={client.id} value={client.id}>
                    {client.firstName} {client.lastName}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Véhicule *</label>
              <select
                required
                value={formData.vehicleId}
                onChange={(e) => setFormData({ ...formData, vehicleId: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900"
              >
                <option value="">Sélectionner un véhicule</option>
                {vehicles?.map(vehicle => (
                  <option key={vehicle.id} value={vehicle.id}>
                    {vehicle.brand} {vehicle.model} - {vehicle.registration}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Date de début *</label>
              <input
                type="date"
                required
                value={formData.startDate}
                onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Date de fin *</label>
              <input
                type="date"
                required
                value={formData.endDate}
                onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900"
              />
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Caution (€) *</label>
              <input
                type="number"
                required
                value={formData.deposit}
                onChange={(e) => setFormData({ ...formData, deposit: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Statut caution *</label>
              <select
                required
                value={formData.depositStatus}
                onChange={(e) => setFormData({ ...formData, depositStatus: e.target.value as 'paid' | 'pending' | 'none' })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900"
              >
                <option value="paid">Payé</option>
                <option value="pending">En attente</option>
                <option value="none">Sans</option>
              </select>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Statut *</label>
              <select
                required
                value={formData.status}
                onChange={(e) => setFormData({ ...formData, status: e.target.value as 'active' | 'passed' | 'pending' })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900"
              >
                <option value="pending">En attente</option>
                <option value="active">Actif</option>
                <option value="passed">Passée</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Prix total (€)</label>
              <input
                type="number"
                value={formData.totalPrice}
                onChange={(e) => setFormData({ ...formData, totalPrice: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900"
              />
            </div>
          </div>
          <div className="flex justify-end gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
            >
              Annuler
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800"
            >
              Créer
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

interface ClientRentalsModalProps {
  client: Client;
  onClose: () => void;
}

const ClientRentalsModal = ({ client, onClose }: ClientRentalsModalProps) => {
  const { data: clientRentals, isLoading } = useQuery({
    queryKey: ['rentals', 'client', client.id],
    queryFn: () => rentalsService.getByClientId(client.id)
  });

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('fr-FR');
  };

  const calculateDays = (startDate: string, endDate: string): number => {
    const start = new Date(startDate);
    const end = new Date(endDate);
    const diffTime = Math.abs(end.getTime() - start.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg p-4 md:p-6 w-full max-w-4xl max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900">Profil client et locations</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Informations client */}
        <div className="mb-6 pb-6 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Informations client</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-500 mb-1">Nom complet</label>
              <p className="text-sm text-gray-900">{client.firstName} {client.lastName}</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-500 mb-1">Date de naissance</label>
              <p className="text-sm text-gray-900">{new Date(client.dateOfBirth).toLocaleDateString('fr-FR')}</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-500 mb-1">Email</label>
              <p className="text-sm text-gray-900">{client.email || '-'}</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-500 mb-1">Téléphone</label>
              <p className="text-sm text-gray-900">{client.phone || '-'}</p>
            </div>
            <div className="col-span-2">
              <label className="block text-sm font-medium text-gray-500 mb-1">Adresse</label>
              <p className="text-sm text-gray-900">{client.address}</p>
            </div>
          </div>
        </div>

        {/* Historique des locations */}
        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Historique des locations</h3>
          {isLoading ? (
            <div className="text-center py-4">Chargement...</div>
          ) : clientRentals && clientRentals.length > 0 ? (
            <div className="space-y-4">
              {clientRentals.map((rental) => {
                const days = calculateDays(rental.startDate, rental.endDate);
                return (
                  <div key={rental.id} className="border border-gray-200 rounded-lg p-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-500 mb-1">Véhicule</label>
                        <p className="text-sm text-gray-900">
                          {rental.vehicle ? `${rental.vehicle.brand} ${rental.vehicle.model}` : 'N/A'}
                        </p>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-500 mb-1">Période</label>
                        <p className="text-sm text-gray-900">
                          {formatDate(rental.startDate)} - {formatDate(rental.endDate)}
                        </p>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-500 mb-1">Durée</label>
                        <p className="text-sm text-gray-900">{days} jour{days > 1 ? 's' : ''}</p>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-500 mb-1">Montant</label>
                        <p className="text-sm text-gray-900">{rental.totalPrice ? `${rental.totalPrice} €` : '-'}</p>
                      </div>
                      {rental.comment && (
                        <div className="col-span-2">
                          <label className="block text-sm font-medium text-gray-500 mb-1">Commentaire</label>
                          <p className="text-sm text-gray-900">{rental.comment}</p>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <p className="text-sm text-gray-500">Aucune location enregistrée</p>
          )}
        </div>

        <div className="flex justify-end pt-4 mt-6 border-t border-gray-200">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800"
          >
            Fermer
          </button>
        </div>
      </div>
    </div>
  );
};

interface EditRentalModalProps {
  rental: Rental;
  onClose: () => void;
}

const EditRentalModal = ({ rental, onClose }: EditRentalModalProps) => {
  const [formData, setFormData] = useState({
    isReturned: rental.isReturned || false,
    comment: rental.comment || ''
  });

  const queryClient = useQueryClient();

  const updateMutation = useMutation({
    mutationFn: () => rentalsService.update(rental.id, {
      isReturned: formData.isReturned,
      comment: formData.comment
    }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['rentals'] });
      onClose();
    }
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateMutation.mutate();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg p-4 md:p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-4">Modifier la location</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={formData.isReturned}
                onChange={(e) => setFormData({ ...formData, isReturned: e.target.checked })}
                className="w-4 h-4 text-gray-900 border-gray-300 rounded focus:ring-gray-900"
              />
              <span className="text-sm font-medium text-gray-700">Véhicule restitué</span>
            </label>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Commentaire</label>
            <textarea
              value={formData.comment}
              onChange={(e) => setFormData({ ...formData, comment: e.target.value })}
              rows={4}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-transparent"
              placeholder="Ajouter un commentaire sur cette location..."
            />
          </div>

          <div className="flex justify-end gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
            >
              Annuler
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800"
            >
              Enregistrer
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

interface ViewRentalModalProps {
  rental: Rental;
  onClose: () => void;
}

const ViewRentalModal = ({ rental, onClose }: ViewRentalModalProps) => {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('fr-FR');
  };

  const calculateDays = (startDate: string, endDate: string): number => {
    const start = new Date(startDate);
    const end = new Date(endDate);
    const diffTime = Math.abs(end.getTime() - start.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const days = calculateDays(rental.startDate, rental.endDate);

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg p-4 md:p-6 w-full max-w-3xl max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900">Détails de la location</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="space-y-6">
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Informations client</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-500 mb-1">Nom complet</label>
                <p className="text-sm text-gray-900">
                  {rental.client ? `${rental.client.firstName} ${rental.client.lastName}` : 'N/A'}
                </p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-500 mb-1">Email</label>
                <p className="text-sm text-gray-900">{rental.client?.email || '-'}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-500 mb-1">Téléphone</label>
                <p className="text-sm text-gray-900">{rental.client?.phone || '-'}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-500 mb-1">Adresse</label>
                <p className="text-sm text-gray-900">{rental.client?.address || '-'}</p>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Informations véhicule</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-500 mb-1">Véhicule</label>
                <p className="text-sm text-gray-900">
                  {rental.vehicle ? `${rental.vehicle.brand} ${rental.vehicle.model}` : 'N/A'}
                </p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-500 mb-1">Immatriculation</label>
                <p className="text-sm text-gray-900">{rental.vehicle?.registration || '-'}</p>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Informations location</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-500 mb-1">Date de début</label>
                <p className="text-sm text-gray-900">{formatDate(rental.startDate)}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-500 mb-1">Date de fin</label>
                <p className="text-sm text-gray-900">{formatDate(rental.endDate)}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-500 mb-1">Durée</label>
                <p className="text-sm text-gray-900">{days} jour{days > 1 ? 's' : ''}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-500 mb-1">Montant total</label>
                <p className="text-sm font-medium text-gray-900">{rental.totalPrice ? `${rental.totalPrice} €` : '-'}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-500 mb-1">Caution</label>
                <p className="text-sm text-gray-900">{rental.deposit} €</p>
                <span className={`inline-block mt-1 px-2 py-1 rounded-full text-xs font-medium ${
                  rental.depositStatus === 'paid' 
                    ? 'bg-green-100 text-green-800' 
                    : 'bg-yellow-100 text-yellow-800'
                }`}>
                  {rental.depositStatus === 'paid' ? 'Payée' : 'En attente'}
                </span>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-500 mb-1">Statut</label>
                <div className="mt-1">
                  {rental.isReturned ? (
                    <span className="px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                      Restitué
                    </span>
                  ) : (
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      rental.status === 'active' 
                        ? 'bg-green-100 text-green-800' 
                        : rental.status === 'passed' 
                        ? 'bg-gray-100 text-gray-800' 
                        : 'bg-yellow-100 text-yellow-800'
                    }`}>
                      {rental.status === 'active' ? 'Actif' : rental.status === 'passed' ? 'Passée' : 'En attente'}
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>

          {rental.comment && (
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Commentaire</h3>
              <div className="bg-gray-50 rounded-lg p-4">
                <p className="text-sm text-gray-900">{rental.comment}</p>
              </div>
            </div>
          )}

          <div className="flex justify-end pt-4 border-t border-gray-200">
            <button
              onClick={onClose}
              className="px-4 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800"
            >
              Fermer
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};