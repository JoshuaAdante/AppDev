import React, { createContext, useState, useContext, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Movie } from '../constants/Movies';

type WatchlistContextType = {
  watchlist: Movie[];
  addToWatchlist: (movie: Movie) => void;
  removeFromWatchlist: (id: string) => void;
  isInWatchlist: (id: string) => boolean;
};

const WatchlistContext = createContext<WatchlistContextType>({
  watchlist: [],
  addToWatchlist: () => {},
  removeFromWatchlist: () => {},
  isInWatchlist: () => false,
});

export const WatchlistProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [watchlist, setWatchlist] = useState<Movie[]>([]);

  useEffect(() => {
    loadWatchlist();
  }, []);

  const loadWatchlist = async () => {
    try {
      const data = await AsyncStorage.getItem('watchlist');
      if (data) setWatchlist(JSON.parse(data));
    } catch (e) {
      console.error(e);
    }
  };

  const addToWatchlist = async (movie: Movie) => {
    const updated = [...watchlist, movie];
    setWatchlist(updated);
    await AsyncStorage.setItem('watchlist', JSON.stringify(updated));
  };

  const removeFromWatchlist = async (id: string) => {
    const updated = watchlist.filter((m) => m.id !== id);
    setWatchlist(updated);
    await AsyncStorage.setItem('watchlist', JSON.stringify(updated));
  };

  const isInWatchlist = (id: string) => {
    return watchlist.some((m) => m.id === id);
  };

  return (
    <WatchlistContext.Provider value={{ watchlist, addToWatchlist, removeFromWatchlist, isInWatchlist }}>
      {children}
    </WatchlistContext.Provider>
  );
};

export const useWatchlist = () => useContext(WatchlistContext);
