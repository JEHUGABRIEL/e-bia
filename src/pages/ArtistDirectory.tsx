import { motion } from 'motion/react';
import { 
  Users, 
  Search, 
  MapPin, 
  Music2, 
  Play, 
  Share2, 
  Plus, 
  Check, 
  PlayCircle,
  Filter
} from 'lucide-react';
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { MOCK_ARTISTS } from '../data';
import { useAppState } from '../context/AppStateContext';
import { ShareModal } from '../components/AudioComponents';

export default function ArtistDirectory() {
  const [search, setSearch] = useState('');
  const [genre, setGenre] = useState('Tous');
  const [location, setLocation] = useState('Tous');
  const [shareArtist, setShareArtist] = useState<any>(null);

  const { followedArtists, toggleFollow, addToQueue } = useAppState();
  
  const genres = ['Tous', 'Afro-Pop', 'Rumba', 'Hip-Hop', 'Afro-Jazz', 'Gospel', 'Folk'];
  const locations = ['Tous', 'Bangui', 'Bimbo', 'Mbaiki'];

  const filteredArtists = MOCK_ARTISTS.filter(a => {
    const matchesSearch = a.name.toLowerCase().includes(search.toLowerCase());
    const matchesGenre = genre === 'Tous' || a.genre.toLowerCase().includes(genre.toLowerCase());
    const matchesLocation = location === 'Tous' || a.location.toLowerCase() === location.toLowerCase();
    return matchesSearch && matchesGenre && matchesLocation;
  });

  const handleShare = (artist: any, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setShareArtist(artist);
  };

  const handlePlayAll = () => {
    const allSongs = filteredArtists.flatMap(a => a.discography?.map(s => s.id) || []);
    if (allSongs.length > 0) {
      addToQueue(allSongs);
      alert(`${allSongs.length} chansons ajoutées à la file d'attente !`);
    } else {
      alert("Aucune chanson à ajouter.");
    }
  };

  return (
    <div className="container mx-auto px-6 py-12 transition-colors">
      <ShareModal 
        isOpen={!!shareArtist} 
        onClose={() => setShareArtist(null)} 
        artistName={shareArtist?.name || ""} 
        url={shareArtist ? `${window.location.origin}/artist/${shareArtist.id}` : ""} 
      />

      <div className="flex flex-col md:flex-row justify-between items-end gap-8 mb-16 border-b border-zinc-200 dark:border-zinc-800 pb-12">
        <div className="max-w-2xl w-full">
          <span className="text-zinc-400 dark:text-zinc-500 font-mono text-sm tracking-tighter mb-4 block">/ EXPLORER</span>
          <h1 className="text-6xl font-display uppercase leading-tight mb-8 tracking-tighter text-zinc-900 dark:text-white">
            Annuaire des <br /> <span className="text-primary italic">Artistes de RCA</span>
          </h1>
          
          <div className="flex flex-wrap gap-4 mb-10">
            <div className="flex-1 min-w-[300px] relative group">
              <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-zinc-400 dark:text-zinc-500 group-focus-within:text-primary transition-colors" size={20} />
              <input 
                type="text" 
                placeholder="Rechercher par nom..." 
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 py-5 pl-14 pr-6 text-sm focus:outline-none focus:border-primary transition-all font-medium text-zinc-900 dark:text-white rounded-[20px] shadow-sm"
              />
            </div>
            
            <div className="flex items-center gap-2 bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 px-6 py-3 rounded-[20px] shadow-sm dark:text-white">
              <Filter size={16} className="text-zinc-400 group-hover:text-primary transition-colors" />
              <select 
                value={genre} 
                onChange={(e) => setGenre(e.target.value)}
                className="bg-transparent text-xs font-bold uppercase tracking-widest focus:outline-none cursor-pointer text-zinc-500 hover:text-primary transition-colors"
              >
                {genres.map(g => <option key={g} value={g} className="bg-white dark:bg-zinc-900 dark:text-white">{g}</option>)}
              </select>
            </div>

            <div className="flex items-center gap-2 bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 px-6 py-3 rounded-[20px] shadow-sm dark:text-white">
              <MapPin size={16} className="text-zinc-400" />
              <select 
                value={location} 
                onChange={(e) => setLocation(e.target.value)}
                className="bg-transparent text-xs font-bold uppercase tracking-widest focus:outline-none cursor-pointer text-zinc-500 hover:text-primary transition-colors"
              >
                {locations.map(l => <option key={l} value={l} className="bg-white dark:bg-zinc-900 dark:text-white">{l}</option>)}
              </select>
            </div>
          </div>

          <button 
            onClick={handlePlayAll}
            className="flex items-center gap-3 px-8 py-4 bg-primary text-white font-bold uppercase tracking-widest text-[10px] hover:scale-105 active:scale-95 transition-all rounded-2xl shadow-xl shadow-primary/20"
          >
            <PlayCircle size={20} /> Tout Écouter
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-8 gap-y-12">
        {filteredArtists.map((artist, idx) => {
          const isFollowed = followedArtists.includes(artist.id);
          
          return (
            <motion.div 
              key={artist.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
              className="group"
            >
              <Link to={`/artist/${artist.id}`} className="block relative aspect-[3/4] overflow-hidden mb-6 bg-zinc-100 dark:bg-zinc-900 rounded-[32px] border border-zinc-200 dark:border-zinc-800 shadow-sm group-hover:shadow-xl transition-all dark:text-white">
                <img 
                  src={artist.image} 
                  alt={artist.name} 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500"
                  referrerPolicy="no-referrer"
                />
                
                {/* Overlay buttons */}
                <div className="absolute top-4 right-4 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button 
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      if (artist.discography && artist.discography.length > 0) {
                        addToQueue(artist.discography[0].id);
                      }
                    }}
                    className="h-10 w-10 bg-white text-black rounded-full flex items-center justify-center border border-white/10 hover:scale-110 transition-transform shadow-lg"
                    title="Lire le premier titre"
                  >
                    <Play size={16} fill="black" />
                  </button>
                  <button 
                    onClick={(e) => handleShare(artist, e)}
                    className="h-10 w-10 bg-black/60 backdrop-blur-md rounded-full flex items-center justify-center border border-white/10 hover:bg-white/20 transition-colors shadow-lg"
                  >
                    <Share2 size={16} className="text-white" />
                  </button>
                  <button 
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      toggleFollow(artist.id);
                    }}
                    className={`h-10 w-10 backdrop-blur-md rounded-full flex items-center justify-center border transition-colors shadow-lg ${
                      isFollowed ? 'bg-primary border-primary' : 'bg-black/60 border-white/10 hover:bg-white/20'
                    }`}
                  >
                    {isFollowed ? <Check size={16} className="text-white" /> : <Plus size={16} className="text-white" />}
                  </button>
                </div>

                <div className="absolute bottom-0 left-0 w-full p-6 bg-gradient-to-t from-zinc-950 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="flex items-center gap-2 text-[10px] font-bold text-white uppercase tracking-widest bg-primary px-3 py-1.5 w-fit rounded-lg shadow-lg shadow-primary/20">
                    <Play size={10} fill="white" /> Voir Profil
                  </div>
                </div>
              </Link>
              
              <div className="space-y-1">
                <div className="flex justify-between items-start">
                  <h3 className="text-xl font-display uppercase tracking-tight text-zinc-900 dark:text-white group-hover:text-primary transition-colors italic">
                    <Link to={`/artist/${artist.id}`}>{artist.name}</Link>
                  </h3>
                  <span className="text-[10px] font-mono text-zinc-400 dark:text-zinc-500 mt-1">{artist.listeners} ÉCOUTES</span>
                </div>
                <p className="text-xs text-zinc-500 dark:text-zinc-400 uppercase tracking-widest font-bold font-sans flex items-center gap-2">
                  <Music2 size={12} className="text-primary" /> {artist.genre}
                </p>
                <div className="flex items-center gap-1 text-[10px] text-zinc-400 dark:text-zinc-600 uppercase font-bold tracking-tighter">
                  <MapPin size={10} /> {artist.location}, RCA
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {filteredArtists.length === 0 && (
        <div className="py-24 text-center">
          <p className="text-zinc-400 dark:text-zinc-500 font-display text-2xl uppercase italic">Aucun artiste ne correspond à votre recherche</p>
        </div>
      )}
    </div>
  );
}
