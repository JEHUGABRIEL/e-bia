import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { 
  ChevronLeft, 
  Send, 
  User, 
  Calendar, 
  MessageSquare,
  MoreVertical,
  Reply
} from 'lucide-react';
import { db } from '../lib/firebase';
import { 
  collection, 
  doc, 
  onSnapshot, 
  query, 
  orderBy, 
  addDoc, 
  serverTimestamp,
  getDoc
} from 'firebase/firestore';
import { ForumThread, ForumPost } from '../types';
import { useAppState } from '../context/AppStateContext';

export default function ForumThreadDetail() {
  const { threadId } = useParams<{ threadId: string }>();
  const { user } = useAppState();
  const [thread, setThread] = useState<ForumThread | null>(null);
  const [posts, setPosts] = useState<ForumPost[]>([]);
  const [newPostContent, setNewPostContent] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!threadId) return;

    // Fetch Thread Details
    const threadRef = doc(db, 'forum_threads', threadId);
    const unsubThread = onSnapshot(threadRef, (doc) => {
      if (doc.exists()) {
        setThread({ id: doc.id, ...doc.data() } as ForumThread);
      }
      setIsLoading(false);
    });

    // Fetch Posts
    const postsCol = query(
      collection(db, 'forum_threads', threadId, 'posts'),
      orderBy('createdAt', 'asc')
    );
    const unsubPosts = onSnapshot(postsCol, (snapshot) => {
      const p = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as ForumPost));
      setPosts(p);
    });

    return () => {
      unsubThread();
      unsubPosts();
    };
  }, [threadId]);

  const handleSubmitPost = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !newPostContent.trim() || !threadId) return;

    try {
      await addDoc(collection(db, 'forum_threads', threadId, 'posts'), {
        threadId,
        authorId: user.uid,
        authorName: user.displayName,
        authorPhoto: user.photoURL,
        content: newPostContent,
        createdAt: serverTimestamp()
      });
      setNewPostContent('');
    } catch (error) {
      console.error("Error adding post:", error);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!thread) {
    return (
      <div className="min-h-screen flex items-center justify-center text-center p-6">
        <div>
          <h2 className="text-2xl font-display uppercase italic mb-4">Sujet Introuvable</h2>
          <Link to="/forum" className="text-primary font-bold uppercase tracking-widest text-xs">Retour au Forum</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pb-32 pt-12">
      <div className="container mx-auto px-6 max-w-5xl">
        <Link to="/forum" className="inline-flex items-center gap-2 text-[10px] uppercase tracking-widest font-bold text-zinc-400 hover:text-primary transition-colors mb-12">
          <ChevronLeft size={14} /> Retour au forum
        </Link>

        {/* Thread Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12 p-10 bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-[48px] shadow-sm relative overflow-hidden dark:text-white"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2" />
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10 relative z-10">
            <h1 className="text-4xl md:text-5xl font-display uppercase italic text-zinc-900 dark:text-white leading-tight">
              {thread.title}
            </h1>
            <div className="flex items-center gap-4 text-[10px] uppercase font-bold tracking-widest text-zinc-400">
               <span className="bg-primary/10 text-primary px-4 py-1.5 rounded-full border border-primary/20">Musique</span>
               <span>{posts.length} Réponses</span>
            </div>
          </div>
          
          <div className="flex items-start gap-6 pt-10 border-t border-zinc-100 dark:border-zinc-800/50 relative z-10">
            <div className="w-14 h-14 rounded-2xl bg-zinc-50 dark:bg-zinc-800 overflow-hidden border border-zinc-100 dark:border-zinc-800 shrink-0">
               <img src={`https://ui-avatars.com/api/?name=${thread.authorName}`} alt="" className="w-full h-full object-cover" />
            </div>
            <div className="flex-1">
              <div className="flex items-center justify-between mb-4">
                <div className="text-sm font-bold uppercase tracking-tight text-zinc-900 dark:text-white italic">{thread.authorName} <span className="text-[10px] font-normal not-italic text-zinc-400 ml-2">Auteur du sujet</span></div>
                <div className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">
                  {thread.createdAt?.seconds ? new Date(thread.createdAt.seconds * 1000).toLocaleString() : 'Récemment'}
                </div>
              </div>
              <div className="text-lg text-zinc-600 dark:text-zinc-300 font-light leading-relaxed whitespace-pre-wrap">
                {thread.content}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Posts List */}
        <div className="space-y-6 mb-16">
          <h2 className="text-[10px] uppercase tracking-[0.3em] font-bold text-zinc-400 px-6 mb-8 flex items-center gap-3">
            <div className="w-1 h-3 bg-secondary" /> Réponses de la Communauté
          </h2>
          {posts.map((post, idx) => (
            <motion.div 
              key={post.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.05 }}
              className="p-8 bg-zinc-50 dark:bg-zinc-900/40 border border-zinc-100 dark:border-zinc-800/50 rounded-[32px] flex flex-col md:flex-row gap-6 relative group hover:bg-white dark:hover:bg-zinc-900 transition-all hover:shadow-lg hover:shadow-zinc-200/50 dark:text-white"
            >
              <div className="flex md:flex-col items-center gap-4 shrink-0">
                <div className="w-12 h-12 rounded-xl bg-zinc-200 dark:bg-zinc-800 overflow-hidden border border-zinc-100 dark:border-zinc-800">
                  <img src={post.authorPhoto || `https://ui-avatars.com/api/?name=${post.authorName}`} alt="" />
                </div>
                <div className="md:hidden text-[10px] font-bold uppercase tracking-tight text-zinc-900 dark:text-white italic">{post.authorName}</div>
              </div>
              <div className="flex-1">
                <div className="hidden md:flex items-center justify-between mb-4">
                  <div className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 group-hover:text-primary transition-colors italic">{post.authorName}</div>
                  <div className="text-[8px] font-bold text-zinc-300 uppercase tracking-widest">#{idx + 1} • {post.createdAt?.seconds ? new Date(post.createdAt.seconds * 1000).toLocaleString() : 'Récemment'}</div>
                </div>
                <div className="text-zinc-600 dark:text-zinc-400 font-light leading-relaxed whitespace-pre-wrap">
                  {post.content}
                </div>
              </div>
            </motion.div>
          ))}
          {posts.length === 0 && (
            <div className="p-12 text-center border-2 border-dashed border-zinc-100 dark:border-zinc-900 rounded-[40px]">
              <MessageSquare className="mx-auto text-zinc-200 mb-4" size={40} />
              <p className="text-[10px] uppercase font-bold text-zinc-400 italic">Soyez le premier à répondre</p>
            </div>
          )}
        </div>

        {/* Quick Reply Form */}
        {user ? (
          <div className="sticky bottom-8 z-20">
            <motion.form 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              onSubmit={handleSubmitPost}
              className="p-4 bg-white/80 dark:bg-zinc-900/80 backdrop-blur-2xl border border-zinc-200 dark:border-zinc-800 rounded-[32px] shadow-2xl flex gap-4 dark:text-white"
            >
              <div className="w-12 h-12 rounded-2xl overflow-hidden shrink-0 hidden md:block">
                <img src={user.photoURL || `https://ui-avatars.com/api/?name=${user.displayName}`} alt="" />
              </div>
              <textarea 
                placeholder="Votre message..."
                className="flex-1 bg-zinc-50 dark:bg-black rounded-2xl px-6 py-4 text-sm focus:outline-none focus:border-primary transition-all resize-none max-h-32"
                rows={1}
                value={newPostContent}
                onChange={(e) => setNewPostContent(e.target.value)}
              />
              <button 
                type="submit"
                disabled={!newPostContent.trim()}
                className="px-8 bg-primary text-white rounded-2xl flex items-center justify-center hover:scale-105 active:scale-95 transition-all text-[10px] font-bold uppercase tracking-widest disabled:opacity-50 disabled:grayscale"
              >
                <Send size={16} />
              </button>
            </motion.form>
          </div>
        ) : (
          <div className="p-8 bg-primary/5 border border-primary/10 rounded-[32px] text-center">
             <p className="text-[10px] uppercase font-bold text-primary tracking-widest mb-4">Connectez-vous pour rejoindre la discussion</p>
             <Link to="/login" className="inline-block px-8 py-3 bg-primary text-white rounded-xl text-[10px] font-bold uppercase tracking-widest">Connexion</Link>
          </div>
        )}
      </div>
    </div>
  );
}
