import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

export const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await login(email, password);
      navigate('/');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Une erreur est survenue');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex bg-white">
      {/* Panneau gauche - 40% */}
      <div className="w-[40%] bg-gray-800 rounded-r-3xl flex items-center justify-center relative overflow-hidden">
        <div className="flex flex-col items-center z-10">
          {/* Cercle blanc avec logo */}
          <div className="w-48 h-48 bg-white rounded-full flex items-center justify-center mb-6 shadow-lg">
            <img
            style={{ borderRadius: '50%' }}
              src="/Logorentalauto.jpg" 
              alt="Rental Auto Logo" 
              className="w-40 h-40 object-contain"
            />
          </div>
          {/* Titre RENTAL AUTO */}
          <h1 className="text-4xl font-bold text-white mb-2">RENTAL AUTO</h1>
          {/* Slogan */}
          <p className="text-lg text-white/80 font-light">Plateforme de Gestion locative</p>
        </div>
      </div>

      {/* Panneau droit - 60% */}
      <div className="flex-1 flex items-center justify-center bg-white">
        <div className="w-full max-w-md bg-white rounded-3xl p-12 shadow-lg">
          {/* Titre Bienvenue */}
          <h2 className="text-4xl font-bold text-black mb-12">Bienvenue</h2>

          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Champ Email */}
            <div>
              <label htmlFor="email" className="block text-black font-medium mb-2">
                Adresse email
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-transparent border-0 border-b-2 border-black/20 focus:border-black focus:outline-none pb-2 text-black placeholder-black/40"
                placeholder=""
                required
              />
            </div>

            {/* Champ Mot de passe */}
            <div>
              <label htmlFor="password" className="block text-black font-medium mb-2">
                Mot de passe
              </label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-transparent border-0 border-b-2 border-black/20 focus:border-black focus:outline-none pb-2 text-black placeholder-black/40"
                placeholder=""
                required
              />
            </div>

            {/* Lien Mot de passe oublié */}
            <div className="text-right">
              <a href="#" className="text-sm text-gray-400 hover:text-gray-600 transition-colors">
                Mot de passe oublié ?
              </a>
            </div>

            {/* Message d'erreur */}
            {error && (
              <div className="p-3 bg-red-50 border border-red-200 text-red-700 rounded-lg text-sm">
                {error}
              </div>
            )}

            {/* Bouton Connexion */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-white border-2 border-black text-black font-bold py-4 px-6 rounded-xl shadow-md hover:shadow-lg transition-shadow disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Connexion...' : 'Connexion'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

