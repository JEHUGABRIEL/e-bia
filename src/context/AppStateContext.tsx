import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { Artist, Playlist, Notification } from '../types';
import { auth, db } from '../lib/firebase';
import { onAuthStateChanged, User } from 'firebase/auth';
import { 
  collection, 
  onSnapshot, 
  doc, 
  setDoc, 
  deleteDoc,
  updateDoc,
  addDoc,
  serverTimestamp,
  query,
  orderBy,
  increment,
  where
} from 'firebase/firestore';

interface AppStateContextType {
  user: User | null;
  authReady: boolean;
  loginDemo: () => void;
  followedArtists: number[];
  likedArtists: number[];
  toggleFollow: (artistId: number) => void;
  toggleLikeArtist: (artistId: number) => Promise<void>;
  unreadMessagesCount: number;
  queue: string[];
  addToQueue: (songId: string | string[]) => void;
  currentSongIndex: number;
  setCurrentSongIndex: (index: number) => void;
  isPlaying: boolean;
  setIsPlaying: (playing: boolean) => void;
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  volume: number;
  setVolume: (v: number) => void;
  playlists: Playlist[];
  createPlaylist: (name: string) => Promise<void>;
  addToPlaylist: (playlistId: string, songId: string) => Promise<void>;
  removeFromPlaylist: (playlistId: string, songId: string) => Promise<void>;
  deletePlaylist: (playlistId: string) => Promise<void>;
  notifications: Notification[];
  markAsRead: (notificationId: string) => Promise<void>;
  updateProfilePhoto: (photoURL: string) => Promise<void>;
  buyTicket: (eventId: string, price: number) => Promise<void>;
  sendNotification: (userId: string, title: string, message: string, type: 'release' | 'event' | 'system') => Promise<void>;
}

const AppStateContext = createContext<AppStateContextType | undefined>(undefined);

export const AppStateProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);

  // Demo mode — bypasse Firebase si pas de config
  const [demoUser, setDemoUser] = useState<any>(() => {
    try { return JSON.parse(localStorage.getItem('ebia-demo-user') || 'null'); } catch { return null; }
  });

  const loginDemo = () => {
    const mock = { uid: 'demo-001', email: 'demo@e-bia.app', displayName: 'Utilisateur Démo', photoURL: null };
    localStorage.setItem('ebia-demo-user', JSON.stringify(mock));
    setDemoUser(mock);
    setAuthReady(true);
  };

  const effectiveUser = (demoUser || user) as User | null;
  const [followedArtists, setFollowedArtists] = useState<number[]>([]);
  const [queue, setQueue] = useState<string[]>([]);
  const [currentSongIndex, setCurrentSongIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  
  // Theme & Volume
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    return (localStorage.getItem('e-bia-theme') as 'light' | 'dark') || 'dark';
  });
  const [volume, setVolume] = useState(() => {
    return parseFloat(localStorage.getItem('e-bia-volume') || '0.7');
  });

  // Playlists & Notifications
  const [playlists, setPlaylists] = useState<Playlist[]>([]);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [likedArtists, setLikedArtists] = useState<number[]>([]);
  const [unreadMessagesCount, setUnreadMessagesCount] = useState(0);

  // Authentication Listener
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (u) => {
      setUser(u);
      setAuthReady(true);
    });
    return () => unsubscribe();
  }, []);

  // Firestore Sync
  useEffect(() => {
    if (!effectiveUser) {
      setFollowedArtists([]);
      setPlaylists([]);
      setNotifications([]);
      return;
    }

    // Followed Artists
    const followCol = collection(db, 'users', effectiveUser.uid, 'following');
    const unsubFollow = onSnapshot(followCol, (snapshot) => {
      const ids = snapshot.docs.map(doc => parseInt(doc.id));
      setFollowedArtists(ids);
    });

    // Playlists
    const playlistCol = collection(db, 'users', effectiveUser!.uid, 'playlists');
    const unsubPlaylists = onSnapshot(playlistCol, (snapshot) => {
      const p = snapshot.docs.map(doc => doc.data() as Playlist);
      setPlaylists(p);
    });

    // Unread Messages
    const convCol = query(
      collection(db, 'conversations'),
      where('unreadBy', 'array-contains', effectiveUser!.uid)
    );
    const unsubUnread = onSnapshot(convCol, (snapshot) => {
      setUnreadMessagesCount(snapshot.size);
    });

    // Liked Artists
    const likeCol = collection(db, 'users', effectiveUser!.uid, 'likes');
    const unsubLikes = onSnapshot(likeCol, (snapshot) => {
      const ids = snapshot.docs.map(doc => parseInt(doc.id));
      setLikedArtists(ids);
    });

    // Notifications
    const notifCol = query(collection(db, 'users', effectiveUser!.uid, 'notifications'), orderBy('createdAt', 'desc'));
    const unsubNotifs = onSnapshot(notifCol, (snapshot) => {
      const n = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Notification));
      setNotifications(n);
    });

    return () => {
      unsubFollow();
      unsubPlaylists();
      unsubLikes();
      unsubUnread();
      unsubNotifs();
    };
  }, [effectiveUser]);

  // Theme effect
  useEffect(() => {
    document.documentElement.classList.remove('light', 'dark');
    document.documentElement.classList.add(theme);
    localStorage.setItem('e-bia-theme', theme);
  }, [theme]);

  // Volume persistence
  useEffect(() => {
    localStorage.setItem('e-bia-volume', volume.toString());
  }, [volume]);

  const toggleTheme = () => setTheme(prev => prev === 'light' ? 'dark' : 'light');

  const createPlaylist = async (name: string) => {
    if (!user) return;
    const id = Math.random().toString(36).substr(2, 9);
    const playlistRef = doc(db, 'users', effectiveUser!.uid, 'playlists', id);
    await setDoc(playlistRef, {
      id,
      name,
      userId: effectiveUser!.uid,
      songIds: [],
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    });
  };

  const addToPlaylist = async (playlistId: string, songId: string) => {
    if (!user) return;
    const playlistRef = doc(db, 'users', effectiveUser!.uid, 'playlists', playlistId);
    const playlist = playlists.find(p => p.id === playlistId);
    if (!playlist) return;
    if (playlist.songIds.includes(songId)) return;
    
    await updateDoc(playlistRef, {
      songIds: [...playlist.songIds, songId],
      updatedAt: serverTimestamp()
    });
  };

  const removeFromPlaylist = async (playlistId: string, songId: string) => {
    if (!user) return;
    const playlistRef = doc(db, 'users', effectiveUser!.uid, 'playlists', playlistId);
    const playlist = playlists.find(p => p.id === playlistId);
    if (!playlist) return;
    
    await updateDoc(playlistRef, {
      songIds: playlist.songIds.filter(id => id !== songId),
      updatedAt: serverTimestamp()
    });
  };

  const deletePlaylist = async (playlistId: string) => {
    if (!user) return;
    const playlistRef = doc(db, 'users', effectiveUser!.uid, 'playlists', playlistId);
    await deleteDoc(playlistRef);
  };

  const markAsRead = async (notificationId: string) => {
    if (!user) return;
    const notifRef = doc(db, 'users', effectiveUser!.uid, 'notifications', notificationId);
    await updateDoc(notifRef, { read: true });
  };

  const updateProfilePhoto = async (photoURL: string) => {
    if (!user) return;
    const userRef = doc(db, 'users', effectiveUser!.uid);
    await setDoc(userRef, { photoURL }, { merge: true });
    // Update local user state if possible (though onSnapshot handles the Firestore side)
  };

  const sendNotification = async (userId: string, title: string, message: string, type: 'release' | 'event' | 'system') => {
    const notifCol = collection(db, 'users', userId, 'notifications');
    await addDoc(notifCol, {
      id: Math.random().toString(36).substr(2, 9),
      userId,
      title,
      message,
      type,
      read: false,
      createdAt: serverTimestamp()
    });
  };

  const buyTicket = async (eventId: string, price: number) => {
    if (!user) throw new Error("Connection requise");
    
    const ticketId = Math.random().toString(36).substr(2, 9);
    const ticketRef = doc(db, 'users', effectiveUser!.uid, 'tickets', ticketId);
    
    await setDoc(ticketRef, {
      id: ticketId,
      eventId,
      userId: effectiveUser!.uid,
      purchaseDate: serverTimestamp(),
      qrCode: `ebia-tkt-${ticketId}`,
      status: 'valid'
    });

    // Notify user of success
    await sendNotification(effectiveUser!.uid, "Billet Achaté !", "Votre billet pour l'événement a été validé. Retrouvez le dans votre espace.", 'system');
  };

  const toggleLikeArtist = async (artistId: number) => {
    if (!user) return;
    const likeRef = doc(db, 'users', effectiveUser!.uid, 'likes', artistId.toString());
    const statsRef = doc(db, 'artist_stats', artistId.toString());

    if (likedArtists.includes(artistId)) {
      await deleteDoc(likeRef);
      await setDoc(statsRef, { likesCount: increment(-1) }, { merge: true });
    } else {
      await setDoc(likeRef, { at: serverTimestamp() });
      await setDoc(statsRef, { likesCount: increment(1) }, { merge: true });
    }
  };

  const toggleFollow = async (artistId: number) => {
    if (!user) {
      alert("Veuillez vous connecter pour suivre des artistes.");
      return;
    }

    const followRef = doc(db, 'users', effectiveUser!.uid, 'following', artistId.toString());
    
    if (followedArtists.includes(artistId)) {
      await deleteDoc(followRef);
    } else {
      await setDoc(followRef, {
        artistId,
        createdAt: serverTimestamp()
      });
      
      // Also ensure user profile exists
      const userRef = doc(db, 'users', effectiveUser!.uid);
      await setDoc(userRef, {
        uid: effectiveUser!.uid,
        email: user.email,
        displayName: user.displayName,
        photoURL: user.photoURL,
        role: 'listener',
        updatedAt: serverTimestamp()
      }, { merge: true });

      // Mock notification for testing
      const notifId = Math.random().toString(36).substr(2, 9);
      const notifRef = doc(db, 'users', effectiveUser!.uid, 'notifications', notifId);
      await setDoc(notifRef, {
        id: notifId,
        userId: effectiveUser!.uid,
        title: "Nouvel Artiste Suivi",
        message: `Vous suivez maintenant un nouvel artiste. Ne manquez pas ses prochaines sorties !`,
        type: 'system',
        read: false,
        createdAt: serverTimestamp()
      });
    }
  };

  const addToQueue = (songId: string | string[]) => {
    if (Array.isArray(songId)) {
      setQueue(prev => [...prev, ...songId]);
    } else {
      setQueue(prev => [...prev, songId]);
    }
    // Auto play if queue was empty
    if (queue.length === 0) {
      setIsPlaying(true);
    }
  };

  return (
    <AppStateContext.Provider value={{ 
      user: effectiveUser,
      authReady,
      loginDemo,
      followedArtists, 
      likedArtists,
      toggleFollow, 
      toggleLikeArtist,
      unreadMessagesCount,
      queue, 
      addToQueue,
      currentSongIndex,
      setCurrentSongIndex,
      isPlaying,
      setIsPlaying,
      theme,
      toggleTheme,
      volume,
      setVolume,
      playlists,
      createPlaylist,
      addToPlaylist,
      removeFromPlaylist,
      deletePlaylist,
      notifications,
      markAsRead,
      updateProfilePhoto,
      buyTicket,
      sendNotification
    }}>
      {children}
    </AppStateContext.Provider>
  );
};

export const useAppState = () => {
  const context = useContext(AppStateContext);
  if (!context) throw new Error('useAppState must be used within AppStateProvider');
  return context;
};
