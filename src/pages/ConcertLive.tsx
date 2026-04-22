import React, { useState, useEffect, useRef } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Video, 
  Users, 
  Send, 
  MessageSquare, 
  X, 
  Heart, 
  ShoppingBag,
  Gift,
  Share2,
  ChevronLeft
} from 'lucide-react';
import { db } from '../lib/firebase';
import { 
  collection, 
  query, 
  orderBy, 
  limit, 
  onSnapshot, 
  addDoc, 
  serverTimestamp,
  doc,
  getDoc
} from 'firebase/firestore';
import { VirtualConcert, ChatMessage } from '../types';
import { useAppState } from '../context/AppStateContext';

export default function ConcertLive() {
  const { concertId } = useParams<{ concertId: string }>();
  const { user } = useAppState();
  const navigate = useNavigate();
  const chatEndRef = useRef<HTMLDivElement>(null);
  
  const [concert, setConcert] = useState<VirtualConcert | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const [isChatOpen, setIsChatOpen] = useState(true);
  const [showMerch, setShowMerch] = useState(false);
  const [likes, setLikes] = useState(1240);

  useEffect(() => {
    if (!concertId) return;

    // Fetch Concert Info
    const concertRef = doc(db, 'virtual_concerts', concertId);
    const unsubConcert = onSnapshot(concertRef, (doc) => {
      if (doc.exists()) {
        const data = { id: doc.id, ...doc.data() } as VirtualConcert;
        if (data.status !== 'live') {
          // navigate('/virtual-concerts'); // Maybe not immediately for replays
        }
        setConcert(data);
      }
    });

    // Real-time Chat
    const chatCol = query(
      collection(db, 'virtual_concerts', concertId, 'chat'),
      orderBy('createdAt', 'desc'),
      limit(50)
    );
    const unsubChat = onSnapshot(chatCol, (snapshot) => {
      const msgs = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as ChatMessage));
      setMessages(msgs.reverse());
    });

    return () => {
      unsubConcert();
      unsubChat();
    };
  }, [concertId, navigate]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !newMessage.trim() || !concertId) return;

    try {
      await addDoc(collection(db, 'virtual_concerts', concertId, 'chat'), {
        concertId,
        authorId: user.uid,
        authorName: user.displayName,
        content: newMessage,
        createdAt: serverTimestamp()
      });
      setNewMessage('');
    } catch (error) {
      console.error("Error sending message:", error);
    }
  };

  const handleLike = () => {
    setLikes(prev => prev + 1);
    // In a real app, sync this to Firestore with increment()
  };

  if (!concert) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black flex flex-col lg:flex-row overflow-hidden transition-colors">
      {/* Video / Stream Content */}
      <div className="flex-1 relative bg-zinc-950 flex flex-col dark:text-white">
        {/* Top Overlay */}
        <div className="absolute top-0 left-0 w-full p-8 z-20 flex items-center justify-between pointer-events-none">
          <div className="flex items-center gap-6 pointer-events-auto">
             <Link to="/virtual-concerts" className="w-12 h-12 rounded-2xl bg-black/40 backdrop-blur-xl border border-white/10 flex items-center justify-center text-white hover:bg-white hover:text-black transition-all">
               <ChevronLeft size={24} />
             </Link>
             <div>
                <h1 className="text-xl font-display uppercase italic text-white tracking-widest">{concert.title}</h1>
                <div className="flex items-center gap-3 mt-1">
                   <div className="flex items-center gap-2 px-3 py-1 bg-red-600 rounded-full">
                      <div className="w-1.5 h-1.5 bg-white rounded-full animate-pulse" />
                      <span className="text-[8px] font-bold text-white uppercase tracking-widest">LIVE</span>
                   </div>
                   <div className="flex items-center gap-2 px-3 py-1 bg-black/40 backdrop-blur-md rounded-full text-white/60 border border-white/10">
                      <Users size={10} className="text-[#D4A83C]" />
                      <span className="text-[8px] font-bold tracking-widest uppercase">3,542 SPECTATEURS</span>
                   </div>
                </div>
             </div>
          </div>

          <div className="flex items-center gap-4 pointer-events-auto">
             <button className="px-6 py-3 bg-white/10 backdrop-blur-xl hover:bg-white/20 transition-all border border-white/10 rounded-2xl text-white text-[10px] font-bold uppercase tracking-widest flex items-center gap-2">
               <Share2 size={16} /> Partager
             </button>
             <button onClick={() => setIsChatOpen(!isChatOpen)} className="lg:hidden w-12 h-12 rounded-2xl bg-white text-black flex items-center justify-center">
                <MessageSquare size={20} />
             </button>
          </div>
        </div>

        {/* The "Video" Player (Mocked) */}
        <div className="flex-1 relative overflow-hidden group">
           <img 
              src="/artists/veyzo.png" 
              alt="Live Stream"
              className="w-full h-full object-cover brightness-50 group-hover:brightness-75 transition-all duration-1000"
              referrerPolicy="no-referrer"
           />
           {/* Visualizer / Overlay Effects */}
           <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/20" />
           <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-24 h-24 rounded-full border-4 border-primary/20 flex items-center justify-center animate-ping absolute" />
              <div className="text-white/20 font-display text-9xl uppercase italic tracking-tighter select-none rotate-12">LIVE</div>
           </div>

           {/* Floating Reactions Bottom Right */}
           <div className="absolute bottom-12 right-12 flex flex-col gap-4 items-end">
              <motion.button 
                whileHover={{ scale: 1.1 }}
                whileActive={{ scale: 0.9 }}
                onClick={handleLike}
                className="w-16 h-16 rounded-full bg-primary flex items-center justify-center text-white shadow-2xl shadow-primary/40 relative group"
              >
                 <Heart size={24} fill="currentColor" />
                 <span className="absolute -top-12 bg-white text-primary text-[10px] font-bold px-3 py-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">{likes} KIF</span>
              </motion.button>
              <button onClick={() => setShowMerch(!showMerch)} className="w-16 h-16 rounded-full bg-white/10 backdrop-blur-xl border border-white/20 flex items-center justify-center text-white hover:bg-white hover:text-black transition-all">
                 <ShoppingBag size={24} />
              </button>
              <button className="w-16 h-16 rounded-full bg-secondary flex items-center justify-center text-white border border-white/10 shadow-xl shadow-secondary/20">
                 <Gift size={24} />
              </button>
           </div>
        </div>
      </div>

      {/* Chat Sidebar */}
      <AnimatePresence>
        {isChatOpen && (
          <motion.div 
            initial={{ x: 400 }}
            animate={{ x: 0 }}
            exit={{ x: 400 }}
            className="w-full lg:w-[400px] h-[400px] lg:h-full bg-white dark:bg-zinc-900 border-l border-zinc-100 dark:border-zinc-800 flex flex-col shadow-2xl z-30 dark:text-white"
          >
            {/* Chat Header */}
            <div className="p-8 border-b border-zinc-100 dark:border-zinc-800 flex items-center justify-between bg-zinc-50 dark:bg-zinc-950/40 dark:text-white">
               <div>
                  <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-zinc-900 dark:text-white flex items-center gap-2">
                    <MessageSquare size={14} className="text-primary" /> Chat en Direct
                  </h3>
                  <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest mt-1 italic">Rejoignez la conversation</p>
               </div>
               <button onClick={() => setIsChatOpen(false)} className="text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors">
                  <X size={20} />
               </button>
            </div>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-8 space-y-6 scroll-smooth scrollbar-thin scrollbar-thumb-zinc-200 dark:scrollbar-thumb-zinc-800">
               {messages.map((msg, i) => (
                 <motion.div 
                   key={msg.id}
                   initial={{ opacity: 0, scale: 0.9 }}
                   animate={{ opacity: 1, scale: 1 }}
                   className="flex gap-4"
                 >
                    <div className="w-10 h-10 rounded-xl bg-zinc-100 dark:bg-zinc-800 shrink-0 border border-zinc-200 dark:border-zinc-700 overflow-hidden">
                       <img src={`https://ui-avatars.com/api/?name=${msg.authorName}&background=random`} alt="" />
                    </div>
                    <div>
                       <div className="flex items-center gap-3 mb-1">
                          <span className="text-[10px] items-center gap-1 font-bold tracking-widest uppercase text-zinc-400 group flex">
                             <span className={msg.authorId === user?.uid ? 'text-primary' : 'text-zinc-500'}>{msg.authorName}</span>
                             {/* Badge logic here if they have one */}
                          </span>
                       </div>
                       <p className="text-[11px] text-zinc-700 dark:text-zinc-300 leading-relaxed font-medium py-2 px-3 bg-zinc-50 dark:bg-zinc-800/50 rounded-tr-2xl rounded-br-2xl rounded-bl-2xl">
                          {msg.content}
                       </p>
                    </div>
                 </motion.div>
               ))}
               <div ref={chatEndRef} />
            </div>

            {/* Input Area */}
            <div className="p-8 border-t border-zinc-100 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-950/20 dark:text-white">
               {user ? (
                 <form onSubmit={handleSendMessage} className="flex gap-4">
                    <input 
                      type="text" 
                      placeholder="Tapez votre message..."
                      className="flex-1 bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-2xl px-6 py-4 text-sm focus:outline-none focus:border-primary transition-all shadow-sm dark:text-white"
                      value={newMessage}
                      onChange={(e) => setNewMessage(e.target.value)}
                    />
                    <button 
                      type="submit"
                      disabled={!newMessage.trim()}
                      className="w-14 h-14 bg-primary text-white rounded-2xl flex items-center justify-center hover:scale-105 active:scale-95 transition-all shadow-lg shadow-primary/20 disabled:opacity-50"
                    >
                       <Send size={20} />
                    </button>
                 </form>
               ) : (
                 <Link to="/login" className="w-full py-4 bg-zinc-900 text-white rounded-2xl text-[10px] font-bold uppercase tracking-widest flex items-center justify-center dark:text-white">
                    Connectez-vous pour parler
                 </Link>
               )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Merch Modal (Mock) */}
      <AnimatePresence>
         {showMerch && (
           <motion.div 
             initial={{ opacity: 0 }}
             animate={{ opacity: 1 }}
             exit={{ opacity: 0 }}
             className="fixed inset-0 z-[60] bg-black/80 backdrop-blur-xl flex items-center justify-center p-6"
           >
              <motion.div 
                initial={{ scale: 0.9, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                className="w-full max-w-4xl bg-white dark:bg-zinc-900 rounded-[56px] overflow-hidden shadow-2xl relative dark:text-white"
              >
                 <button onClick={() => setShowMerch(false)} className="absolute top-10 right-10 z-10 text-zinc-400 hover:text-black dark:hover:text-white">
                    <X size={32} />
                 </button>
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
                    <div className="p-16 flex flex-col justify-center">
                       <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-primary mb-10 block">PRODUIT EXCLUSIF (LIVE)</span>
                       <h2 className="text-5xl font-display uppercase italic leading-none mb-8 italic">{concert.merch?.[0]?.name || 'Collaboration Edition'}</h2>
                       <p className="text-lg text-zinc-500 font-light mb-12 italic leading-relaxed">
                          Soutenez l'artiste en achetant ce produit exclusif disponible uniquement pendant le concert.
                       </p>
                       <div className="flex items-center gap-10">
                          <div className="text-4xl font-display text-zinc-900 dark:text-white">
                            {concert.merch?.[0]?.price?.toLocaleString() || '15,000'} FCFA
                          </div>
                          <button className="flex-1 py-5 bg-primary text-white rounded-[24px] font-bold uppercase tracking-widest text-xs hover:scale-105 active:scale-95 transition-all shadow-xl shadow-primary/20">Acheter Maintenant</button>
                       </div>
                    </div>
                    <div className="bg-zinc-50 dark:bg-black p-16 flex items-center justify-center">
                       <div className="relative group grayscale hover:grayscale-0 transition-all duration-700">
                          <img 
                            src="/artists/kentiny.png" 
                            alt="Merch" 
                            className="w-full max-w-xs rounded-[40px] shadow-2xl"
                            referrerPolicy="no-referrer"
                          />
                          <div className="absolute -bottom-10 -right-10 w-24 h-24 bg-secondary flex items-center justify-center text-white rounded-full font-display uppercase italic text-sm animate-bounce">Rare!</div>
                       </div>
                    </div>
                 </div>
              </motion.div>
           </motion.div>
         )}
      </AnimatePresence>
    </div>
  );
}
