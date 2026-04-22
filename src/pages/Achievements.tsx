import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  Award, 
  Target, 
  Zap, 
  Heart, 
  Music, 
  MessageCircle, 
  Ticket,
  ChevronRight,
  ShieldCheck,
  Star
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { db } from '../lib/firebase';
import { collection, onSnapshot, query, where } from 'firebase/firestore';
import { Badge, UserBadge } from '../types';
import { useAppState } from '../context/AppStateContext';

export default function Achievements() {
  const { user } = useAppState();
  const [allBadges, setAllBadges] = useState<Badge[]>([]);
  const [userBadges, setUserBadges] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Global badges
    const badgeCol = collection(db, 'badges');
    const unsubBadges = onSnapshot(badgeCol, (snapshot) => {
      const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Badge));
      if (data.length === 0) {
        setAllBadges([
          { id: 'early-adopter', name: 'Pionnier E-Bia', description: 'Rejoint la plateforme lors de sa première année.', icon: 'Zap' },
          { id: 'top-fan', name: 'Super Fan', description: 'Suivre plus de 10 artistes centrafricains.', icon: 'Heart' },
          { id: 'listener-pro', name: 'Mélomane Pro', description: 'Écouté plus de 100 heures de musique en un mois.', icon: 'Music' },
          { id: 'concert-goer', name: 'Habitué des Lives', description: 'Assisté à 5 concerts virtuels.', icon: 'Ticket' },
          { id: 'community-pillar', name: 'Pilier de la Communauté', description: 'Posté plus de 50 messages sur le forum.', icon: 'MessageCircle' }
        ]);
      } else {
        setAllBadges(data);
      }
    });

    // User earned badges
    if (user) {
      const userBadgeCol = collection(db, 'users', user.uid, 'badges');
      const unsubUserBadges = onSnapshot(userBadgeCol, (snapshot) => {
        setUserBadges(snapshot.docs.map(doc => doc.id));
        setIsLoading(false);
      });
      return () => {
        unsubBadges();
        unsubUserBadges();
      };
    } else {
      setIsLoading(false);
      return () => unsubBadges();
    }
  }, [user]);

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Zap': return <Zap size={32} />;
      case 'Heart': return <Heart size={32} />;
      case 'Music': return <Music size={32} />;
      case 'Ticket': return <Ticket size={32} />;
      case 'MessageCircle': return <MessageCircle size={32} />;
      default: return <Award size={32} />;
    }
  };

  const progress = userBadges.length / allBadges.length * 100;

  return (
    <div className="min-h-screen pt-12 pb-32">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col lg:flex-row items-end justify-between gap-12 mb-24">
          <div className="max-w-3xl">
             <motion.div
               initial={{ opacity: 0, x: -20 }}
               animate={{ opacity: 1, x: 0 }}
             >
               <span className="inline-block py-2 px-6 rounded-2xl bg-secondary/5 text-secondary text-[10px] font-bold tracking-[0.3em] uppercase mb-8 border border-secondary/20">Système de Récompenses</span>
               <h1 className="text-7xl md:text-9xl font-display uppercase italic mb-8 leading-[0.8] tracking-tighter italic">
                 Badges & <br /> <span className="text-secondary not-italic">Médailles</span>
               </h1>
               <p className="text-xl text-zinc-500 dark:text-zinc-400 font-light leading-relaxed max-w-2xl">
                 Votre engagement au service de la culture centrafricaine mérite d'être célébré. 
                 Débloquez des badges exclusifs en soutenant vos artistes préférés.
               </p>
             </motion.div>
          </div>

          {user && (
            <div className="p-10 bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-[48px] shadow-sm w-full lg:w-96 relative overflow-hidden">
               <div className="absolute top-0 right-0 w-32 h-32 bg-secondary/5 rounded-full blur-3xl" />
               <div className="relative z-10">
                  <div className="flex items-center gap-4 mb-8">
                     <div className="w-16 h-16 rounded-2xl bg-secondary/10 flex items-center justify-center text-secondary">
                        <ShieldCheck size={32} />
                     </div>
                     <div>
                        <div className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 mb-1">Votre Progression</div>
                        <div className="text-2xl font-display uppercase italic text-zinc-900 dark:text-white">Expert Fan</div>
                     </div>
                  </div>
                  <div className="space-y-4">
                     <div className="flex justify-between text-[10px] uppercase font-bold tracking-widest text-zinc-500">
                        <span>Badges Collectés</span>
                        <span>{userBadges.length} / {allBadges.length}</span>
                     </div>
                     <div className="h-2 bg-zinc-50 dark:bg-black rounded-full overflow-hidden border border-zinc-100 dark:border-zinc-800">
                        <motion.div 
                          initial={{ width: 0 }}
                          animate={{ width: `${progress}%` }}
                          className="h-full bg-gradient-to-r from-secondary to-[#E8B93C] shadow-lg shadow-secondary/20"
                        />
                     </div>
                  </div>
               </div>
            </div>
          )}
        </div>

        {/* Badges Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
           {allBadges.map((badge, idx) => {
             const isEarned = userBadges.includes(badge.id);
             return (
               <motion.div
                 key={badge.id}
                 initial={{ opacity: 0, y: 20 }}
                 animate={{ opacity: 1, y: 0 }}
                 transition={{ delay: idx * 0.1 }}
                 className={`p-10 rounded-[48px] border transition-all relative overflow-hidden group ${
                   isEarned 
                   ? 'bg-white dark:bg-zinc-900 border-secondary/20 shadow-xl shadow-secondary/5' 
                   : 'bg-zinc-50 dark:bg-zinc-950/40 border-zinc-100 dark:border-zinc-900 grayscale opacity-60'
                 }`}
               >
                 {isEarned && (
                   <div className="absolute top-8 right-8 text-secondary">
                      <Star size={20} fill="currentColor" className="animate-pulse" />
                   </div>
                 )}
                 <div className={`w-20 h-20 rounded-[28px] mb-8 flex items-center justify-center border transition-all duration-500 ${
                   isEarned 
                   ? 'bg-secondary/10 border-secondary/20 text-secondary scale-110' 
                   : 'bg-zinc-200 dark:bg-zinc-800 border-zinc-300 dark:border-zinc-700 text-zinc-400'
                 }`}>
                   {getIcon(badge.icon)}
                 </div>
                 <h3 className={`text-2xl font-display uppercase italic mb-4 tracking-tight ${isEarned ? 'text-zinc-900 dark:text-white' : 'text-zinc-400'}`}>
                   {badge.name}
                 </h3>
                 <p className="text-sm text-zinc-500 font-light leading-relaxed mb-10">
                   {badge.description}
                 </p>
                 {isEarned ? (
                   <div className="flex items-center gap-3 text-[10px] font-bold uppercase tracking-widest text-secondary underline underline-offset-8 decoration-secondary/30">
                     Débloqué <ChevronRight size={14} />
                   </div>
                 ) : (
                   <div className="flex items-center gap-3 text-[10px] font-bold uppercase tracking-widest text-zinc-300">
                     Verrouillé
                   </div>
                 )}
               </motion.div>
             );
           })}
        </div>

        {/* Global Leaderboard Promo */}
        <section className="mt-32 p-20 bg-zinc-900 rounded-[64px] text-white overflow-hidden relative group">
           <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(0,48,135,0.3),transparent)]" />
           <div className="max-w-3xl relative z-10">
              <Target className="text-secondary mb-8 opacity-40" size={48} />
              <h2 className="text-5xl md:text-6xl font-display uppercase italic leading-none mb-10 italic">
                Devenez une <br /> <span className="text-secondary not-italic">Légende</span> E-Bia
              </h2>
              <p className="text-xl font-light opacity-70 mb-12 italic leading-relaxed">
                Les fans les plus actifs du mois reçoivent des tickets VIP, du merch physique 
                et la possibilité de rencontrer leurs artistes préférés lors de sessions privées.
              </p>
              <div className="flex flex-wrap gap-6">
                 <button className="px-10 py-5 bg-secondary text-white rounded-2xl text-[10px] font-bold uppercase tracking-widest shadow-xl shadow-secondary/20 hover:scale-105 transition-all">Consulter le Classement</button>
                 <button className="px-10 py-5 bg-white/10 border border-white/20 backdrop-blur-md text-white rounded-2xl text-[10px] font-bold uppercase tracking-widest hover:bg-white/20 transition-all">Détails des Récompenses</button>
              </div>
           </div>
           
           <div className="hidden lg:flex absolute top-1/2 right-20 -translate-y-1/2 flex-col gap-6">
              {[1,2,3].map(i => (
                <motion.div 
                  key={i}
                  initial={{ x: 100, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.5 + (i * 0.1) }}
                  className="w-80 p-6 bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl flex items-center gap-6"
                >
                  <div className="w-12 h-12 rounded-2xl bg-zinc-800 flex items-center justify-center font-display text-xl text-secondary">
                    {i}
                  </div>
                  <div>
                    <div className="text-[10px] font-bold uppercase tracking-widest opacity-40">Membre #{i}942</div>
                    <div className="text-sm font-bold uppercase italic tracking-tight">12,450 XP</div>
                  </div>
                </motion.div>
              ))}
           </div>
        </section>
      </div>
    </div>
  );
}
