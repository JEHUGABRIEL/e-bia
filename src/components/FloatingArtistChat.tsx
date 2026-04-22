import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, X, Send, User } from 'lucide-react';
import { useAppState } from '../context/AppStateContext';
import { Link } from 'react-router-dom';

export const FloatingArtistChat: React.FC = () => {
  const { user, unreadMessagesCount } = useAppState();
  const [isOpen, setIsOpen] = useState(false);

  // Only show for artists (or all users for this demo if preferred, but request says "artiste")
  if (!user) return null;

  return (
    <div className="fixed bottom-32 right-8 z-[100] flex flex-col items-end gap-4 pointer-events-auto">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            className="w-80 h-[450px] bg-white dark:bg-zinc-900 rounded-[32px] shadow-2xl border border-zinc-100 dark:border-zinc-800 flex flex-col overflow-hidden dark:text-white"
          >
            {/* Header */}
            <div className="p-6 bg-[#C49A2C] text-white flex justify-between items-center">
              <div>
                <h3 className="text-xs font-bold uppercase tracking-widest leading-none mb-1 italic">E-BIA CHAT</h3>
                <p className="text-[10px] opacity-70">Collaboration & Networking</p>
              </div>
              <button onClick={() => setIsOpen(false)} className="p-2 hover:bg-white/10 rounded-xl transition-colors">
                <X size={18} />
              </button>
            </div>

            {/* Chat Preview / Quick Messages */}
            <div className="flex-1 p-6 flex flex-col items-center justify-center text-center">
              <div className="w-16 h-16 bg-zinc-100 dark:bg-zinc-800 rounded-full flex items-center justify-center mb-6">
                <div className="relative">
                   <MessageSquare className="text-[#C49A2C]" size={32} />
                   {unreadMessagesCount > 0 && (
                     <div className="absolute -top-1 -right-1 w-4 h-4 bg-rose-500 rounded-full border-2 border-white dark:border-zinc-900" />
                   )}
                </div>
              </div>
              <h4 className="text-sm font-bold uppercase tracking-tight text-zinc-900 dark:text-white mb-2 italic">Besoin d'un Feat ?</h4>
              <p className="text-[10px] text-zinc-500 max-w-[200px] leading-relaxed mb-6 italic">
                Communiquez instantanément avec la communauté artistique sur E-Bia.
              </p>
              <Link 
                to="/dashboard/messages" 
                onClick={() => setIsOpen(false)}
                className="px-8 py-3 bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 rounded-xl text-[10px] font-bold uppercase tracking-widest hover:scale-105 transition-all shadow-lg"
              >
                Ouvrir ma messagerie
              </Link>
            </div>

            {/* Bottom Input (Visual only for quick start) */}
            <div className="p-4 bg-zinc-50 dark:bg-black/20 border-t border-zinc-100 dark:border-zinc-800">
               <div className="flex gap-2 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-2 pl-4 text-zinc-900 dark:text-white">
                 <input type="text" placeholder="Dites bonjour..." className="flex-1 bg-transparent text-[10px] focus:outline-none" />
                 <button className="w-8 h-8 bg-[#C49A2C] text-white rounded-xl flex items-center justify-center">
                   <Send size={14} />
                 </button>
               </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(!isOpen)}
        className={`w-16 h-16 rounded-[22px] flex items-center justify-center shadow-2xl relative pointer-events-auto transition-colors ${
          isOpen ? 'bg-zinc-900 dark:bg-white text-white dark:text-zinc-900' : 'bg-[#C49A2C] text-white'
        }`}
      >
        {isOpen ? <X size={24} /> : <MessageSquare size={24} />}
        {!isOpen && unreadMessagesCount > 0 && (
           <motion.div 
             initial={{ scale: 0 }}
             animate={{ scale: 1 }}
             className="absolute -top-1 -right-1 w-6 h-6 bg-rose-500 rounded-full border-2 border-white dark:border-zinc-900 flex items-center justify-center shadow-lg"
           >
              <span className="text-[10px] font-bold text-white leading-none">{unreadMessagesCount}</span>
           </motion.div>
        )}
      </motion.button>
    </div>
  );
};
