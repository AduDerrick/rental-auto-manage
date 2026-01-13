import { useState } from 'react';
import { Building2, Key, Globe } from 'lucide-react';

export const Settings = () => {
  const [settings, setSettings] = useState({
    companyName: 'Rental Auto',
    address: '123 Rue de la Location, 75001 Paris',
    phone: '+33 1 23 45 67 89',
    email: 'contact@rental-auto.com',
    siret: '123 456 789 00012',
    yousignApiKey: '',
    yousignEnvironment: 'sandbox' as 'production' | 'sandbox'
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // En production, sauvegarder les paramètres
    alert('Paramètres sauvegardés (simulation)');
  };

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Paramètres</h1>

      <div className="space-y-6">
        {/* Informations de l'entreprise */}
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
                value={settings.companyName}
                onChange={(e) => setSettings({ ...settings, companyName: e.target.value })}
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

            <div className="grid grid-cols-2 gap-4">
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
          </form>
        </div>

        {/* Configuration générale */}
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center gap-3 mb-6">
            <Globe className="w-6 h-6 text-gray-900" />
            <h2 className="text-xl font-semibold text-gray-900">Configuration générale</h2>
          </div>
          <p className="text-gray-600">Les options de configuration générale seront disponibles ici.</p>
        </div>

        {/* Intégration Yousign */}
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center gap-3 mb-6">
            <Key className="w-6 h-6 text-gray-900" />
            <h2 className="text-xl font-semibold text-gray-900">Intégration Yousign</h2>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Clé API Yousign
              </label>
              <input
                type="password"
                value={settings.yousignApiKey}
                onChange={(e) => setSettings({ ...settings, yousignApiKey: e.target.value })}
                placeholder="sk_live_..."
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-transparent"
              />
              <p className="mt-1 text-sm text-gray-500">
                Votre clé API Yousign pour l'intégration de la signature électronique
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Environnement
              </label>
              <select
                value={settings.yousignEnvironment}
                onChange={(e) => setSettings({ ...settings, yousignEnvironment: e.target.value as 'production' | 'sandbox' })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-transparent"
              >
                <option value="sandbox">Sandbox (Test)</option>
                <option value="production">Production</option>
              </select>
            </div>

            <div className="pt-4">
              <button
                type="submit"
                className="px-6 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors"
              >
                Sauvegarder les paramètres
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

