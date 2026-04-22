import { motion, AnimatePresence } from 'motion/react';
import { 
  Play, 
  Pause, 
  SkipBack, 
  SkipForward, 
  Volume2, 
  Music2,
  X,
  Share2,
  Instagram,
  Facebook,
  Twitter,
  Copy
} from 'lucide-react';
import { useState, useRef } from 'react';

// Common Sharing Modal Component
export const ShareModal = ({ isOpen, onClose, artistName, url }: { 
  isOpen: boolean; 
  onClose: () => void; 
  artistName: string;
  url: string;
}) => {
  const shareOptions = [
    { 
      name: 'Instagram Stories', 
      icon: Instagram, 
      color: 'bg-gradient-to-tr from-yellow-400 via-red-500 to-purple-500',
      action: () => {
        const shareUrl = url + (url.includes('?') ? '&' : '?') + 'ref=ig_story';
        navigator.clipboard.writeText(shareUrl);
        alert('Lien copié avec marqueur Instagram ! Partagez ce lien dans votre Story.');
      }
    },
    { 
      name: 'X / Twitter', 
      icon: Twitter, 
      color: 'bg-black',
      action: () => window.open(`https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=Découvrez ${encodeURIComponent(artistName)} sur E-Bia`, '_blank')
    },
    { 
      name: 'Facebook', 
      icon: Facebook, 
      color: 'bg-[#C49A2C]',
      action: () => window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`, '_blank')
    },
  ];

  const handleCopy = () => {
    navigator.clipboard.writeText(url);
    alert('Lien copié !');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[100]"
          />
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-md bg-zinc-900 border border-zinc-800 p-8 rounded-3xl z-[101] dark:text-white"
          >
            <div className="flex justify-between items-center mb-8">
              <h3 className="text-xl font-display uppercase tracking-tight italic">Partager {artistName}</h3>
              <button onClick={onClose} className="p-2 hover:bg-zinc-800 rounded-full transition-colors">
                <X size={20} />
              </button>
            </div>

            <div className="grid grid-cols-3 gap-4 mb-8">
              {shareOptions.map((opt) => (
                <button 
                  key={opt.name} 
                  onClick={() => {
                    opt.action();
                    onClose();
                  }}
                  className="flex flex-col items-center gap-3 group"
                >
                  <div className={`w-14 h-14 ${opt.color} rounded-2xl flex items-center justify-center text-white shadow-lg group-hover:scale-105 transition-transform`}>
                    <opt.icon size={24} />
                  </div>
                  <span className="text-[10px] uppercase font-bold tracking-widest text-zinc-500">{opt.name}</span>
                </button>
              ))}
            </div>

            <div className="relative">
              <input 
                type="text" 
                readOnly 
                value={url}
                className="w-full bg-black border border-zinc-800 py-4 pl-4 pr-12 text-xs font-mono text-zinc-400 rounded-xl focus:outline-none"
              />
              <button 
                onClick={handleCopy}
                className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-[#C49A2C] rounded-lg text-white hover:bg-[#D4A83C] transition-colors"
                title="Copier le lien"
              >
                <Copy size={16} />
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

// Persistent Audio Player
import { useAppState } from '../context/AppStateContext';
import { MOCK_ARTISTS } from '../data';

export const AudioPlayer = () => {
  const { 
    queue, 
    currentSongIndex, 
    setCurrentSongIndex, 
    isPlaying, 
    setIsPlaying, 
    volume, 
    setVolume 
  } = useAppState();

  const audioRef = useRef<HTMLAudioElement>(null);
  const [progress, setProgress] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  if (queue.length === 0) return null;

  const currentSongId = queue[currentSongIndex];
  
  let currentSong = null;
  let currentArtist = null;
  for (const artist of MOCK_ARTISTS) {
    const song = artist.discography?.find(s => s.id === currentSongId);
    if (song) {
      currentSong = song;
      currentArtist = artist;
      break;
    }
  }

  if (!currentSong || !currentArtist) return null;

  const handleNext = () => {
    setCurrentSongIndex((currentSongIndex + 1) % queue.length);
  };

  const handlePrev = () => {
    setCurrentSongIndex((currentSongIndex - 1 + queue.length) % queue.length);
  };

  const formatTime = (s: number) => {
    const m = Math.floor(s / 60);
    const sec = Math.floor(s % 60);
    return `${m}:${sec.toString().padStart(2, '0')}`;
  };

  return (
    <>
      {/* Vrai élément audio HTML */}
      {currentSong.audioUrl && (
        <audio
          ref={audioRef}
          src={currentSong.audioUrl}
          autoPlay={isPlaying}
          onTimeUpdate={() => {
            if (audioRef.current) {
              setCurrentTime(audioRef.current.currentTime);
              setProgress((audioRef.current.currentTime / (audioRef.current.duration || 1)) * 100);
            }
          }}
          onLoadedMetadata={() => {
            if (audioRef.current) {
              setDuration(audioRef.current.duration);
              audioRef.current.volume = volume;
            }
          }}
          onEnded={handleNext}
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
          style={{ display: 'none' }}
        />
      )}

    <motion.div 
      initial={{ y: 100 }}
      animate={{ y: 0 }}
      className="fixed bottom-0 left-0 w-full bg-white/80 dark:bg-[#080808]/80 backdrop-blur-xl border-t border-zinc-200 dark:border-zinc-800 z-50 p-4 transition-colors"
    >
      <div className="container mx-auto flex items-center justify-between gap-8">
        {/* Track Info */}
        <div className="flex items-center gap-4 w-1/3">
          <div className="w-12 h-12 bg-zinc-100 dark:bg-zinc-900 rounded-lg overflow-hidden border border-zinc-200 dark:border-zinc-800 dark:text-white">
            <img src={currentArtist.image} alt="" className="w-full h-full object-cover" />
          </div>
          <div className="overflow-hidden">
            <div className="text-sm font-bold uppercase tracking-tight truncate text-zinc-900 dark:text-zinc-100">{currentSong.title}</div>
            <div className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest truncate">{currentArtist.name}</div>
            {currentSong.audioUrl?.includes('youtube') && (
              <a href={currentSong.audioUrl} target="_blank" rel="noopener noreferrer"
                className="text-[9px] text-[#C49A2C] font-bold uppercase tracking-widest hover:underline">
                ▶ Voir sur YouTube
              </a>
            )}
            {!currentSong.audioUrl && (
              <div className="text-[9px] text-amber-500 font-bold uppercase tracking-widest">Bientôt disponible</div>
            )}
          </div>
        </div>

        {/* Controls */}
        <div className="flex flex-col items-center gap-2 w-1/3">
          <div className="flex items-center gap-6">
            <motion.button 
              whileHover={{ scale: 1.2, color: '#C49A2C' }}
              whileTap={{ scale: 0.8 }}
              onClick={handlePrev} 
              className="text-zinc-400 transition-colors p-2"
            >
              <SkipBack size={20} />
            </motion.button>
            <motion.button 
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => {
                if (audioRef.current) {
                  if (isPlaying) { audioRef.current.pause(); }
                  else { audioRef.current.play(); }
                }
                setIsPlaying(!isPlaying);
              }}
              className="w-14 h-14 bg-zinc-900 dark:bg-white text-white dark:text-black rounded-full flex items-center justify-center shadow-xl shadow-zinc-900/10 dark:shadow-white/20 border-4 border-[#C49A2C]/0 active:border-[#C49A2C]/20 transition-all bg-gradient-to-tr from-zinc-800 to-zinc-900 dark:from-zinc-100 dark:to-white dark:text-white"
            >
              <AnimatePresence mode="wait">
                {isPlaying ? (
                  <motion.div key="pause" initial={{ opacity: 0, scale: 0.5, rotate: -90 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} exit={{ opacity: 0, scale: 0.5, rotate: 90 }}>
                    <Pause size={24} fill="currentColor" />
                  </motion.div>
                ) : (
                  <motion.div key="play" initial={{ opacity: 0, scale: 0.5, rotate: 90 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} exit={{ opacity: 0, scale: 0.5, rotate: -90 }}>
                    <Play size={24} className="ml-1" fill="currentColor" />
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.button>
            <motion.button 
              whileHover={{ scale: 1.2, color: '#C49A2C' }}
              whileTap={{ scale: 0.8 }}
              onClick={handleNext} 
              className="text-zinc-400 transition-colors p-2"
            >
              <SkipForward size={20} />
            </motion.button>
          </div>
          <div className="w-full max-w-md group cursor-pointer px-4">
            <div className="relative h-1.5 bg-zinc-200 dark:bg-zinc-800 rounded-full overflow-hidden transition-all group-hover:h-2">
              <motion.div 
                layout
                className="absolute top-0 left-0 h-full bg-[#C49A2C] transition-all" 
                style={{ width: `${progress}%` }} 
              />
              <input 
                type="range" 
                min="0" 
                max="100" 
                value={progress}
                onChange={(e) => {
                  const val = parseInt(e.target.value);
                  setProgress(val);
                  if (audioRef.current && duration) {
                    audioRef.current.currentTime = (val / 100) * duration;
                  }
                }}
                className="absolute inset-0 opacity-0 cursor-pointer z-10"
                aria-label="Progress"
              />
            </div>
            <div className="flex justify-between mt-1 px-1">
              <span className="text-[9px] font-mono font-bold text-zinc-500 tabular-nums">{formatTime(currentTime)}</span>
              <span className="text-[9px] font-mono font-bold text-zinc-500 tabular-nums">{duration ? formatTime(duration) : currentSong.duration}</span>
            </div>
          </div>
        </div>

        {/* Volume / Extra */}
        <div className="flex items-center justify-end gap-8 w-1/3 text-zinc-400 pr-4">
          <div className="flex items-center gap-4 group min-w-[140px]">
             <motion.div 
               whileHover={{ scale: 1.2 }}
               animate={{ color: volume === 0 ? '#ef4444' : '#9ca3af' }}
             >
               <Volume2 size={18} className="transition-colors" />
             </motion.div>
             <div className="flex-1 relative h-1.5 bg-zinc-100 dark:bg-zinc-800/50 rounded-full cursor-pointer group/slider transition-all hover:h-2.5">
                <motion.div 
                  layout
                  className="h-full bg-gradient-to-r from-[#C49A2C] to-[#E8B93C] group-hover/slider:from-[#D4A83C] group-hover/slider:to-blue-300 transition-all shadow-[0_0_15px_rgba(196,154,44,0.4)] relative" 
                  style={{ width: `${volume * 100}%` }} 
                >
                  <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 bg-white rounded-full shadow-lg scale-0 group-hover/slider:scale-100 transition-transform" />
                </motion.div>
                <input 
                  type="range" 
                  min="0" 
                  max="1" 
                  step="0.01"
                  value={volume}
                  onChange={(e) => {
                    const v = parseFloat(e.target.value);
                    setVolume(v);
                    if (audioRef.current) audioRef.current.volume = v;
                  }}
                  className="absolute inset-0 opacity-0 cursor-pointer z-10"
                  aria-label="Volume"
                />
             </div>
          </div>
          <motion.div 
            whileHover={{ scale: 1.2, color: '#C49A2C' }}
            whileTap={{ scale: 0.9 }}
            className="cursor-pointer transition-colors"
          >
            <Music2 size={18} />
          </motion.div>
        </div>
      </div>
    </motion.div>
    </>
  );
};
