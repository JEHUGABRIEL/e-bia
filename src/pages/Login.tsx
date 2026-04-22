import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Music, Chrome, Mail, Lock, User, ArrowRight, X, Facebook } from 'lucide-react';
import { signInWithGoogle, signInWithFacebook, loginWithEmail, registerWithEmail, updateProfile } from '../lib/firebase';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { useAppState } from '../context/AppStateContext';

export default function Login() {
  const { user, authReady, loginDemo } = useAppState();
  const navigate = useNavigate();
  const location = useLocation();
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (authReady && user) {
      const from = (location.state as any)?.from?.pathname || "/me";
      navigate(from, { replace: true });
    }
  }, [user, authReady, navigate, location]);

  const handleGoogleLogin = async () => {
    if (loading) return;
    try {
      setLoading(true);
      setError(null);
      await signInWithGoogle();
    } catch (err: any) {
      if (err.code !== 'auth/popup-closed-by-user') {
        setError(err.message);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleFacebookLogin = async () => {
    if (loading) return;
    try {
      setLoading(true);
      setError(null);
      await signInWithFacebook();
    } catch (err: any) {
      if (err.code !== 'auth/popup-closed-by-user') {
        setError(err.message);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (loading) return;
    
    setError(null);
    setLoading(true);

    try {
      if (isLogin) {
        await loginWithEmail(email, password);
      } else {
        const credential = await registerWithEmail(email, password);
        if (name.trim()) {
           await updateProfile(credential.user, { displayName: name });
        }
      }
    } catch (err: any) {
      setError(err.message);
      setLoading(false); // Only reset on error, success will trigger effect/navigate
    }
  };

  return (
    <div className="min-h-screen bg-white dark:bg-[#080808] flex transition-colors overflow-hidden">
      {/* Decorative Side */}
      <div className="hidden lg:flex w-1/2 bg-primary relative items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="/artists/idylle-mamba.png" 
            alt="Centrafrique Music" 
            className="w-full h-full object-cover opacity-30 mix-blend-overlay grayscale"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary/80 to-secondary/40" />
        </div>
        
        <div className="relative z-10 text-white p-20 max-w-2xl">
          <Link to="/" className="absolute top-12 left-12 w-12 h-12 bg-white/10 hover:bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center transition-all group lg:hidden">
            <X className="text-white group-hover:rotate-90 transition-transform" />
          </Link>

          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-4 mb-8"
          >
            <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center shadow-xl rotate-3">
              <Music className="text-primary" size={32} />
            </div>
            <h2 className="text-4xl font-display uppercase tracking-widest italic">E-BIA</h2>
          </motion.div>
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-6xl font-display uppercase leading-none tracking-tighter mb-8 italic"
          >
            Vibrez au rythme de la <span className="text-secondary">RCA</span>
          </motion.h3>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-xl font-light text-white/80 leading-relaxed mb-12"
          >
            La première plateforme au monde dédiée exclusivement à la musique centrafricaine. Connectez-vous pour soutenir vos artistes locaux.
          </motion.p>
          
          <div className="grid grid-cols-2 gap-8 text-xs font-bold uppercase tracking-[0.2em] opacity-60">
            <div className="flex items-center gap-3"><ArrowRight size={14} /> +100 Artistes</div>
            <div className="flex items-center gap-3"><ArrowRight size={14} /> +5000 Titres</div>
          </div>
        </div>
      </div>

      {/* Form Side */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 md:p-20 relative">
        <Link to="/" className="absolute top-8 right-8 w-12 h-12 bg-zinc-100 dark:bg-zinc-900 hover:bg-zinc-200 dark:hover:bg-zinc-800 rounded-full flex items-center justify-center transition-all group z-50 dark:text-white">
          <X className="text-zinc-500 dark:text-zinc-400 group-hover:rotate-90 transition-transform" />
        </Link>
        
        <div className="absolute top-20 right-20 w-64 h-64 bg-primary/5 rounded-full blur-[80px]" />
        <div className="absolute bottom-20 left-20 w-64 h-64 bg-secondary/5 rounded-full blur-[80px]" />

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md relative z-10"
        >
          <div className="mb-12">
            <h1 className="text-4xl font-display uppercase tracking-tighter mb-2 italic text-zinc-900 dark:text-white">
              {isLogin ? 'Bon retour !' : 'Nouveau compte'}
            </h1>
            <p className="text-zinc-500 font-light">
              {isLogin 
                ? 'Accédez à votre bibliothèque musicale centrafricaine.' 
                : 'Créez votre profil auditeur gratuitement en quelques secondes.'
              }
            </p>
          </div>

          {error && (
            <div className="mb-8 p-4 bg-red-50 dark:bg-red-950/20 border border-red-100 dark:border-red-900/50 rounded-2xl text-red-600 text-xs font-bold uppercase tracking-widest text-center">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <AnimatePresence mode="wait">
              {!isLogin && (
                <motion.div 
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                >
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-zinc-400 mb-2 ml-4">Nom complet</label>
                  <div className="relative group">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-300 group-focus-within:text-primary transition-colors" size={18} />
                    <input 
                      type="text" 
                      required 
                      className="w-full bg-zinc-50 dark:bg-zinc-900/50 border border-zinc-100 dark:border-zinc-800 py-4 pl-12 pr-6 rounded-2xl focus:outline-none focus:border-primary transition-all font-medium text-zinc-900 dark:text-white placeholder-zinc-400 dark:placeholder-zinc-600"
                      placeholder="Jean-Pierre"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                    />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div>
              <label className="block text-[10px] font-bold uppercase tracking-widest text-zinc-400 mb-2 ml-4">Email</label>
              <div className="relative group">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-300 group-focus-within:text-primary transition-colors" size={18} />
                <input 
                  type="email" 
                  required 
                  className="w-full bg-zinc-50 dark:bg-zinc-900/50 border border-zinc-100 dark:border-zinc-800 py-4 pl-12 pr-6 rounded-2xl focus:outline-none focus:border-primary transition-all font-medium text-zinc-900 dark:text-white placeholder-zinc-400 dark:placeholder-zinc-600"
                  placeholder="nom@exemple.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>

            <div>
              <label className="block text-[10px] font-bold uppercase tracking-widest text-zinc-400 mb-2 ml-4">Mot de passe</label>
              <div className="relative group">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-300 group-focus-within:text-primary transition-colors" size={18} />
                <input 
                  type="password" 
                  required 
                  className="w-full bg-zinc-50 dark:bg-zinc-900/50 border border-zinc-100 dark:border-zinc-800 py-4 pl-12 pr-6 rounded-2xl focus:outline-none focus:border-primary transition-all font-medium text-zinc-900 dark:text-white placeholder-zinc-400 dark:placeholder-zinc-600"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
            </div>

            <button 
              disabled={loading}
              className="w-full py-5 bg-primary text-white font-bold uppercase tracking-widest text-[11px] rounded-2xl shadow-xl shadow-primary/20 hover:scale-[1.02] active:scale-95 transition-all disabled:opacity-50"
            >
              {loading ? 'Chargement...' : (isLogin ? 'Se connecter' : 'Créer un compte')}
            </button>
          </form>

          <div className="relative my-10 text-center">
            <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-px bg-zinc-100 dark:bg-zinc-800" />
            <span className="relative bg-white dark:bg-[#080808] px-4 text-[10px] uppercase font-bold text-zinc-400 tracking-widest">Ou continuer avec</span>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <button 
              onClick={handleGoogleLogin}
              className="flex items-center justify-center gap-3 py-4 bg-white dark:bg-[#080808] border border-zinc-200 dark:border-zinc-800 rounded-2xl hover:bg-zinc-50 dark:hover:bg-zinc-900 transition-all shadow-sm dark:text-white"
            >
              <Chrome size={18} className="text-[#DB4437]" />
              <span className="text-[10px] font-bold uppercase tracking-widest">Google</span>
            </button>
            <button 
              onClick={handleFacebookLogin}
              className="flex items-center justify-center gap-3 py-4 bg-[#1877F2] text-white rounded-2xl hover:bg-[#1877F2]/90 transition-all shadow-lg shadow-amber-500/20"
            >
              <Facebook size={18} fill="white" />
              <span className="text-[10px] font-bold uppercase tracking-widest">Facebook</span>
            </button>
          </div>

          {/* Bouton Mode Démo */}
          <button
            onClick={() => { loginDemo(); navigate('/me'); }}
            className="mt-4 w-full flex items-center justify-center gap-3 py-4 border-2 border-dashed border-zinc-300 dark:border-zinc-700 rounded-2xl hover:border-[#D4A83C] hover:bg-amber-50 dark:hover:bg-blue-950/30 transition-all group"
          >
            <Music size={18} className="text-zinc-400 group-hover:text-[#D4A83C] transition-colors" />
            <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 group-hover:text-[#D4A83C] transition-colors">
              🎵 Continuer en Mode Démo
            </span>
          </button>
          <p className="text-center text-[10px] text-zinc-400 mt-2">
            Explorez l'app sans compte — aucune donnée sauvegardée
          </p>

          <div className="mt-12 text-center text-xs font-bold uppercase tracking-widest">
            <span className="text-zinc-500">{isLogin ? 'Pas encore de compte ?' : 'Déjà inscrit ?'}</span>
            <button 
              onClick={() => setIsLogin(!isLogin)}
              className="ml-2 text-primary hover:underline"
            >
              {isLogin ? 'Inscrivez-vous' : 'Connectez-vous'}
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
