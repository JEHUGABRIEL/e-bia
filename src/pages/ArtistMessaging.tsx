import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Search, 
  Send, 
  MoreVertical, 
  User, 
  MessageSquare, 
  Plus, 
  ChevronLeft,
  Users,
  X
} from 'lucide-react';
import { db } from '../lib/firebase';
import { 
  collection, 
  query, 
  where, 
  orderBy, 
  onSnapshot, 
  addDoc, 
  serverTimestamp,
  doc,
  getDocs,
  setDoc,
  limit,
  Timestamp,
  arrayUnion,
  arrayRemove,
  updateDoc
} from 'firebase/firestore';
import { Conversation, PrivateMessage, Artist } from '../types';
import { useAppState } from '../context/AppStateContext';
import { MOCK_ARTISTS } from '../data';

export default function ArtistMessaging() {
  const { user } = useAppState();
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [activeConv, setActiveConv] = useState<Conversation | null>(null);
  const [messages, setMessages] = useState<PrivateMessage[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [showNewChat, setShowNewChat] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!user) return;

    const convCol = query(
      collection(db, 'conversations'),
      where('participantIds', 'array-contains', user.uid),
      orderBy('updatedAt', 'desc')
    );

    const unsubConv = onSnapshot(convCol, (snapshot) => {
      const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Conversation));
      setConversations(data);
      setIsLoading(false);
    });

    return () => unsubConv();
  }, [user]);

  useEffect(() => {
    if (!activeConv) return;

    const msgCol = query(
      collection(db, 'conversations', activeConv.id, 'messages'),
      orderBy('createdAt', 'asc'),
      limit(100)
    );

    const unsubMsg = onSnapshot(msgCol, (snapshot) => {
      const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as PrivateMessage));
      setMessages(data);
    });

    return () => unsubMsg();
  }, [activeConv]);

  useEffect(() => {
    if (!activeConv || !user) return;
    if (activeConv.unreadBy?.includes(user.uid)) {
      const convRef = doc(db, 'conversations', activeConv.id);
      updateDoc(convRef, {
        unreadBy: arrayRemove(user.uid)
      });
    }
  }, [activeConv, user]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !activeConv || !newMessage.trim()) return;

    const messageContent = newMessage;
    setNewMessage('');

    // Optimistic UI update
    const optimisticMsg: PrivateMessage = {
      id: 'temp-' + Date.now(),
      conversationId: activeConv.id,
      senderId: user.uid,
      participantIds: activeConv.participantIds,
      content: messageContent,
      createdAt: Timestamp.now()
    };
    setMessages(prev => [...prev, optimisticMsg]);

    try {
      const msgData = {
        conversationId: activeConv.id,
        senderId: user.uid,
        participantIds: activeConv.participantIds,
        content: messageContent,
        createdAt: serverTimestamp()
      };

      await addDoc(collection(db, 'conversations', activeConv.id, 'messages'), msgData);
      
      const convRef = doc(db, 'conversations', activeConv.id);
      const otherParticipants = activeConv.participantIds.filter(id => id !== user.uid);
      
      await updateDoc(convRef, { 
        lastMessage: messageContent,
        updatedAt: serverTimestamp(),
        unreadBy: arrayUnion(...otherParticipants)
      });
    } catch (error) {
      console.error("Error sending private message:", error);
      // Optional: rollback optimistic UI on error
      setMessages(prev => prev.filter(m => m.id !== optimisticMsg.id));
      setNewMessage(messageContent);
    }
  };

  const startConversation = async (otherArtistId: string) => {
    if (!user) return;

    // Check if conversation already exists
    const existing = conversations.find(c => c.participantIds.includes(otherArtistId));
    if (existing) {
      setActiveConv(existing);
      setShowNewChat(false);
      return;
    }

    // Create new conversation
    try {
      const convData = {
        participantIds: [user.uid, otherArtistId],
        updatedAt: serverTimestamp(),
        lastMessage: "Nouvelle demande de collaboration"
      };
      const docRef = await addDoc(collection(db, 'conversations'), convData);
      setActiveConv({ id: docRef.id, ...convData } as Conversation);
      setShowNewChat(false);
    } catch (error) {
      console.error("Error starting conversation:", error);
    }
  };

  const filteredArtists = MOCK_ARTISTS.filter(a => 
    a.name.toLowerCase().includes(searchQuery.toLowerCase()) && 
    a.id.toString() !== user?.uid // Mock IDs are numbers, so maybe need to handle this discrepancy
  );

  if (isLoading) {
    return (
      <div className="h-[600px] flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-[#C49A2C] border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="h-[calc(100vh-120px)] lg:h-[calc(100vh-200px)] flex flex-col lg:flex-row bg-white dark:bg-zinc-950 rounded-[24px] lg:rounded-[32px] border border-zinc-200 dark:border-zinc-900 shadow-xl overflow-hidden relative dark:text-white">
      
      {/* New Conversation Modal */}
      <AnimatePresence>
        {showNewChat && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowNewChat(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-6"
            >
              <motion.div 
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
                className="w-full max-w-md bg-white dark:bg-zinc-900 rounded-[32px] border border-zinc-200 dark:border-zinc-800 shadow-2xl p-8 text-zinc-900 dark:text-white"
              >
                <div className="flex justify-between items-center mb-8">
                  <h3 className="text-xl font-display uppercase italic tracking-tight text-zinc-900 dark:text-white">Nouvelle collaboration</h3>
                  <button onClick={() => setShowNewChat(false)} className="p-2 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-full transition-colors">
                    <X size={20} />
                  </button>
                </div>

                <div className="relative mb-6">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400" size={18} />
                  <input 
                    type="text" 
                    placeholder="Chercher un artiste..."
                    className="w-full bg-zinc-50 dark:bg-black border border-zinc-200 dark:border-zinc-800 rounded-2xl py-4 pl-12 pr-4 text-sm focus:outline-none focus:border-[#D4A83C] transition-all"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>

                <div className="max-h-[300px] overflow-y-auto space-y-2 pr-2">
                  {filteredArtists.map(artist => (
                    <button 
                      key={artist.id}
                      onClick={() => startConversation(artist.id.toString())}
                      className="w-full p-4 flex items-center gap-4 hover:bg-zinc-50 dark:hover:bg-zinc-800 rounded-2xl transition-all border border-transparent hover:border-zinc-200 dark:hover:border-zinc-700"
                    >
                      <div className="w-12 h-12 rounded-xl overflow-hidden border border-zinc-200 dark:border-zinc-800">
                        <img src={artist.image} alt="" className="w-full h-full object-cover" />
                      </div>
                      <div className="text-left">
                        <div className="text-sm font-bold uppercase tracking-tight text-zinc-900 dark:text-white">{artist.name}</div>
                        <div className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest">{artist.genre}</div>
                      </div>
                      <Plus size={16} className="ml-auto text-[#C49A2C]" />
                    </button>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Sidebar: Conversations List */}
      <div className={`w-full lg:w-96 border-r border-zinc-200 dark:border-zinc-900 flex flex-col bg-white dark:bg-black ${activeConv ? 'hidden lg:flex' : 'flex'}`}>
        <div className="p-8 border-b border-zinc-100 dark:border-zinc-900 bg-zinc-50/50 dark:bg-zinc-900/10 dark:text-white">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-sm font-bold uppercase tracking-[0.2em] text-zinc-900 dark:text-white flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-[#C49A2C] flex items-center justify-center text-white">
                <MessageSquare size={16} />
              </div>
              Collaborations
            </h3>
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowNewChat(true)}
              className="p-3 bg-[#C49A2C] rounded-xl text-white hover:bg-[#D4A83C] transition-colors shadow-lg shadow-amber-600/20"
            >
              <Plus size={20} />
            </motion.button>
          </div>
          <div className="relative group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400 group-focus-within:text-[#C49A2C] transition-colors" size={16} />
            <input 
              type="text" 
              placeholder="Rechercher conversation..." 
              className="w-full bg-white dark:bg-black border border-zinc-200 dark:border-zinc-800 rounded-xl py-3 pl-10 pr-4 text-xs focus:outline-none focus:border-[#D4A83C] transition-all font-medium shadow-sm"
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto space-y-1 p-4">
          {conversations.length > 0 ? conversations.map((conv) => {
            const otherParticipantId = conv.participantIds.find(id => id !== user?.uid);
            const otherArtist = MOCK_ARTISTS.find(a => a.id.toString() === otherParticipantId);
            
            return (
              <motion.button 
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                key={conv.id}
                onClick={() => setActiveConv(conv)}
                className={`w-full p-6 flex items-start gap-4 rounded-3xl transition-all border border-transparent text-left relative ${activeConv?.id === conv.id ? 'bg-[#C49A2C] text-white shadow-xl shadow-amber-600/20' : 'hover:bg-zinc-50 dark:hover:bg-zinc-900 hover:border-zinc-100 dark:hover:border-zinc-800'}`}
              >
                {conv.unreadBy?.includes(user?.uid || '') && activeConv?.id !== conv.id && (
                  <div className="absolute top-6 right-6 w-3 h-3 bg-rose-500 rounded-full border-2 border-white dark:border-zinc-950 animate-pulse" />
                )}
                <div className="w-14 h-14 rounded-2xl bg-zinc-100 dark:bg-zinc-800 overflow-hidden shrink-0 border border-zinc-200 dark:border-zinc-700 shadow-sm relative">
                   <img src={otherArtist?.image || `https://ui-avatars.com/api/?name=${otherParticipantId}&background=random`} alt="" className="w-full h-full object-cover" />
                   <div className="absolute bottom-1 right-1 w-3 h-3 bg-emerald-500 rounded-full border-2 border-white dark:border-black" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className={`text-[11px] font-bold uppercase tracking-tight truncate ${activeConv?.id === conv.id ? 'text-white' : 'text-zinc-900 dark:text-white'}`}>
                    {otherArtist?.name || `Artiste ID: ${otherParticipantId?.slice(0, 4)}`}
                  </div>
                  <div className={`text-[10px] truncate mt-1 ${activeConv?.id === conv.id ? 'text-amber-100 opacity-80' : 'text-zinc-500'}`}>
                    {conv.lastMessage || 'Nouvelle conversation'}
                  </div>
                  <div className={`text-[8px] font-bold uppercase tracking-widest mt-2 ${activeConv?.id === conv.id ? 'text-blue-200' : 'text-zinc-300'}`}>
                    {conv.updatedAt?.seconds ? new Date(conv.updatedAt.seconds * 1000).toLocaleDateString() : 'En attente'}
                  </div>
                </div>
              </motion.button>
            );
          }) : (
            <div className="p-12 text-center">
              <div className="w-16 h-16 rounded-[24px] bg-zinc-100 dark:bg-zinc-900 flex items-center justify-center text-zinc-300 dark:text-zinc-800 mx-auto mb-6">
                <Users size={32} />
              </div>
              <p className="text-[10px] uppercase font-bold text-zinc-400 tracking-widest italic">Aucun contact actif</p>
              <button 
                onClick={() => setShowNewChat(true)}
                className="mt-4 text-[10px] font-bold uppercase text-[#C49A2C] hover:underline"
              >
                Lancer une invitation
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Main Chat Area */}
      <div className={`flex-1 flex flex-col bg-zinc-50/50 dark:bg-zinc-900/20 ${!activeConv ? 'hidden lg:flex items-center justify-center' : 'flex'}`}>
        {activeConv ? (
          <>
            {/* Chat Header */}
            <div className="px-8 py-6 bg-white dark:bg-black border-b border-zinc-100 dark:border-zinc-900 flex items-center justify-between">
              <div className="flex items-center gap-6">
                <button onClick={() => setActiveConv(null)} className="lg:hidden p-2 text-zinc-400 hover:text-[#C49A2C] transition-colors">
                   <ChevronLeft size={24} />
                </button>
                <div className="w-12 h-12 rounded-2xl bg-zinc-100 dark:bg-zinc-800 overflow-hidden shadow-sm border border-zinc-200 dark:border-zinc-800">
                   <img src={`https://ui-avatars.com/api/?name=Chat&background=random`} alt="" />
                </div>
                <div>
                   <h4 className="text-sm font-bold uppercase tracking-tighter text-zinc-900 dark:text-white italic">Session de Collaboration</h4>
                   <div className="flex items-center gap-2 mt-0.5">
                      <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                      <span className="text-[9px] text-zinc-400 font-bold uppercase tracking-widest">Canal Chiffré par E-Bia</span>
                   </div>
                </div>
              </div>
              <div className="flex items-center gap-4">
                 <button className="px-5 py-2 bg-zinc-50 dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-xl text-[10px] font-bold uppercase tracking-widest hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors dark:text-white">Voir Profil</button>
                 <button className="p-3 text-zinc-400 hover:bg-zinc-50 dark:hover:bg-zinc-800 rounded-xl transition-all">
                    <MoreVertical size={20} />
                 </button>
              </div>
            </div>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-4 md:p-10 space-y-4 md:space-y-8 scroll-smooth">
               {messages.length === 0 && (
                 <div className="h-full flex flex-col items-center justify-center text-center opacity-40">
                    <div className="w-16 h-16 rounded-full border-2 border-dashed border-zinc-400 mb-4 flex items-center justify-center">
                      <MessageSquare size={24} />
                    </div>
                    <p className="text-xs font-bold uppercase tracking-widest">Commencez la discussion...</p>
                 </div>
               )}
               {messages.map((msg, i) => {
                 const isMe = msg.senderId === user?.uid;
                 return (
                   <motion.div 
                     key={msg.id}
                     initial={{ opacity: 0, y: 10, scale: 0.95 }}
                     animate={{ opacity: 1, y: 0, scale: 1 }}
                     className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}
                   >
                     <div className={`max-w-[85%] md:max-w-[80%] flex flex-col ${isMe ? 'items-end' : 'items-start'}`}>
                        <div className={`p-4 md:p-5 rounded-[20px] md:rounded-[28px] shadow-sm ${
                          isMe 
                            ? 'bg-[#C49A2C] text-white rounded-tr-none shadow-amber-600/20' 
                            : 'bg-white dark:bg-zinc-900 text-zinc-800 dark:text-zinc-200 border border-zinc-100 dark:border-zinc-800 rounded-tl-none shadow-zinc-900/5'
                        }`}>
                           <p className="text-[12px] md:text-[13px] font-light leading-relaxed">{msg.content}</p>
                        </div>
                        <div className={`text-[8px] md:text-[9px] font-bold uppercase tracking-widest mt-2 px-2 ${isMe ? 'text-zinc-400' : 'text-zinc-500 opacity-60'}`}>
                           {msg.createdAt?.seconds ? new Date(msg.createdAt.seconds * 1000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : '...'}
                        </div>
                     </div>
                   </motion.div>
                 );
               })}
               <div ref={chatEndRef} />
            </div>

            {/* Input Area */}
            <div className="p-4 md:p-8 border-t border-zinc-100 dark:border-zinc-900 bg-white dark:bg-black">
               <form onSubmit={handleSendMessage} className="flex gap-2 md:gap-4 items-center bg-zinc-50 dark:bg-zinc-900/50 p-2 pl-4 md:pl-6 rounded-[20px] md:rounded-[28px] border border-zinc-100 dark:border-zinc-800 shadow-inner group focus-within:ring-2 ring-[#C49A2C]/10 transition-all dark:text-white">
                  <input 
                    type="text" 
                    placeholder="Message..."
                    className="flex-1 bg-transparent border-none py-3 md:py-4 text-sm focus:outline-none focus:ring-0 font-medium placeholder:text-zinc-400 dark:text-white"
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                  />
                  <motion.button 
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    type="submit"
                    disabled={!newMessage.trim()}
                    className="w-10 h-10 md:w-14 md:h-14 bg-[#C49A2C] text-white rounded-[16px] md:rounded-[20px] flex items-center justify-center hover:bg-[#D4A83C] transition-all shadow-xl shadow-amber-600/20 disabled:opacity-50"
                  >
                     <Send size={16} className={newMessage.trim() ? "translate-x-0.5 -translate-y-0.5" : ""} />
                  </motion.button>
               </form>
            </div>
          </>
        ) : (
          <div className="text-center p-12 max-w-sm">
             <motion.div 
               animate={{ y: [0, -10, 0] }}
               transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
               className="w-32 h-32 bg-[#C49A2C]/5 rounded-[48px] flex items-center justify-center text-[#C49A2C] mx-auto mb-10 border border-[#C49A2C]/10 shadow-inner"
             >
                <div className="w-16 h-16 rounded-full bg-[#C49A2C] flex items-center justify-center text-white shadow-xl shadow-amber-600/20">
                  <MessageSquare size={32} />
                </div>
             </motion.div>
             <h3 className="text-4xl font-display uppercase italic mb-6 text-zinc-900 dark:text-white tracking-tighter leading-[0.9]">
               Le Hub de <br /> <span className="text-[#C49A2C]">Collaboration</span>
             </h3>
             <p className="text-sm font-light text-zinc-500 mb-10 leading-relaxed italic">
               Créez des connexions, discutez de vos projets et faites briller la scène musicale centrafricaine ensemble.
             </p>
             <button 
               onClick={() => setShowNewChat(true)}
               className="w-full py-5 bg-white dark:bg-zinc-900 border-2 border-zinc-100 dark:border-zinc-800 font-bold uppercase tracking-widest text-[11px] rounded-2xl hover:border-[#C49A2C] hover:text-[#C49A2C] transition-all shadow-lg active:scale-95 dark:text-white"
             >
                Lancer une nouvelle discussion
             </button>
          </div>
        )}
      </div>
    </div>
  );
}
