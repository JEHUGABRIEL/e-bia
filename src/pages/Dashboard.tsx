import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  TrendingUp, 
  Users, 
  Music, 
  DollarSign, 
  Globe, 
  ArrowUpRight, 
  ArrowDownRight,
  Upload,
  Calendar,
  Settings,
  LogOut,
  ChevronRight,
  Play,
  MessageSquare,
  Menu,
  X
} from 'lucide-react';
import { 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';
import { Link, Routes, Route, useLocation } from 'react-router-dom';
import { ProfilePhotoUpload } from '../components/ProfileComponents';
import ArtistMessaging from './ArtistMessaging';

import { Artist } from '../types';
import { MOCK_ARTISTS } from '../data';
import { useAppState } from '../context/AppStateContext';

const MOCK_DATA = [
  { name: 'Jan', streams: 4000 },
  { name: 'Feb', streams: 3000 },
  { name: 'Mar', streams: 5000 },
  { name: 'Apr', streams: 8780 },
  { name: 'May', streams: 11890 },
  { name: 'Jun', streams: 15390 },
  { name: 'Jul', streams: 22490 },
];

const SidebarItem = ({ icon: Icon, label, href, active, badgeCount, onClick }: any) => (
  <Link 
    to={href} 
    onClick={onClick}
    className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all relative ${
    active 
      ? 'bg-[#C49A2C] text-white shadow-lg shadow-amber-600/20' 
      : 'text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800 hover:text-zinc-900 dark:hover:text-white'
  }`}>
    <Icon size={18} />
    <span className="text-[10px] font-bold uppercase tracking-widest">{label}</span>
    {badgeCount > 0 && (
      <span className="absolute right-3 top-1/2 -translate-y-1/2 w-2.5 h-2.5 bg-rose-500 border border-white dark:border-zinc-900 rounded-full animate-pulse" />
    )}
  </Link>
);

const StatCard = ({ label, value, trend, trendValue, icon: Icon }: any) => (
  <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-6 rounded-[24px] relative overflow-hidden group shadow-sm transition-all hover:shadow-xl text-zinc-900 dark:text-white">
    <div className="flex justify-between items-start mb-4">
      <div className="p-2.5 bg-zinc-100 dark:bg-zinc-800 rounded-xl group-hover:bg-[#C49A2C] transition-colors">
        <Icon size={18} className="text-zinc-600 dark:text-white group-hover:text-white transition-colors" />
      </div>
      <span className={`flex items-center text-[10px] font-bold ${trend === 'up' ? 'text-emerald-600 bg-emerald-500/10' : 'text-rose-600 bg-rose-500/10'} px-2 py-1 rounded-lg`}>
        {trend === 'up' ? <ArrowUpRight size={10} /> : <ArrowDownRight size={10} />} {trendValue}
      </span>
    </div>
    <div className="text-zinc-400 dark:text-zinc-500 text-[10px] uppercase font-bold tracking-widest mb-1">{label}</div>
    <div className="text-3xl font-display tracking-tight text-zinc-900 dark:text-white">{value}</div>
  </div>
);

const Overview = () => {
  const { followedArtists } = useAppState();
  const artists = MOCK_ARTISTS.filter(a => followedArtists.includes(a.id));

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard label="Streams" value="1.2M" trend="up" trendValue="+12%" icon={Music} />
        <StatCard label="Revenus" value="$8,405" trend="up" trendValue="+8%" icon={DollarSign} />
        <StatCard label="Fans" value={followedArtists.length.toString()} trend="up" trendValue="+4" icon={Users} />
        <StatCard label="Pays" value="127" trend="up" trendValue="+4" icon={Globe} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-8 rounded-[32px] shadow-sm text-zinc-900 dark:text-white">
          <h3 className="text-xl font-display uppercase tracking-tight mb-8 text-[#C49A2C] italic">Mes Artistes Suivis</h3>
          <div className="space-y-4">
            {artists.length > 0 ? (
              artists.map((artist) => (
                <Link key={artist.id} to={`/artist/${artist.id}`} className="flex items-center justify-between p-4 hover:bg-zinc-50 dark:hover:bg-zinc-800 rounded-2xl transition-colors group border border-transparent hover:border-zinc-100 dark:hover:border-zinc-700 shadow-sm hover:shadow-md">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-zinc-100 dark:bg-zinc-800 rounded-full overflow-hidden border border-zinc-200 dark:border-zinc-700">
                      <img src={artist.image} alt={artist.name} className="w-full h-full object-cover" />
                    </div>
                    <div>
                      <div className="text-sm font-bold uppercase tracking-tight text-zinc-900 dark:text-white group-hover:text-[#C49A2C] transition-colors">{artist.name}</div>
                      <div className="text-[10px] text-zinc-400 dark:text-zinc-500 font-bold uppercase tracking-widest">{artist.genre}</div>
                    </div>
                  </div>
                  <ChevronRight size={14} className="text-zinc-300 dark:text-zinc-600 group-hover:text-[#D4A83C]" />
                </Link>
              ))
            ) : (
              <div className="py-12 text-center text-zinc-400 italic text-sm">
                Vous ne suivez aucun artiste pour le moment.
              </div>
            )}
          </div>
        </div>
        
        <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-8 rounded-[32px] shadow-sm text-zinc-900 dark:text-white">
          <h3 className="text-xl font-display uppercase tracking-tight mb-8 text-zinc-900 dark:text-white">Top Titres</h3>
          <div className="space-y-4">
            {[
              { title: 'Guèrè a ngba da — Vey-zo', streams: '450k', growth: '+25%', img: '/artists/veyzo.png' },
              { title: 'Sango & Vous — Idylle Mamba', streams: '320k', growth: '+12%', img: '/artists/idylle-mamba.png' },
              { title: 'Validé — Cool Fawa', streams: '180k', growth: '+42%', img: '/artists/cool-fawa.png' }
            ].map((s, i) => (
              <div key={i} className="flex items-center justify-between p-4 hover:bg-zinc-50 dark:hover:bg-zinc-800 rounded-2xl transition-all border border-transparent hover:border-zinc-100 dark:hover:border-zinc-700">
                <div className="flex items-center gap-4">
                  <img src={s.img + '?auto=format&fit=crop&q=80&w=100'} alt="" className="w-12 h-12 rounded-xl object-cover grayscale" referrerPolicy="no-referrer" />
                  <div>
                    <div className="text-sm font-bold uppercase text-zinc-900 dark:text-white">{s.title}</div>
                    <div className="text-[10px] text-zinc-400 dark:text-zinc-500 font-bold uppercase tracking-widest">{s.streams} écoutes</div>
                  </div>
                </div>
                <div className="text-emerald-600 dark:text-emerald-500 font-mono text-xs font-bold bg-emerald-500/5 px-2 py-1 rounded-md">{s.growth}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
      
       <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-8 rounded-[32px] shadow-sm text-zinc-900 dark:text-white">
        <h3 className="text-xl font-display uppercase tracking-tight mb-8 text-zinc-900 dark:text-white">Flux des Streams</h3>
        <div className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={MOCK_DATA}>
              <defs>
                <linearGradient id="colorStreams" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#C49A2C" stopOpacity={0.1}/>
                  <stop offset="95%" stopColor="#C49A2C" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e4e4e7" className="dark:stroke-zinc-800" />
              <XAxis dataKey="name" stroke="#a1a1aa" fontSize={10} tickLine={false} axisLine={false} dy={10} />
              <YAxis stroke="#a1a1aa" fontSize={10} tickLine={false} axisLine={false} tickFormatter={(v) => `${v/1000}k`} />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'var(--tooltip-bg, white)', 
                  border: '1px solid var(--tooltip-border, #e4e4e7)',
                  borderRadius: '12px',
                  boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)'
                }} 
              />
              <Area type="monotone" dataKey="streams" stroke="#C49A2C" fill="url(#colorStreams)" strokeWidth={3} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

const UploadForm = () => (
  <div className="max-w-4xl mx-auto space-y-12 py-8">
    <div className="border-b border-zinc-800 pb-8">
      <h3 className="text-3xl font-display uppercase tracking-tight mb-2">Distribuer ma Musique</h3>
      <p className="text-zinc-500 font-light">Remplissez les informations pour envoyer votre titre sur Spotify, Apple Music & YouTube.</p>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <div className="space-y-6">
        <div>
          <label className="block text-[10px] font-bold uppercase tracking-widest text-zinc-500 mb-2">Titre de la Chanson</label>
          <input type="text" className="w-full bg-zinc-900 border border-zinc-800 p-4 font-medium text-white placeholder-zinc-500 focus:outline-none focus:border-[#C49A2C] transition-colors rounded-xl dark:text-white" placeholder="Ex: Bangui Vibes" />
        </div>
        <div>
          <label className="block text-[10px] font-bold uppercase tracking-widest text-zinc-500 mb-2">Genre Principal</label>
          <select className="w-full bg-zinc-900 border border-zinc-800 p-4 font-medium text-white placeholder-zinc-500 focus:outline-none focus:border-[#C49A2C] transition-colors rounded-xl dark:text-white">
            <option>Rumba Centrafricaine</option>
            <option>Hip-Hop / Rap</option>
            <option>Traditionnel</option>
            <option>Afro-Jazz</option>
            <option>Gospel</option>
          </select>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-[10px] font-bold uppercase tracking-widest text-zinc-500 mb-2">Année de Sortie</label>
            <input type="number" className="w-full bg-zinc-900 border border-zinc-800 p-4 font-medium text-white placeholder-zinc-500 focus:outline-none focus:border-[#C49A2C] transition-colors rounded-xl dark:text-white" defaultValue={2026} />
          </div>
          <div>
            <label className="block text-[10px] font-bold uppercase tracking-widest text-zinc-500 mb-2"> Langue</label>
            <input type="text" className="w-full bg-zinc-900 border border-zinc-800 p-4 font-medium text-white placeholder-zinc-500 focus:outline-none focus:border-[#C49A2C] transition-colors rounded-xl dark:text-white" defaultValue="Sango" />
          </div>
        </div>
      </div>

      <div className="space-y-6">
        <label className="block text-[10px] font-bold uppercase tracking-widest text-zinc-500">Pochette d'Album (Artwork)</label>
        <div className="aspect-square bg-zinc-900 border-2 border-dashed border-zinc-800 flex flex-col items-center justify-center gap-4 cursor-pointer hover:border-[#D4A83C]/50 hover:bg-zinc-800/50 transition-all rounded-2xl group dark:text-white">
          <div className="w-16 h-16 rounded-full bg-zinc-800 flex items-center justify-center group-hover:bg-[#C49A2C] transition-colors">
            <Upload className="text-zinc-400 group-hover:text-white" />
          </div>
          <div className="text-center">
            <p className="text-sm font-bold uppercase tracking-tight">Déposez l'image ici</p>
            <p className="text-[10px] text-zinc-600 uppercase font-bold tracking-widest mt-1">PNG/JPG (Min 3000x3000px)</p>
          </div>
        </div>
      </div>
    </div>

    <div className="bg-zinc-900/50 p-8 border border-zinc-800 rounded-3xl dark:text-white">
      <div className="flex items-center gap-4 mb-6">
        <div className="w-10 h-10 rounded-full bg-emerald-500/10 flex items-center justify-center">
          <DollarSign className="text-emerald-500" size={20} />
        </div>
        <div>
          <h4 className="text-sm font-bold uppercase tracking-tight">Protection des Droits (E-Bia)</h4>
          <p className="text-[10px] text-zinc-500 uppercase tracking-widest font-bold">Inclus avec votre distribution</p>
        </div>
      </div>
      <p className="text-sm text-zinc-400 font-light mb-6">
        En distribuant ce titre via E-Bia, vous bénéficiez automatiquement de la protection de vos droits d'auteur 
        en République Centrafricaine et à l'international.
      </p>
      <div className="flex items-center gap-2">
        <input type="checkbox" id="terms" className="w-4 h-4 bg-zinc-900 border-zinc-800 checked:bg-[#C49A2C] rounded dark:text-white" />
        <label htmlFor="terms" className="text-[10px] text-zinc-500 hover:text-zinc-300 transition-colors cursor-pointer uppercase font-bold tracking-widest">
          J'accepte les conditions de distribution et certifie posséder tous les droits sur ce titre.
        </label>
      </div>
    </div>

    <div className="flex justify-end gap-4 pt-8">
      <button className="px-8 py-4 border border-zinc-800 font-bold uppercase tracking-widest text-xs hover:bg-zinc-900 transition-colors dark:text-white">Enregistrer Brouillon</button>
      <button className="px-10 py-4 bg-[#C49A2C] text-white font-bold uppercase tracking-tight flex items-center gap-3 hover:bg-[#D4A83C] transition-colors">
        Envoyer aux Plateformes <ChevronRight size={18} />
      </button>
    </div>
  </div>
);

export default function ArtistDashboard() {
  const loc = useLocation();
  const { user, unreadMessagesCount } = useAppState();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-black flex flex-col lg:flex-row transition-colors">
      {/* Mobile Top Bar */}
      <div className="lg:hidden h-20 bg-white dark:bg-black border-b border-zinc-200 dark:border-zinc-900 px-6 flex items-center justify-between z-50">
        <Link to="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 bg-[#C49A2C] rounded-xl flex items-center justify-center shadow-lg shadow-amber-600/20 group-hover:scale-110 transition-transform">
            <Music className="text-white" size={20} />
          </div>
          <div>
            <span className="block font-display text-lg uppercase tracking-tighter text-zinc-900 dark:text-white leading-none italic">E-BIA</span>
            <span className="block text-[7px] uppercase tracking-[0.2em] font-bold text-zinc-400 dark:text-zinc-600 mt-0.5">Espace Artiste</span>
          </div>
        </Link>
        <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="p-2 text-zinc-500 hover:text-[#C49A2C] transition-colors">
          <Menu size={24} />
        </button>
      </div>

      <aside className={`fixed inset-0 lg:relative lg:inset-auto z-40 w-full lg:w-72 bg-white dark:bg-black border-r border-zinc-200 dark:border-zinc-900 p-8 flex flex-col gap-10 text-zinc-900 dark:text-white transition-transform duration-300 lg:translate-x-0 ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="hidden lg:flex items-center gap-3 mb-4 group">
          <Link to="/" className="flex items-center gap-3">
            <div className="w-12 h-12 bg-[#C49A2C] rounded-2xl flex items-center justify-center shadow-lg shadow-amber-600/20 group-hover:scale-110 transition-transform">
              <Music className="text-white" size={24} />
            </div>
            <div>
              <span className="block font-display text-xl uppercase tracking-tighter text-zinc-900 dark:text-white leading-none italic">E-BIA</span>
              <span className="block text-[8px] uppercase tracking-[0.2em] font-bold text-zinc-400 dark:text-zinc-600 mt-1">Espace Artiste</span>
            </div>
          </Link>
          <button className="lg:hidden absolute top-8 right-8" onClick={() => setIsSidebarOpen(false)}>
            <X size={24} />
          </button>
        </div>

        <nav className="flex-1 space-y-2 mt-20 lg:mt-0">
          <SidebarItem 
            icon={TrendingUp} 
            label="Aperçu" 
            href="/dashboard" 
            active={loc.pathname === '/dashboard'} 
            onClick={() => setIsSidebarOpen(false)} 
          />
          <SidebarItem 
            icon={Upload} 
            label="Upload" 
            href="/dashboard/upload" 
            active={loc.pathname === '/dashboard/upload'} 
            onClick={() => setIsSidebarOpen(false)} 
          />
          <SidebarItem 
            icon={MessageSquare} 
            label="Messages" 
            href="/dashboard/messages" 
            active={loc.pathname.startsWith('/dashboard/messages')} 
            badgeCount={unreadMessagesCount} 
            onClick={() => setIsSidebarOpen(false)} 
          />
          <SidebarItem 
            icon={Music} 
            label="Musique" 
            href="/dashboard/music" 
            active={loc.pathname === '/dashboard/music'} 
            onClick={() => setIsSidebarOpen(false)} 
          />
          <SidebarItem 
            icon={Users} 
            label="Audience" 
            href="/dashboard/audience" 
            active={loc.pathname === '/dashboard/audience'} 
            onClick={() => setIsSidebarOpen(false)} 
          />
        </nav>
        <div className="pt-8 border-t border-zinc-100 dark:border-zinc-900">
          <SidebarItem icon={LogOut} label="Quitter" href="/" />
        </div>
      </aside>

      <main className="flex-1 p-8 lg:p-12 overflow-y-auto pt-8 lg:pt-12">
        <header className="flex justify-between items-center mb-12">
          <div className="hidden lg:block">
            <h2 className="text-3xl font-display uppercase tracking-tight text-zinc-900 dark:text-white">{user?.displayName || 'Artiste E-Bia'}</h2>
            <p className="text-xs text-zinc-400 dark:text-zinc-500 font-bold uppercase tracking-widest mt-1 italic">Compte Vérifié ✓</p>
          </div>
          <div className="flex items-center gap-4 ml-auto">
             <ProfilePhotoUpload currentPhotoURL={user?.photoURL} size="sm" />
          </div>
        </header>

        <Routes>
          <Route index element={<Overview />} />
          <Route path="upload" element={<UploadForm />} />
          <Route path="messages/*" element={<ArtistMessaging />} />
          <Route path="*" element={<div className="p-20 text-center font-display text-4xl text-zinc-200 dark:text-zinc-800 uppercase italic">Module en construction</div>} />
        </Routes>
      </main>
    </div>
  );
}
