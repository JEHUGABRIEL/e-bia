import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Bell, 
  Sun, 
  Moon, 
  X, 
  Circle,
  Calendar,
  Zap
} from 'lucide-react';
import { useAppState } from '../context/AppStateContext';

export const ThemeToggle = () => {
  const { theme, toggleTheme } = useAppState();

  return (
    <button 
      onClick={toggleTheme}
      className="p-3 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl text-zinc-500 dark:text-zinc-400 hover:text-primary transition-all shadow-sm group"
      title={`Passer en mode ${theme === 'dark' ? 'clair' : 'sombre'}`}
    >
      {theme === 'dark' ? <Sun size={20} className="group-hover:rotate-45 transition-transform" /> : <Moon size={20} className="group-hover:-rotate-12 transition-transform" />}
    </button>
  );
};

export const NotificationCenter = () => {
  const { notifications, markAsRead } = useAppState();
  const [isOpen, setIsOpen] = useState(false);
  
  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <div className="relative">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="p-3 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl text-zinc-500 dark:text-zinc-400 hover:text-primary transition-all shadow-sm relative group"
      >
        <Bell size={20} className="group-hover:ring-offset-2 transition-all" />
        {unreadCount > 0 && (
          <span className="absolute -top-1 -right-1 w-5 h-5 bg-primary text-white text-[10px] font-bold rounded-full flex items-center justify-center border-2 border-white dark:border-[#000511]">
            {unreadCount}
          </span>
        )}
      </button>

      <AnimatePresence>
        {isOpen && (
          <>
            <div 
              className="fixed inset-0 z-40" 
              onClick={() => setIsOpen(false)} 
            />
            <motion.div 
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.95 }}
              className="absolute right-0 mt-4 w-80 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-3xl shadow-2xl z-50 overflow-hidden"
            >
              <div className="p-6 border-b border-zinc-100 dark:border-zinc-800 flex items-center justify-between">
                <h3 className="text-xs font-bold uppercase tracking-widest text-zinc-500">Notifications</h3>
                <button onClick={() => setIsOpen(false)}>
                  <X size={14} className="text-zinc-400" />
                </button>
              </div>

              <div className="max-h-96 overflow-y-auto">
                {notifications.length > 0 ? (
                  notifications.map((notif) => (
                    <div 
                      key={notif.id}
                      onClick={() => markAsRead(notif.id)}
                      className={`p-6 border-b border-zinc-100 dark:border-zinc-800 flex gap-4 hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-colors cursor-pointer group ${!notif.read ? 'bg-primary/5 dark:bg-primary/10' : ''}`}
                    >
                      <div className={`mt-1 p-2 rounded-lg ${
                        notif.type === 'release' ? 'bg-primary/10 text-primary' :
                        notif.type === 'event' ? 'bg-secondary/10 text-secondary' :
                        'bg-zinc-100 dark:bg-zinc-800 text-zinc-500'
                      }`}>
                        {notif.type === 'release' ? <Zap size={14} /> : 
                         notif.type === 'event' ? <Calendar size={14} /> : 
                         <Bell size={14} />}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2 mb-1">
                          <h4 className="text-sm font-bold truncate text-zinc-900 dark:text-zinc-100">{notif.title}</h4>
                          {!notif.read && <Circle size={8} fill="currentColor" className="text-primary flex-shrink-0 mt-1" />}
                        </div>
                        <p className="text-xs text-zinc-500 leading-relaxed mb-2 line-clamp-2">{notif.message}</p>
                        <span className="text-[10px] text-zinc-400 font-mono italic">Il y a quelques instants</span>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="p-12 text-center">
                    <Bell size={32} className="mx-auto text-zinc-200 dark:text-zinc-800 mb-4" />
                    <p className="text-xs text-zinc-400 uppercase tracking-widest font-bold">Aucune notification</p>
                  </div>
                )}
              </div>
              
              {notifications.length > 0 && (
                <div className="p-4 bg-zinc-50 dark:bg-zinc-800/50 text-center">
                  <button className="text-[10px] uppercase font-bold tracking-widest text-zinc-500 hover:text-[#D4A83C] transition-colors">
                    Tout marquer comme lu
                  </button>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};
