import { useState, useEffect } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { settingsService } from '../services/settings.service';
import { Building2, Globe } from 'lucide-react';

export const Settings = () => {
  const queryClient = useQueryClient();
  const { data: initialSettings, isLoading } = useQuery({
    queryKey: ['settings'],
    queryFn: () => settingsService.get()
  });

  const [settings, setSettings] = useState({
    name: 'Rental Auto',
    address: '',
    phone: '',
    email: '',
    siret: ''
  });

  useEffect(() => {
    if (initialSettings) {
      setSettings({
        name: initialSettings.name,
        address: initialSettings.address,
        phone: initialSettings.phone,
        email: initialSettings.email,
        siret: initialSettings.siret ?? ''
      });
    }
  }, [initialSettings]);

  const updateMutation = useMutation({
    mutationFn: (payload: typeof settings) => settingsService.update(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['settings'] });
    }
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateMutation.mutate(settings);
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <p className="text-gray-600">Chargement des paramètres...</p>
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6 md:mb-8">Paramètres</h1>

      <div className="space-y-6">
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center gap-3 mb-6">
            <Building2 className="w-6 h-6 text-gray-900" />
            <h2 className="text-xl font-semibold text-gray-900">Informations de l'entreprise</h2>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Nom de l'entreprise *
              </label>
              <input
                type="text"
                required
                value={settings.name}
                onChange={(e) => setSettings({ ...settings, name: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Adresse *
              </label>
              <input
                type="text"
                required
                value={settings.address}
                onChange={(e) => setSettings({ ...settings, address: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-transparent"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Téléphone *
                </label>
                <input
                  type="tel"
                  required
                  value={settings.phone}
                  onChange={(e) => setSettings({ ...settings, phone: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Email *
                </label>
                <input
                  type="email"
                  required
                  value={settings.email}
                  onChange={(e) => setSettings({ ...settings, email: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-transparent"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                SIRET
              </label>
              <input
                type="text"
                value={settings.siret}
                onChange={(e) => setSettings({ ...settings, siret: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-transparent"
              />
            </div>

            {updateMutation.isSuccess && (
              <p className="text-green-600 text-sm">Paramètres sauvegardés.</p>
            )}
            {updateMutation.isError && (
              <p className="text-red-600 text-sm">
                {updateMutation.error instanceof Error ? updateMutation.error.message : 'Erreur'}
              </p>
            )}
          </form>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center gap-3 mb-6">
            <Globe className="w-6 h-6 text-gray-900" />
            <h2 className="text-xl font-semibold text-gray-900">Configuration générale</h2>
          </div>
          <p className="text-gray-600">Les options de configuration générale seront disponibles ici.</p>
        </div>

        <div className="pt-4">
          <button
            type="submit"
            onClick={handleSubmit}
            disabled={updateMutation.isPending}
            className="px-6 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors disabled:opacity-50"
          >
            {updateMutation.isPending ? 'Sauvegarde...' : 'Sauvegarder les paramètres'}
          </button>
        </div>
      </div>
    </div>
  );
};
