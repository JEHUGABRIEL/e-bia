import { motion } from 'motion/react';
import { 
  Calendar as CalendarIcon, 
  MapPin, 
  Ticket, 
  Users, 
  Clock, 
  ChevronRight,
  Monitor,
  Bell
} from 'lucide-react';
import { useAppState } from '../context/AppStateContext';
import { useState } from 'react';

const MOCK_EVENTS = [
  {
    id: 'fbm-2026',
    title: 'Festival Bangui Music 2026',
    date: '25 Juin 2026',
    time: '19:00',
    type: 'Live & Stream',
    location: 'Palais des Sports, Bangui',
    price: 15,
    priceStr: '$15 - $50',
    image: '/artists/veyzo.png',
    artists: ['Cool Fally', 'Idylle Mamba', 'Ozaguin']
  },
  {
    id: 'jrca-2026',
    title: 'Showcase Acoustique: Jazzy RCA',
    date: '12 Juillet 2026',
    time: '20:30',
    type: 'Online Only',
    location: 'Studio E-Bia (Digital)',
    price: 5,
    priceStr: '$5',
    image: '/artists/idylle-mamba.png',
    artists: ['Sultan Zembellé']
  },
  {
    id: 'rn-diaspora',
    title: 'Rumba Night: Spécial Diaspora',
    date: '05 Août 2026',
    time: '21:00',
    type: 'Live Stream',
    location: 'Paris / Bangui Digital',
    price: 10,
    priceStr: '€10',
    image: '/artists/cool-fawa.png',
    artists: ['Los-Angelès', 'Cool Fally']
  }
];

export default function Events() {
  const { buyTicket, sendNotification, user } = useAppState();
  const [buyingId, setBuyingId] = useState<string | null>(null);

  const handleBuy = async (event: any) => {
    if (!user) {
      alert("Veuillez vous connecter pour acheter un billet.");
      return;
    }
    
    setBuyingId(event.id);
    try {
      await buyTicket(event.id, event.price);
      alert("Achat réussi ! Votre billet est disponible dans votre espace.");
    } catch (err: any) {
      alert("Erreur: " + err.message);
    } finally {
      setBuyingId(null);
    }
  };

  const handleNotify = async (title: string) => {
    if (!user) return;
    await sendNotification(user.uid, "Rappel programmé", `Vous recevrez une notification pour: ${title}`, 'system');
    alert("Vous serez averti avant le début de l'événement !");
  };

  return (
    <div className="container mx-auto px-6 py-12 transition-colors">
      <div className="max-w-4xl mb-16">
        <span className="text-zinc-400 dark:text-zinc-500 font-mono text-sm tracking-tighter mb-4 block">/ ÉVÉNEMENTS</span>
        <h1 className="text-6xl font-display uppercase leading-tight mb-6 tracking-tighter text-zinc-900 dark:text-zinc-100">
          Vivez la Musique <br /> <span className="text-red-500">Où que vous soyez</span>
        </h1>
        <p className="text-zinc-500 dark:text-zinc-400 font-light text-xl leading-relaxed max-w-2xl">
          Billetterie sécurisée pour les concerts physiques et accès exclusif aux livestreams E-Bia.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-12">
        {MOCK_EVENTS.map((event, idx) => (
          <motion.div 
            key={event.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="group grid grid-cols-1 lg:grid-cols-12 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 overflow-hidden hover:border-red-500 dark:hover:border-red-600 transition-all rounded-[32px] shadow-sm hover:shadow-2xl"
          >
            <div className="lg:col-span-12 p-4 pb-0 flex justify-end gap-2 lg:absolute lg:top-8 lg:right-8 lg:z-20">
               <button 
                 onClick={() => handleNotify(event.title)}
                 className="w-12 h-12 bg-white/10 hover:bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white border border-white/20 transition-all group/btn shadow-lg"
               >
                 <Bell size={20} className="group-hover/btn:animate-swing" />
               </button>
            </div>

            <div className="lg:col-span-5 relative overflow-hidden h-64 lg:h-auto">
              <img 
                src={event.image} 
                alt={event.title} 
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-6 left-6 flex flex-col gap-2">
                <span className="px-3 py-1 bg-black/60 backdrop-blur-md text-[10px] font-bold uppercase tracking-widest text-white border border-white/10 rounded-lg">
                  {event.type}
                </span>
                {idx === 0 && (
                   <span className="px-3 py-1 bg-red-600 text-[10px] font-bold uppercase tracking-widest text-white rounded-lg animate-pulse">
                     🔥 Bientôt sold out
                   </span>
                )}
              </div>
            </div>
            
            <div className="lg:col-span-7 p-8 lg:p-12 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-4 text-zinc-400 dark:text-zinc-500 text-xs font-bold uppercase tracking-widest mb-4">
                  <span className="flex items-center gap-1"><CalendarIcon size={14} /> {event.date}</span>
                  <span className="flex items-center gap-1"><Clock size={14} /> {event.time}</span>
                </div>
                <h3 className="text-4xl font-display uppercase tracking-tight mb-4 text-zinc-900 dark:text-zinc-100 group-hover:text-red-500 transition-colors italic">
                  {event.title}
                </h3>
                <div className="flex flex-wrap gap-2 mb-6">
                  {event.artists.map(artist => (
                    <span key={artist} className="text-[10px] bg-zinc-100 dark:bg-zinc-800 px-3 py-1 text-zinc-500 dark:text-zinc-400 font-bold uppercase tracking-tighter rounded-full border border-zinc-200 dark:border-zinc-700">
                      {artist}
                    </span>
                  ))}
                </div>
                <div className="flex items-center gap-2 text-zinc-500 dark:text-zinc-400 text-sm mb-8 font-light">
                  <MapPin size={16} className="text-red-500" /> {event.location}
                </div>
              </div>
              
              <div className="flex flex-col sm:flex-row items-center justify-between gap-6 pt-8 border-t border-zinc-100 dark:border-zinc-800">
                <div className="text-3xl font-mono text-zinc-900 dark:text-white font-bold tracking-tighter italic">{event.priceStr}</div>
                <button 
                  onClick={() => handleBuy(event)}
                  disabled={buyingId === event.id}
                  className="w-full sm:w-auto px-10 py-4 bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 font-bold uppercase tracking-tighter hover:bg-red-600 dark:hover:bg-red-500 hover:text-white transition-all flex items-center justify-center gap-3 rounded-2xl shadow-lg shadow-black/10 disabled:opacity-50"
                >
                  <Ticket size={18} /> {buyingId === event.id ? 'Achat en cours...' : 'Réserver mon billet'}
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Featured Stream section */}
      <section className="mt-24 p-12 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-[40px] relative overflow-hidden shadow-sm transition-colors group">
        <div className="absolute top-0 right-0 p-12 opacity-5 dark:opacity-10 transition-transform group-hover:rotate-12 duration-1000">
          <Monitor size={240} className="text-[#D4A83C]" />
        </div>
        <div className="relative z-10 max-w-2xl">
          <span className="text-[10px] font-bold uppercase tracking-widest text-[#D4A83C] mb-4 block">STREAMING PREMIUM</span>
          <h2 className="text-5xl font-display uppercase mb-6 tracking-tight text-zinc-900 dark:text-zinc-100 italic">Accès Diaspora E-BIA</h2>
          <p className="text-zinc-500 dark:text-zinc-400 mb-8 font-light text-lg leading-relaxed italic">
            Profitez d'une qualité audio Master et d'un chat exclusif avec les artistes centrafricains lors de nos sessions live hebdomadaires. 
            Soutenez l'économie créative de la RCA depuis l'étranger.
          </p>
          <div className="flex flex-wrap gap-4">
            <button className="px-8 py-4 bg-[#C49A2C] text-white font-bold uppercase tracking-widest text-[10px] hover:scale-105 transition-all flex items-center gap-2 rounded-xl shadow-xl shadow-amber-600/20">
              S'abonner maintenant <ChevronRight size={16} />
            </button>
            <button className="px-8 py-4 bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 font-bold uppercase tracking-widest text-[10px] hover:bg-zinc-200 transition-all rounded-xl">
              Plus d'infos
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
