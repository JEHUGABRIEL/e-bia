import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  Video, 
  Calendar, 
  Clock, 
  Users, 
  ChevronRight, 
  Ticket,
  Play,
  Heart,
  ShoppingBag
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { db } from '../lib/firebase';
import { collection, onSnapshot, query, where, orderBy } from 'firebase/firestore';
import { VirtualConcert } from '../types';
import { MOCK_ARTISTS } from '../data';

export default function VirtualConcerts() {
  const [concerts, setConcerts] = useState<VirtualConcert[]>([]);
  const [activeTab, setActiveTab] = useState<'upcoming' | 'live' | 'ended'>('live');

  useEffect(() => {
    const concertCol = collection(db, 'virtual_concerts');
    const unsub = onSnapshot(concertCol, (snapshot) => {
      const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as VirtualConcert));
      if (data.length === 0) {
        // Fallback Mock Data
        setConcerts([
          {
            id: 'live-1',
            title: 'Bangui Night Sessions',
            description: 'Un concert intime en direct depuis le studio E-Bia.',
            artistId: 1,
            artistName: 'Cool Fawa',
            startTime: { seconds: Math.floor(Date.now() / 1000) },
            status: 'live',
            streamUrl: 'https://example.com/live',
            merch: [
              { id: 'm1', name: 'T-Shirt Cool Fawa', price: 15000, image: '/artists/cool-fawa.png', link: '#' },
              { id: 'm2', name: 'Casquette E-Bia', price: 8000, image: '/artists/veyzo.png', link: '#' }
            ]
          },
          {
            id: 'up-1',
            title: 'Rumba Heritage Live',
            description: 'Célébration des racines de la rumba centrafricaine.',
            artistId: 4,
            artistName: 'Vey-zo',
            startTime: { seconds: Math.floor(Date.now() / 1000) + 86400 * 2 },
            status: 'upcoming'
          }
        ]);
      } else {
        setConcerts(data);
      }
    });

    return () => unsub();
  }, []);

  const filteredConcerts = concerts.filter(c => c.status === activeTab);

  return (
    <div className="min-h-screen pt-12 pb-32">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-4xl"
          >
            <span className="inline-block py-2 px-6 rounded-2xl bg-primary/5 text-primary text-[10px] font-bold tracking-[0.3em] uppercase mb-8 border border-primary/20">Expériences Immersives</span>
            <h1 className="text-7xl md:text-9xl font-display uppercase italic mb-8 leading-[0.8] tracking-tighter">
              Concerts <br /> <span className="text-primary not-italic">Virtuels</span>
            </h1>
            <p className="text-xl text-zinc-500 dark:text-zinc-400 font-light max-w-2xl leading-relaxed">
              Vivez l'énergie des plus grands artistes centrafricains en direct, 
              où que vous soyez. Interactions en temps réel, merchandising exclusif et immersion totale.
            </p>
          </motion.div>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-4 mb-16 px-4 py-3 bg-zinc-100 dark:bg-zinc-900 overflow-hidden border border-zinc-100 dark:border-zinc-800 rounded-[32px] w-fit shadow-inner">
           {[
             { id: 'live', label: 'En Direct', icon: Video, color: 'text-red-500' },
             { id: 'upcoming', label: 'À Venir', icon: Calendar, color: 'text-[#D4A83C]' },
             { id: 'ended', label: 'Replays', icon: Clock, color: 'text-zinc-400' }
           ].map(tab => (
             <button
               key={tab.id}
               onClick={() => setActiveTab(tab.id as any)}
               className={`flex items-center gap-3 px-8 py-3 rounded-2xl text-[10px] font-bold uppercase tracking-widest transition-all ${
                 activeTab === tab.id 
                 ? 'bg-white dark:bg-zinc-800 text-zinc-900 dark:text-white shadow-xl scale-105' 
                 : 'text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-300'
               }`}
             >
               <tab.icon size={14} className={activeTab === tab.id ? tab.color : 'opacity-40'} />
               {tab.label}
             </button>
           ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {filteredConcerts.length > 0 ? filteredConcerts.map((concert, idx) => (
            <motion.div
              key={concert.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.1 }}
              className="group relative h-[600px] overflow-hidden rounded-[56px] bg-zinc-900 shadow-2xl border border-zinc-800"
            >
              <div className="absolute inset-0 z-0">
                <img 
                  src={MOCK_ARTISTS.find(a => a.id === concert.artistId)?.image || ''} 
                  alt={concert.artistName}
                  className="w-full h-full object-cover grayscale opacity-40 group-hover:scale-110 group-hover:opacity-60 transition-all duration-1000"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
              </div>

              {/* Badges */}
              <div className="absolute top-10 left-10 z-20 flex gap-3">
                {concert.status === 'live' && (
                  <div className="flex items-center gap-2 px-4 py-2 bg-red-600 rounded-full animate-pulse border border-red-400 shadow-lg shadow-red-600/30">
                    <div className="w-2 h-2 bg-white rounded-full" />
                    <span className="text-[8px] font-bold uppercase tracking-widest text-white">LIVE</span>
                  </div>
                )}
                <div className="px-4 py-2 bg-white/10 backdrop-blur-md rounded-full border border-white/20">
                  <span className="text-[8px] font-bold uppercase tracking-widest text-white">
                    {concert.status === 'upcoming' ? 'Billettterie' : concert.status === 'live' ? 'En Direct' : 'Terminé'}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="absolute inset-0 z-10 p-12 flex flex-col justify-end">
                <span className="text-primary text-[10px] font-bold uppercase tracking-[0.3em] mb-4">{concert.artistName}</span>
                <h3 className="text-5xl font-display uppercase tracking-tighter text-white mb-6 leading-none italic group-hover:text-primary transition-colors">{concert.title}</h3>
                <p className="text-lg text-zinc-300 font-light max-w-md mb-10 leading-relaxed line-clamp-2">
                  {concert.description}
                </p>
                
                <div className="flex items-center gap-4 pt-10 border-t border-white/10">
                  <Link 
                    to={concert.status === 'live' ? `/concert/live/${concert.id}` : '#'}
                    className={`flex-1 py-5 rounded-3xl font-bold uppercase tracking-widest text-xs flex items-center justify-center gap-3 transition-all ${
                      concert.status === 'live'
                      ? 'bg-primary text-white hover:scale-[1.03] shadow-xl shadow-primary/20'
                      : 'bg-white/10 backdrop-blur-md text-white border border-white/20'
                    }`}
                  >
                    {concert.status === 'live' ? (
                      <><Play size={18} fill="currentColor" /> Rejoindre le Direct</>
                    ) : (
                      <><Ticket size={18} /> Rappelez-moi</>
                    )}
                  </Link>
                  <button className="w-16 h-16 rounded-3xl bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white hover:bg-white hover:text-primary transition-all">
                    <Heart size={20} />
                  </button>
                </div>
              </div>

              {/* Audience Popup (Mock) */}
              <div className="absolute top-10 right-10 z-20 flex items-center gap-2 px-4 py-2 bg-black/60 backdrop-blur-md rounded-full border border-zinc-800">
                <Users size={12} className="text-[#D4A83C]" />
                <span className="text-[8px] font-bold text-white tracking-widest">1,240 FANS</span>
              </div>
            </motion.div>
          )) : (
            <div className="lg:col-span-2 py-32 text-center border-4 border-dashed border-zinc-100 dark:border-zinc-900 rounded-[56px]">
               <Video className="mx-auto text-zinc-200 mb-8" size={64} />
               <p className="text-xl font-display uppercase italic text-zinc-500 tracking-widest">Aucun concert à l'affiche pour le moment</p>
            </div>
          )}
        </div>
        
        {/* Merch Promo */}
        <section className="mt-32 p-16 bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-[64px] relative overflow-hidden shadow-sm">
           <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-secondary/5 blur-[100px] rounded-full translate-x-1/2 -translate-y-1/2" />
           <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-center relative z-10">
              <div>
                 <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-secondary mb-6 block">MERCHANDISING VIRTUEL</span>
                 <h2 className="text-5xl md:text-6xl font-display uppercase italic leading-none mb-8">Soutenez vos <br /> Artistes <span className="text-secondary not-italic">Directement</span></h2>
                 <p className="text-lg text-zinc-500 dark:text-zinc-400 font-light mb-12 max-w-md leading-relaxed">
                   Achetez des vêtements exclusifs, des badges numériques et débloquez des contenus VIP pendant les concerts live.
                 </p>
                 <button className="px-10 py-5 bg-zinc-900 dark:bg-white text-white dark:text-black rounded-2xl text-[10px] font-bold uppercase tracking-widest shadow-xl hover:scale-105 active:scale-95 transition-all">Explorer la Boutique</button>
              </div>
              <div className="grid grid-cols-2 gap-6">
                 {[1,2].map(i => (
                    <div key={i} className="aspect-[3/4] bg-zinc-50 dark:bg-black rounded-[40px] border border-zinc-100 dark:border-zinc-800 p-8 flex flex-col justify-end group cursor-pointer hover:border-secondary transition-all shadow-sm">
                       <ShoppingBag className="mb-auto text-zinc-300 group-hover:text-secondary mb-8" size={32} />
                       <div className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 mb-2">Cool Fawa Edition</div>
                       <div className="text-xl font-display uppercase italic text-zinc-900 dark:text-white">Collector T-Shirt</div>
                       <div className="mt-4 text-secondary font-bold">15,000 FCFA</div>
                    </div>
                 ))}
              </div>
           </div>
        </section>
      </div>
    </div>
  );
}
