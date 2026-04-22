import React from 'react';
import { motion } from 'motion/react';
import { 
  User as UserIcon, 
  Settings, 
  Heart, 
  Clock, 
  Music2, 
  ChevronRight,
  LogOut,
  PlayCircle,
  Plus,
  ListMusic,
  Trash2,
  BarChart3,
  Award,
  MessageSquare
} from 'lucide-react';
import { useAppState } from '../context/AppStateContext';
import { MOCK_ARTISTS } from '../data';
import { Link, useNavigate } from 'react-router-dom';
import { logout } from '../lib/firebase';
import { useState } from 'react';
import { ProfilePhotoUpload } from '../components/ProfileComponents';

export default function ListenerDashboard() {
  const { 
    user, 
    followedArtists, 
    addToQueue, 
    playlists, 
    createPlaylist, 
    removeFromPlaylist,
    deletePlaylist 
  } = useAppState();
  const navigate = useNavigate();
  const [newPlaylistName, setNewPlaylistName] = useState('');
  const [isCreating, setIsCreating] = useState(false);

  if (!user) return null;

  const followedArtistsData = MOCK_ARTISTS.filter(a => followedArtists.includes(a.id));

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  const handlePlayArtist = (artist: any) => {
    if (artist.discography && artist.discography.length > 0) {
      addToQueue(artist.discography.map((s: any) => s.id));
    }
  };

  const handleCreatePlaylist = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPlaylistName.trim()) return;
    await createPlaylist(newPlaylistName);
    setNewPlaylistName('');
    setIsCreating(false);
  };

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-black pt-20 transition-colors">
      <div className="container mx-auto px-6 py-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 mb-16">
          <div className="flex items-center gap-6">
            <ProfilePhotoUpload currentPhotoURL={user.photoURL} size="md" />
            <div>
              <h1 className="text-4xl md:text-5xl font-display uppercase italic mb-2 text-zinc-900 dark:text-white leading-none">{user.displayName}</h1>
              <div className="flex items-center gap-4 text-[10px] uppercase tracking-[0.2em] font-bold text-zinc-400">
                <span className="text-primary italic">Auditeur Certifié E-Bia</span>
                <span className="flex items-center gap-1"><div className="w-1 h-1 bg-zinc-300 dark:bg-zinc-700 rounded-full" /> ID: {user.uid.slice(0, 8)}</span>
              </div>
            </div>
          </div>
          
          <div className="flex gap-4">
            <Link to="/achievements" className="p-4 bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-2xl text-secondary hover:text-white hover:bg-secondary transition-all shadow-sm flex items-center gap-2 text-zinc-900 dark:text-white">
              <Award size={22} /><span className="hidden md:block text-[10px] font-bold uppercase tracking-widest">Achievements</span>
            </Link>
            <button className="p-4 bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-2xl text-zinc-400 hover:text-primary hover:border-primary/30 transition-all shadow-sm dark:text-white">
              <Settings size={22} />
            </button>
            <button 
              onClick={handleLogout}
              className="px-8 py-4 bg-primary/5 text-primary border border-primary/20 rounded-2xl font-bold uppercase tracking-widest text-[10px] flex items-center gap-3 hover:bg-primary hover:text-white transition-all shadow-sm"
            >
              <LogOut size={16} /> Déconnexion
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-8 space-y-16">
            {/* Quick Community Stats */}
            <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
               <div className="p-8 bg-gradient-to-br from-primary/10 to-transparent border border-primary/20 rounded-[48px] shadow-sm group">
                  <MessageSquare size={32} className="text-primary mb-6" />
                  <h4 className="text-2xl font-display uppercase italic text-zinc-900 dark:text-white mb-2">Communauté</h4>
                  <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest mb-8 leading-relaxed">Discutez avec les autres fans et restez informé des actus.</p>
                  <Link to="/forum" className="text-[10px] items-center gap-2 font-bold uppercase tracking-[0.2em] text-primary hover:translate-x-2 transition-transform flex underline underline-offset-8 decoration-primary/30">
                    Ouvrir le Forum <ChevronRight size={14} />
                  </Link>
               </div>
               <div className="p-8 bg-gradient-to-br from-secondary/10 to-transparent border border-secondary/20 rounded-[48px] shadow-sm group">
                  <Award size={32} className="text-secondary mb-6" />
                  <h4 className="text-2xl font-display uppercase italic text-zinc-900 dark:text-white mb-2">Achievements</h4>
                  <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest mb-8 leading-relaxed">Vos médailles et badges gagnés en soutenant les artistes.</p>
                  <Link to="/achievements" className="text-[10px] items-center gap-2 font-bold uppercase tracking-[0.2em] text-secondary hover:translate-x-2 transition-transform flex underline underline-offset-8 decoration-secondary/30">
                    Voir mes Badges <ChevronRight size={14} />
                  </Link>
               </div>
            </section>

            {/* Playlists */}
            <section>
              <div className="flex items-center justify-between mb-10">
                <h3 className="text-[10px] uppercase tracking-[0.3em] font-bold text-zinc-400 flex items-center gap-3">
                  <div className="w-1 h-4 bg-primary" /> Vos Playlists
                </h3>
                <button 
                  onClick={() => setIsCreating(true)}
                  className="flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] font-bold text-primary hover:scale-105 transition-transform bg-primary/5 px-4 py-2 rounded-xl border border-primary/10"
                >
                  <Plus size={14} /> Créer
                </button>
              </div>

              {isCreating && (
                <motion.form 
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  onSubmit={handleCreatePlaylist}
                  className="mb-10 p-8 bg-white dark:bg-zinc-900 border border-primary/20 rounded-[32px] flex gap-4 shadow-xl shadow-primary/5 text-zinc-900 dark:text-white"
                >
                  <input 
                    autoFocus
                    type="text" 
                    placeholder="Nom de la playlist..."
                    className="flex-1 bg-zinc-50 dark:bg-black border border-zinc-100 dark:border-zinc-800 rounded-2xl px-6 text-sm focus:outline-none focus:border-primary transition-all font-bold placeholder:font-light"
                    value={newPlaylistName}
                    onChange={(e) => setNewPlaylistName(e.target.value)}
                  />
                  <button type="submit" className="px-8 py-3 bg-primary text-white rounded-2xl text-[10px] font-bold uppercase tracking-widest hover:scale-105 active:scale-95 transition-all shadow-lg shadow-primary/20">Créer</button>
                  <button type="button" onClick={() => setIsCreating(false)} className="px-8 py-3 border border-zinc-100 dark:border-zinc-800 text-zinc-400 rounded-2xl text-[10px] font-bold uppercase tracking-widest hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-colors">Annuler</button>
                </motion.form>
              )}

              {playlists.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  {playlists.map((playlist) => (
                    <div 
                      key={playlist.id}
                      className="p-8 bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-[40px] group hover:border-primary/30 transition-all shadow-sm hover:shadow-xl hover:shadow-primary/5 relative overflow-hidden dark:text-white"
                    >
                      <div className="absolute -right-8 -top-8 w-32 h-32 bg-primary/5 rounded-full blur-3xl group-hover:bg-primary/10 transition-colors" />
                      <div className="flex items-center justify-between mb-6 relative z-10">
                        <div className="w-14 h-14 bg-primary/5 rounded-[20px] flex items-center justify-center text-primary border border-primary/10">
                          <Music2 size={24} />
                        </div>
                        <span className="text-[10px] font-mono font-bold text-zinc-400 bg-zinc-50 dark:bg-zinc-800 px-4 py-1.5 rounded-full border border-zinc-100 dark:border-zinc-700">{playlist.songIds.length} Titres</span>
                      </div>
                      <h4 className="text-2xl font-display uppercase tracking-tight mb-8 text-zinc-900 dark:text-white italic">{playlist.name}</h4>
                      <div className="flex items-center gap-4 pt-6 border-t border-zinc-50 dark:border-zinc-800 relative z-10">
                        <button 
                          onClick={() => addToQueue(playlist.songIds)}
                          className="flex-1 py-4 bg-primary text-white rounded-[20px] text-xs font-bold uppercase tracking-widest hover:scale-[1.03] active:scale-95 transition-all shadow-lg shadow-primary/20"
                        >
                          Lancer la Lecture
                        </button>
                        <button 
                          onClick={() => deletePlaylist(playlist.id)}
                          className="p-4 text-zinc-400 hover:text-primary hover:bg-primary/5 rounded-[20px] transition-all"
                          title="Supprimer la playlist"
                        >
                          <Trash2 size={20} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="p-16 bg-zinc-100 dark:bg-zinc-950 border border-dashed border-zinc-200 dark:border-zinc-800 rounded-[40px] text-center dark:text-white">
                  <ListMusic className="mx-auto text-zinc-300 dark:text-zinc-800 mb-4" size={48} />
                  <p className="text-zinc-400 dark:text-zinc-600 text-sm font-light uppercase tracking-widest">Aucune playlist créée.</p>
                </div>
              )}
            </section>

            {/* Followed Artists */}
            <section>
              <div className="flex items-center justify-between mb-10">
                <h3 className="text-[10px] uppercase tracking-[0.3em] font-bold text-zinc-400 flex items-center gap-3">
                  <div className="w-1 h-4 bg-secondary" /> Artistes que vous suivez
                </h3>
                <Link to="/explore" className="text-[10px] uppercase tracking-[0.2em] font-bold text-secondary hover:text-primary transition-colors flex items-center gap-2">
                  Découvrir Plus <ChevronRight size={14} />
                </Link>
              </div>

              {followedArtistsData.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {followedArtistsData.map((artist) => (
                    <motion.div 
                      key={artist.id}
                      whileHover={{ scale: 1.02 }}
                      className="p-6 bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-[32px] flex items-center justify-between group shadow-sm transition-all hover:border-primary/20 hover:shadow-lg dark:text-white"
                    >
                      <div className="flex items-center gap-5">
                        <div className="w-16 h-16 rounded-2xl overflow-hidden grayscale group-hover:grayscale-0 transition-all border border-zinc-100 dark:border-zinc-800 shadow-md">
                          <img src={artist.image} alt="" className="w-full h-full object-cover" />
                        </div>
                        <div>
                          <div className="text-lg font-display uppercase tracking-tight text-zinc-900 dark:text-white italic group-hover:text-primary transition-colors">{artist.name}</div>
                          <div className="text-[10px] text-primary/70 font-bold uppercase tracking-[0.15em] mt-1">{artist.genre}</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <button 
                          onClick={() => handlePlayArtist(artist)}
                          className="p-4 bg-zinc-50 dark:bg-zinc-800/50 rounded-2xl text-zinc-400 hover:text-primary hover:bg-primary/5 transition-all shadow-sm border border-zinc-100 dark:border-zinc-700"
                        >
                          <PlayCircle size={20} />
                        </button>
                        <Link 
                          to={`/artist/${artist.id}`}
                          className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-800/50 hover:bg-zinc-100 dark:hover:bg-zinc-700 transition-all border border-zinc-100 dark:border-zinc-700"
                        >
                          <ChevronRight size={20} />
                        </Link>
                      </div>
                    </motion.div>
                  ))}
                </div>
              ) : (
                <div className="p-16 bg-zinc-100 dark:bg-zinc-950 border border-dashed border-zinc-200 dark:border-zinc-800 rounded-[40px] text-center dark:text-white">
                  <Music2 className="mx-auto text-zinc-300 dark:text-zinc-800 mb-4" size={48} />
                  <p className="text-zinc-400 dark:text-zinc-600 text-sm font-light uppercase tracking-widest">Vous ne suivez aucun artiste.</p>
                  <Link to="/explore" className="mt-6 inline-block px-8 py-4 bg-primary text-white font-bold uppercase tracking-widest text-[10px] rounded-2xl shadow-xl shadow-primary/20 hover:scale-105 active:scale-95 transition-all">Découvrir de Nouveaux Artistes</Link>
                </div>
              )}
            </section>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-4 space-y-10">
            <div className="p-12 bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-[56px] shadow-sm relative overflow-hidden dark:text-white">
                <div className="absolute top-0 right-0 w-32 h-32 bg-secondary/5 rounded-full blur-3xl" />
                <h4 className="text-[10px] font-bold uppercase tracking-[0.25em] mb-10 text-zinc-400 flex items-center gap-2">
                  <BarChart3 size={12} className="text-primary" /> Statistiques
                </h4>
                <div className="space-y-10 relative z-10">
                  <div>
                    <div className="flex justify-between text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-500 mb-3">
                        <span className="text-secondary italic">Progression</span>
                        <span className="text-zinc-400 underline underline-offset-4 decoration-primary/30">Niveau 4</span>
                    </div>
                    <div className="h-2 bg-zinc-50 dark:bg-black rounded-full overflow-hidden border border-zinc-100 dark:border-zinc-800">
                        <motion.div initial={{ width: 0 }} animate={{ width: '65%' }} className="h-full bg-gradient-to-r from-primary to-secondary shadow-lg shadow-primary/20" />
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-6">
                    <div className="p-8 bg-zinc-50 dark:bg-black rounded-[32px] border border-zinc-100 dark:border-zinc-800 shadow-inner group hover:border-primary/20 transition-all">
                        <div className="text-3xl font-display uppercase text-zinc-900 dark:text-white group-hover:text-primary transition-colors italic">12h</div>
                        <div className="text-[8px] uppercase tracking-[0.2em] text-zinc-400 font-bold mt-2">Temps d'écoute</div>
                    </div>
                    <div className="p-8 bg-zinc-50 dark:bg-black rounded-[32px] border border-zinc-100 dark:border-zinc-800 shadow-inner group hover:border-secondary/20 transition-all">
                        <div className="text-3xl font-display uppercase text-zinc-900 dark:text-white group-hover:text-secondary transition-colors italic">{followedArtists.length}</div>
                        <div className="text-[8px] uppercase tracking-[0.2em] text-zinc-400 font-bold mt-2">Artistes suivis</div>
                    </div>
                  </div>
                </div>
            </div>

            <div className="p-12 bg-primary rounded-[56px] text-white shadow-2xl shadow-primary/30 relative overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <Music2 className="mb-8 opacity-50" size={40} />
                <h4 className="text-3xl font-display uppercase italic leading-[0.9] mb-6">Passez en Mode <br/> Artiste</h4>
                <p className="text-lg font-light opacity-80 mb-10 leading-relaxed">
                  Distribuez votre musique mondialement, gérez vos droits d'auteur RCA et recevez vos gains par Mobile Money.
                </p>
                <button className="w-full py-5 bg-white text-primary font-bold uppercase tracking-widest text-xs hover:scale-[1.03] active:scale-95 transition-all rounded-[24px] shadow-2xl">
                  Commencer l'Inscription
                </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
