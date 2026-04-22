import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Play, 
  MapPin, 
  Music2, 
  Plus, 
  Check, 
  Share2, 
  ArrowLeft,
  Disc,
  Clock,
  TrendingUp,
  ChevronRight,
  Instagram,
  Facebook,
  Twitter,
  BarChart3,
  Flame,
  Globe2,
  MessageCircle,
  Mail,
  MessageSquare,
  ListPlus,
  Handshake,
  Heart
} from 'lucide-react';
import { MOCK_ARTISTS } from '../data';
import { useAppState } from '../context/AppStateContext';
import { ShareModal } from '../components/AudioComponents';
import { useState, useEffect } from 'react';
import { db } from '../lib/firebase';
import { collection, query, where, getDocs, addDoc, serverTimestamp, onSnapshot, doc } from 'firebase/firestore';

export default function ArtistDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [isShareOpen, setIsShareOpen] = useState(false);
  const [isContacting, setIsContacting] = useState(false);
  const [activePlaylistMenu, setActivePlaylistMenu] = useState<string | null>(null);
  const [stats, setStats] = useState({ likesCount: 154 }); // Fallback value
  const { followedArtists, likedArtists, toggleFollow, toggleLikeArtist, addToQueue, playlists, addToPlaylist, user } = useAppState();
  
  const artist = MOCK_ARTISTS.find(a => a.id === Number(id));

  useEffect(() => {
    if (!id) return;
    const statsRef = doc(db, 'artist_stats', id.toString());
    const unsub = onSnapshot(statsRef, (doc) => {
      if (doc.exists()) {
        setStats(doc.data() as any);
      }
    });
    return () => unsub();
  }, [id]);

  if (!artist) {
    return (
      <div className="container mx-auto p-20 text-center">
        <h1 className="text-4xl font-display uppercase mb-8">Artiste Introuvable</h1>
        <Link to="/explore" className="text-[#D4A83C] hover:underline">Retour à l'annuaire</Link>
      </div>
    );
  }

  const isFollowed = followedArtists.includes(artist.id);

  const handleStartCollaboration = async () => {
    if (!user) {
      navigate('/login');
      return;
    }

    // Usually artist logic would check user.role === 'artist'
    // but the user just said "L'artiste peut contacter un autre artiste"
    setIsContacting(true);
    try {
      // Find artist-ish user in DB (simulated logic for the platform)
      // In a real app artists would have a userId mapped in MOCK_ARTISTS or similar
      // Here we'll just create a conversation between current user and a placeholder artist ID
      const artistUserId = `artist_user_${artist.id}`; // Simulate artist's actual user UID
      
      const convCol = collection(db, 'conversations');
      const q = query(convCol, where('participantIds', 'array-contains', user.uid));
      const snapshot = await getDocs(q);
      
      let existingConv = snapshot.docs.find(doc => {
        const participants = doc.data().participantIds as string[];
        return participants.includes(artistUserId);
      });

      if (!existingConv) {
        const newConv = await addDoc(convCol, {
          participantIds: [user.uid, artistUserId].sort(),
          lastMessage: `Demande de collaboration avec ${artist.name}`,
          updatedAt: serverTimestamp()
        });
        navigate(`/dashboard/messages`);
      } else {
        navigate(`/dashboard/messages`);
      }
    } catch (error) {
      console.error("Error starting collaboration:", error);
    } finally {
      setIsContacting(false);
    }
  };

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-black transition-colors">
      <ShareModal 
        isOpen={isShareOpen} 
        onClose={() => setIsShareOpen(false)} 
        artistName={artist.name} 
        url={`${window.location.origin}/artist/${artist.id}`} 
      />
      {/* Hero Header */}
      <section className="relative h-[60vh] flex items-end">
        <div className="absolute inset-0 z-0">
          <img 
            src={artist.image} 
            alt={artist.name} 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-50 dark:from-black via-transparent to-transparent opacity-80" />
          <div className="absolute inset-0 bg-zinc-900/40 dark:bg-black/40" />
        </div>

        <div className="container mx-auto px-6 pb-12 relative z-10">
          <Link to="/explore" className="inline-flex items-center gap-2 text-white/70 hover:text-white mb-12 text-xs font-bold uppercase tracking-widest transition-colors">
            <ArrowLeft size={16} /> Retour
          </Link>
          
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <span className="px-3 py-1 bg-primary text-[10px] font-bold uppercase tracking-widest text-white rounded-lg shadow-lg shadow-primary/20 italic">Artiste Certifié</span>
                <span className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-widest text-white/80 px-3 py-1 bg-black/20 backdrop-blur-md rounded-lg">
                  <MapPin size={12} className="text-secondary" /> {artist.location}, RCA
                </span>
              </div>
              <h1 className="text-6xl md:text-9xl font-display uppercase leading-[0.8] tracking-tighter mb-6 italic text-white">
                {artist.name}
              </h1>
              
              <div className="flex items-center gap-6 mb-8">
                <motion.button 
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => toggleLikeArtist(artist.id)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-full transition-all border ${
                    likedArtists.includes(artist.id) 
                      ? 'bg-rose-500 border-rose-500 text-white shadow-lg shadow-rose-500/20' 
                      : 'bg-white/10 border-white/20 text-white hover:bg-white/20'
                  }`}
                >
                  <Heart size={18} fill={likedArtists.includes(artist.id) ? "currentColor" : "none"} />
                  <span className="text-xs font-bold uppercase tracking-widest">{stats.likesCount} Likes</span>
                </motion.button>
              </div>

              <div className="flex items-center gap-8 text-sm text-white/90 font-light">
                <span className="flex items-center gap-3"><div className="w-2 h-2 bg-primary rounded-full" /> {artist.genre}</span>
                <span className="flex items-center gap-2 font-mono text-white/60 text-xs tracking-widest uppercase">{artist.listeners} Auditeurs</span>
              </div>
            </div>

            <div className="flex gap-4">
              <button 
                onClick={() => {
                  const songIds = artist.discography?.map(s => s.id) || [];
                  addToQueue(songIds);
                }}
                className="px-10 py-5 bg-white text-black font-bold uppercase tracking-widest text-xs flex items-center gap-3 hover:scale-105 active:scale-95 transition-all shadow-2xl rounded-2xl"
              >
                <Play size={20} fill="currentColor" /> Écouter
              </button>
              <button 
                onClick={() => toggleFollow(artist.id)}
                className={`px-10 py-5 border font-bold uppercase tracking-widest text-xs flex items-center gap-3 transition-all rounded-2xl ${
                  isFollowed ? 'bg-primary border-primary text-white shadow-xl shadow-primary/25' : 'border-white/20 text-white bg-black/20 backdrop-blur-md hover:bg-white/10'
                }`}
              >
                {isFollowed ? <><Check size={20} /> Suivi</> : <><Plus size={20} /> Suivre</>}
              </button>

              {user && (
                <button 
                  onClick={handleStartCollaboration}
                  disabled={isContacting}
                  className="px-8 py-5 bg-[#C49A2C] text-white font-bold uppercase tracking-widest text-xs flex items-center gap-3 hover:bg-[#D4A83C] transition-all rounded-2xl shadow-xl shadow-amber-600/20"
                >
                  <Handshake size={20} /> {isContacting ? 'Connexion...' : 'Collaborer'}
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="container mx-auto px-6 py-20 pb-40">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-20">
          {/* Bio Column */}
          <div className="lg:col-span-4 space-y-12">
            <div>
              <h3 className="text-[10px] uppercase tracking-[0.2em] font-bold text-zinc-400 mb-8 flex items-center gap-2">
                <div className="w-1 h-3 bg-primary" /> Biographie
              </h3>
              <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed font-light text-xl mb-12">
                {artist.bio || (artist.name + " est un artiste emblématique de la nouvelle scène centrafricaine, portant les couleurs de la RCA à travers ses musiques inovantes.")}
              </p>
              
              {/* Performance Stats */}
              <div className="grid grid-cols-2 gap-6">
                <div className="p-8 bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-[32px] shadow-sm hover:border-primary/30 transition-all group overflow-hidden relative">
                  <div className="absolute -right-4 -bottom-4 w-20 h-20 bg-primary/5 rounded-full group-hover:scale-150 transition-transform" />
                  <Flame size={24} className="text-primary mb-3" />
                  <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-400 mb-2">Streams</div>
                  <div className="text-3xl font-display uppercase tracking-tight text-zinc-900 dark:text-white">
                    {artist.discography?.reduce((acc, s) => {
                      const val = s.plays.endsWith('M') ? parseFloat(s.plays) : (s.plays.endsWith('K') ? parseFloat(s.plays) / 1000 : parseFloat(s.plays) || 0);
                      return acc + val;
                    }, 0).toFixed(1)}M
                  </div>
                </div>
                <div className="p-8 bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-[32px] shadow-sm hover:border-secondary/30 transition-all group overflow-hidden relative">
                  <div className="absolute -right-4 -bottom-4 w-20 h-20 bg-secondary/5 rounded-full group-hover:scale-150 transition-transform" />
                  <TrendingUp size={24} className="text-secondary mb-3" />
                  <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-400 mb-2">Tendance</div>
                  <div className="text-3xl font-display uppercase tracking-tight text-zinc-900 dark:text-white">Top #4</div>
                </div>
                <div className="p-8 bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-[32px] shadow-sm hover:border-zinc-500/30 transition-all group overflow-hidden relative">
                  <div className="absolute -right-4 -bottom-4 w-20 h-20 bg-zinc-500/5 rounded-full group-hover:scale-150 transition-transform" />
                  <Music2 size={24} className="text-zinc-500 mb-3" />
                  <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-400 mb-2">Morceaux</div>
                  <div className="text-3xl font-display uppercase tracking-tight text-zinc-900 dark:text-white">{artist.discography?.length || 0}</div>
                </div>
                <div className="p-8 bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-[32px] shadow-sm hover:border-accent/30 transition-all group overflow-hidden relative">
                  <div className="absolute -right-4 -bottom-4 w-20 h-20 bg-accent/5 rounded-full group-hover:scale-150 transition-transform" />
                  <Globe2 size={24} className="text-accent mb-3" />
                  <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-400 mb-2">Échelle</div>
                  <div className="text-3xl font-display uppercase tracking-tight text-zinc-900 dark:text-white">Regal</div>
                </div>
              </div>
            </div>

            {/* Socials & Profiles */}
            <div className="p-8 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-[32px] shadow-sm">
              <h4 className="text-xs font-bold uppercase tracking-widest mb-6 text-zinc-500 dark:text-zinc-400">Liens Sociaux</h4>
              <div className="flex gap-4 mb-8">
                {artist.socials?.instagram && (
                  <a href={artist.socials.instagram} target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-xl bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center hover:bg-purple-600 hover:text-white transition-colors border border-zinc-200 dark:border-zinc-800">
                    <Instagram size={20} />
                  </a>
                )}
                {artist.socials?.facebook && (
                  <a href={artist.socials.facebook} target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-xl bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center hover:bg-[#C49A2C] hover:text-white transition-colors border border-zinc-200 dark:border-zinc-800">
                    <Facebook size={20} />
                  </a>
                )}
                {artist.socials?.twitter && (
                  <a href={artist.socials.twitter} target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-xl bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center hover:bg-black hover:text-white border border-zinc-200 dark:border-zinc-700 transition-colors">
                    <Twitter size={20} />
                  </a>
                )}
              </div>

              <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-500 mb-6">Partage externe</h4>
              <div className="flex gap-4 mb-8">
                <a 
                  href={`https://wa.me/?text=${encodeURIComponent('Découvrez ' + artist.name + ' sur E-Bia: ' + window.location.href)}`} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="w-10 h-10 rounded-lg bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center hover:bg-emerald-600 hover:text-white transition-colors border border-zinc-200 dark:border-zinc-800"
                  title="WhatsApp"
                >
                  <MessageCircle size={18} />
                </a>
                <a 
                  href={`mailto:?subject=${encodeURIComponent('Découvrez ' + artist.name)}&body=${encodeURIComponent('Découvrez cet artiste sur E-Bia: ' + window.location.href)}`} 
                  className="w-10 h-10 rounded-lg bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center hover:bg-red-600 hover:text-white transition-colors border border-zinc-200 dark:border-zinc-800"
                  title="Email"
                >
                  <Mail size={18} />
                </a>
                <a 
                  href={`sms:?body=${encodeURIComponent('Découvrez ' + artist.name + ' sur E-Bia: ' + window.location.href)}`} 
                  className="w-10 h-10 rounded-lg bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center hover:bg-[#C49A2C] hover:text-white transition-colors border border-zinc-200 dark:border-zinc-800"
                  title="SMS"
                >
                  <MessageSquare size={18} />
                </a>
              </div>

              <div className="space-y-4 pt-6 border-t border-zinc-100 dark:border-zinc-800">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-zinc-500 uppercase tracking-widest font-bold">Trending</span>
                  <span className="text-[#D4A83C] flex items-center gap-1 font-mono">#4 RCA <TrendingUp size={12} /></span>
                </div>
              </div>
              <button 
                onClick={() => setIsShareOpen(true)}
                className="w-full mt-8 py-3 bg-zinc-900 border border-zinc-800 text-white dark:bg-transparent dark:border-zinc-800 text-[10px] uppercase font-bold tracking-widest hover:bg-zinc-800 dark:hover:bg-zinc-800 transition-colors flex items-center justify-center gap-2 rounded-xl"
              >
                <Share2 size={14} /> Partager le profil
              </button>
            </div>
          </div>

          {/* Discography Column */}
          <div className="lg:col-span-8">
            <h3 className="text-[10px] uppercase tracking-[0.2em] font-bold text-zinc-400 mb-10 flex items-center gap-2">
              <div className="w-1 h-3 bg-secondary" /> Discographie Highlight
            </h3>
            
            <div className="space-y-4">
              {artist.discography ? (
                artist.discography.map((song, idx) => (
                  <motion.div 
                    key={song.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    className="group relative flex items-center justify-between p-6 bg-white dark:bg-zinc-900/50 hover:bg-zinc-50 dark:hover:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 hover:border-primary/30 transition-all rounded-[24px] shadow-sm"
                  >
                    <div className="flex items-center gap-8">
                      <span className="text-zinc-300 font-mono text-sm w-4 italic">{idx + 1}</span>
                      <div className="w-14 h-14 bg-zinc-50 dark:bg-zinc-800 rounded-2xl flex items-center justify-center text-zinc-400 group-hover:text-primary transition-colors border border-zinc-100 dark:border-zinc-700 shadow-inner">
                        <Disc size={28} />
                      </div>
                      <div>
                        <div className="text-md font-bold uppercase tracking-tight text-zinc-900 dark:text-white italic">{song.title}</div>
                        <div className="text-[10px] text-zinc-400 uppercase font-bold tracking-[0.2em] mt-1">{artist.name} • <span className="text-primary/70">{song.plays} streams</span></div>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-6">
                      <div className="hidden sm:flex items-center gap-2 text-[10px] text-zinc-400 font-bold uppercase tracking-widest">
                        <Clock size={12} /> {song.duration}
                      </div>

                      <div className="relative">
                        <button 
                          onClick={() => setActivePlaylistMenu(activePlaylistMenu === song.id ? null : song.id)}
                          className="p-3.5 bg-zinc-50 dark:bg-zinc-800/50 rounded-xl text-zinc-400 hover:text-primary hover:bg-primary/5 transition-all border border-zinc-100 dark:border-zinc-700"
                          title="Ajouter à une playlist"
                        >
                          <Plus size={20} />
                        </button>

                        <AnimatePresence>
                          {activePlaylistMenu === song.id && (
                            <>
                              <div className="fixed inset-0 z-40" onClick={() => setActivePlaylistMenu(null)} />
                              <motion.div 
                                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                exit={{ opacity: 0, y: 10, scale: 0.95 }}
                                className="absolute right-0 bottom-full mb-2 w-56 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl shadow-2xl z-50 overflow-hidden"
                              >
                                <div className="p-4 border-b border-zinc-100 dark:border-zinc-800">
                                  <span className="text-[10px] uppercase font-bold tracking-widest text-zinc-400">Ajouter à...</span>
                                </div>
                                <div className="max-h-48 overflow-y-auto">
                                  {playlists.length > 0 ? (
                                    playlists.map(p => (
                                      <button 
                                        key={p.id}
                                        onClick={() => {
                                          addToPlaylist(p.id, song.id);
                                          setActivePlaylistMenu(null);
                                        }}
                                        className="w-full text-left px-5 py-4 text-xs font-bold uppercase tracking-widest hover:bg-[#C49A2C] hover:text-white transition-colors border-b border-zinc-50 dark:border-zinc-800/50 last:border-0"
                                      >
                                        {p.name}
                                      </button>
                                    ))
                                  ) : (
                                    <div className="p-6 text-center text-[10px] uppercase font-bold text-zinc-500 italic">
                                      Aucune playlist <br/>
                                      <Link to="/me" className="text-[#D4A83C] underline mt-2 block">Créer une playlist</Link>
                                    </div>
                                  )}
                                </div>
                              </motion.div>
                            </>
                          )}
                        </AnimatePresence>
                      </div>

                      <button 
                        onClick={() => {
                          if (song.audioUrl?.includes('youtube')) {
                            window.open(song.audioUrl, '_blank');
                          } else {
                            addToQueue(song.id);
                          }
                        }}
                        className="w-12 h-12 rounded-xl bg-zinc-900 dark:bg-white text-white dark:text-black flex items-center justify-center hover:scale-105 transition-all shadow-lg"
                        title={song.audioUrl?.includes('youtube') ? 'Écouter sur YouTube' : 'Écouter'}
                      >
                        <Play size={18} fill="currentColor" />
                      </button>
                    </div>
                  </motion.div>
                ))
              ) : (
                <div className="p-20 text-center text-zinc-400 uppercase text-xs italic tracking-widest border border-dashed border-zinc-200 dark:border-zinc-800 rounded-[32px]">
                  Bientôt disponible
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Top Genres Section */}
        <div className="mt-20 pt-16 border-t border-zinc-200 dark:border-zinc-900">
          <h3 className="text-[10px] uppercase tracking-[0.2em] font-bold text-zinc-400 mb-8 flex items-center gap-2">
            <Music2 size={14} className="text-primary" /> Top Genres
          </h3>
          <div className="flex flex-wrap gap-4">
            {[...(artist.genre.split(' / ')), 'Afro-Pop', 'Rumba'].slice(0, 3).map((g, i) => (
              <motion.div 
                key={i} 
                whileHover={{ y: -2 }}
                className="px-10 py-4 bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-2xl text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400 hover:border-primary hover:text-primary dark:hover:text-white transition-all cursor-default shadow-sm flex items-center gap-3 text-zinc-900 dark:text-white"
              >
                <div className="w-1.5 h-1.5 bg-primary rounded-full shadow-lg shadow-primary/40" />
                {g}
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
