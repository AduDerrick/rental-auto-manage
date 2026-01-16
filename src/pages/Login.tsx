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
    <div className="min-h-screen flex flex-col lg:flex-row bg-white">
      {/* Panneau gauche - 40% */}
      <div className="hidden md:flex w-full lg:w-[40%] bg-gray-800 lg:rounded-r-3xl flex items-center justify-center relative overflow-hidden py-12 md:py-0">
        <div className="flex flex-col items-center z-10 px-4">
          {/* Cercle blanc avec logo */}
          <div className="w-32 h-32 md:w-40 md:h-40 lg:w-48 lg:h-48 bg-white rounded-full flex items-center justify-center mb-4 md:mb-6 shadow-lg">
            <img
              style={{ borderRadius: '50%' }}
              src="/Logorentalauto.jpg" 
              alt="Rental Auto Logo" 
              className="w-28 h-28 md:w-36 md:h-36 lg:w-40 lg:h-40 object-contain"
            />
          </div>
          {/* Titre RENTAL AUTO */}
          <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-2 text-center">RENTAL AUTO</h1>
          {/* Slogan */}
          <p className="text-base md:text-lg text-white/80 font-light text-center px-4">Plateforme de Gestion locative</p>
        </div>
      </div>

      {/* Panneau droit - 60% */}
      <div className="flex-1 flex items-center justify-center bg-white py-8 md:py-12 lg:py-0">
        <div className="w-full max-w-md bg-white rounded-3xl p-6 md:p-8 lg:p-12 shadow-lg mx-4 md:mx-0">
          {/* Logo mobile - visible uniquement sur mobile */}
          <div className="flex md:hidden justify-center mb-6">
            <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center shadow-lg border-2 border-gray-200">
              <img
                style={{ borderRadius: '50%' }}
                src="/Logorentalauto.jpg" 
                alt="Rental Auto Logo" 
                className="w-20 h-20 object-contain"
              />
            </div>
          </div>
          
          {/* Titre Bienvenue */}
          <h2 className="text-3xl md:text-4xl font-bold text-black mb-8 md:mb-12 text-center md:text-left">Bienvenue</h2>

          <form onSubmit={handleSubmit} className="space-y-6 md:space-y-8">
            {/* Champ Email */}
            <div>
              <label htmlFor="email" className="block text-black font-medium mb-2 text-sm md:text-base">
                Adresse email
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-transparent border-0 border-b-2 border-black/20 focus:border-black focus:outline-none pb-2 text-black placeholder-black/40 text-sm md:text-base"
                placeholder=""
                required
              />
            </div>

            {/* Champ Mot de passe */}
            <div>
              <label htmlFor="password" className="block text-black font-medium mb-2 text-sm md:text-base">
                Mot de passe
              </label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-transparent border-0 border-b-2 border-black/20 focus:border-black focus:outline-none pb-2 text-black placeholder-black/40 text-sm md:text-base"
                placeholder=""
                required
              />
            </div>

            {/* Lien Mot de passe oublié */}
            <div className="text-right">
              <a href="#" className="text-xs md:text-sm text-gray-400 hover:text-gray-600 transition-colors">
                Mot de passe oublié ?
              </a>
            </div>

            {/* Message d'erreur */}
            {error && (
              <div className="p-3 bg-red-50 border border-red-200 text-red-700 rounded-lg text-xs md:text-sm">
                {error}
              </div>
            )}

            {/* Bouton Connexion */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-white border-2 border-black text-black font-bold py-3 md:py-4 px-6 rounded-xl shadow-md hover:shadow-lg transition-shadow disabled:opacity-50 disabled:cursor-not-allowed text-sm md:text-base"
            >
              {loading ? 'Connexion...' : 'Connexion'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

