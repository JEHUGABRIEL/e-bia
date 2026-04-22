import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  MessageSquare, 
  Users, 
  TrendingUp, 
  ChevronRight, 
  Plus, 
  Search,
  MessageCircle,
  Clock,
  User
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { db } from '../lib/firebase';
import { collection, onSnapshot, query, orderBy, limit } from 'firebase/firestore';
import { ForumCategory, ForumThread } from '../types';
import { useAppState } from '../context/AppStateContext';

export default function Forum() {
  const { user } = useAppState();
  const [categories, setCategories] = useState<ForumCategory[]>([]);
  const [recentThreads, setRecentThreads] = useState<ForumThread[]>([]);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    // Categories Sync
    const catCol = collection(db, 'forum_categories');
    const unsubCats = onSnapshot(catCol, (snapshot) => {
      const cats = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as ForumCategory));
      if (cats.length === 0) {
        // Fallback or Initial Data
        setCategories([
          { id: 'general', name: 'Général', description: 'Discussions générales sur la musique centrafricaine.' },
          { id: 'news', name: 'Actualités', description: 'Dernières nouvelles du label et des artistes.' },
          { id: 'collab', name: 'Collaboration', description: 'Artistes cherchant des collaborations.' },
          { id: 'events', name: 'Événements', description: 'Discutez des prochains concerts et festivals.' }
        ]);
      } else {
        setCategories(cats.sort((a, b) => (a.order || 0) - (b.order || 0)));
      }
    });

    // Recent Threads Sync
    const threadCol = query(collection(db, 'forum_threads'), orderBy('createdAt', 'desc'), limit(5));
    const unsubThreads = onSnapshot(threadCol, (snapshot) => {
      const threads = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as ForumThread));
      setRecentThreads(threads);
    });

    return () => {
      unsubCats();
      unsubThreads();
    };
  }, []);

  const filteredCategories = categories.filter(c => 
    c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.description?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen pt-12 pb-24">
      <div className="container mx-auto px-6">
        {/* Header Section */}
        <div className="max-w-4xl mb-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <h1 className="text-6xl md:text-7xl font-display uppercase italic mb-6 leading-none tracking-tighter">
              Communauté <br /> <span className="text-primary not-italic">E-Bia</span>
            </h1>
            <p className="text-xl text-zinc-500 dark:text-zinc-400 font-light max-w-2xl leading-relaxed">
              Le point de rencontre des fans, musiciens et passionnés de culture centrafricaine. 
              Échangez, partagez et construisez l'avenir de notre musique ensemble.
            </p>
          </motion.div>
        </div>

        {/* Search and Stats */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-8 space-y-12">
            {/* Search Bar */}
            <div className="relative group">
              <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-zinc-400 group-focus-within:text-primary transition-colors" size={20} />
              <input 
                type="text" 
                placeholder="Rechercher une catégorie ou un sujet..."
                className="w-full h-16 bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-3xl pl-16 pr-6 focus:outline-none focus:border-primary transition-all shadow-sm font-medium dark:text-white"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            {/* Categories Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredCategories.map((category, idx) => (
                <motion.div
                  key={category.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                >
                  <Link 
                    to={`/forum?cat=${category.id}`} 
                    className="block group h-full p-8 bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-[32px] hover:border-primary/30 transition-all shadow-sm hover:shadow-xl hover:shadow-primary/5 dark:text-white"
                  >
                    <div className="flex items-center justify-between mb-6">
                      <div className="w-12 h-12 rounded-2xl bg-zinc-50 dark:bg-zinc-800 flex items-center justify-center text-zinc-400 group-hover:text-primary transition-colors">
                        <MessageSquare size={24} />
                      </div>
                      <ChevronRight size={20} className="text-zinc-300 group-hover:text-primary group-hover:translate-x-1 transition-all" />
                    </div>
                    <h3 className="text-xl font-display uppercase italic mb-3 text-zinc-900 dark:text-white group-hover:text-primary transition-colors">{category.name}</h3>
                    <p className="text-sm text-zinc-500 font-light leading-relaxed mb-6">
                      {category.description}
                    </p>
                    <div className="flex items-center gap-4 pt-6 border-t border-zinc-50 dark:border-zinc-800/50">
                      <div className="text-[10px] uppercase tracking-widest font-bold text-zinc-400 flex items-center gap-2">
                        <TrendingUp size={12} className="text-primary" /> 12 Sujets
                      </div>
                      <div className="text-[10px] uppercase tracking-widest font-bold text-zinc-400 flex items-center gap-2">
                        <Users size={12} className="text-secondary" /> 45 Membres
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-4 space-y-8">
            <div className="p-8 bg-zinc-900 text-white rounded-[40px] shadow-2xl relative overflow-hidden group dark:text-white">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 blur-3xl rounded-full" />
              <Plus className="mb-6 opacity-40" size={32} />
              <h4 className="text-2xl font-display uppercase italic mb-4">Démarrer une <br /> Discussion</h4>
              <p className="text-sm font-light opacity-70 mb-8 leading-relaxed">
                Partagez vos idées, posez des questions ou lancez un débat avec la communauté.
              </p>
              <button 
                className="w-full py-4 bg-white text-zinc-900 font-bold uppercase tracking-widest text-[10px] rounded-2xl hover:bg-primary hover:text-white transition-all shadow-lg"
              >
                Créer un Nouveau Sujet
              </button>
            </div>

            <div className="p-10 bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-[48px] shadow-sm dark:text-white">
              <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] mb-10 text-zinc-400 flex items-center gap-3">
                <div className="w-1 h-3 bg-secondary" /> Sujets Récents
              </h4>
              <div className="space-y-8">
                {recentThreads.length > 0 ? recentThreads.map(thread => (
                  <Link key={thread.id} to={`/forum/thread/${thread.id}`} className="block group">
                    <div className="text-sm font-bold uppercase tracking-tight text-zinc-900 dark:text-white group-hover:text-primary transition-colors line-clamp-1 mb-2 italic">
                      {thread.title}
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 text-[8px] uppercase tracking-widest text-zinc-500 font-bold">
                        <User size={10} className="text-primary" /> {thread.authorName}
                      </div>
                      <div className="text-[8px] uppercase tracking-widest text-zinc-400">
                        {new Date(thread.createdAt?.seconds * 1000).toLocaleDateString()}
                      </div>
                    </div>
                  </Link>
                )) : (
                  <div className="py-4 text-center">
                    <MessageCircle size={24} className="mx-auto text-zinc-200 mb-4" />
                    <p className="text-[10px] uppercase font-bold text-zinc-400 italic">Aucun sujet récent</p>
                  </div>
                )}
              </div>
              <Link to="/forum" className="mt-10 block text-center text-[8px] uppercase tracking-[0.3em] font-bold text-primary hover:underline">Voir toutes les discussions</Link>
            </div>

            <div className="p-10 bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-[48px] shadow-sm dark:text-white">
               <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] mb-8 text-zinc-400">Top Contributeurs</h4>
               <div className="space-y-6">
                 {[1,2,3].map(i => (
                   <div key={i} className="flex items-center justify-between">
                     <div className="flex items-center gap-3">
                       <div className="w-8 h-8 rounded-lg bg-zinc-100 dark:bg-zinc-800 overflow-hidden">
                         <img src={`https://ui-avatars.com/api/?name=User+${i}&background=random`} alt="" />
                       </div>
                       <div className="text-[10px] font-bold uppercase tracking-tight">Membre #{i}00</div>
                     </div>
                     <div className="w-2 h-2 rounded-full bg-green-500 shadow-lg shadow-green-500/20" />
                   </div>
                 ))}
               </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
