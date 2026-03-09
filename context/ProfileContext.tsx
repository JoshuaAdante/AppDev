import React, { createContext, useState, useContext, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export type Profile = {
  name: string;
  username: string;
  bio: string;
  avatar: string;
  favoriteGenre: string;
  location: string;
  email: string;
  website: string;
  moviesWatched: number;
  hoursWatched: number;
  memberSince: string;
  isPremium: boolean;
  notifications: boolean;
  darkMode: boolean;
  autoPlay: boolean;
  downloadQuality: 'Low' | 'Medium' | 'High' | 'Ultra';
  language: string;
};

type ProfileContextType = {
  profile: Profile;
  updateProfile: (data: Partial<Profile>) => Promise<void>;
};

const defaultProfile: Profile = {
  name: 'Joshua Adante',
  username: '@joshad_movies',
  bio: 'Big fan of sci-fi and action movies! 🎬 Always looking for the next great film.',
  avatar: 'https://i.pravatar.cc/300?img=11',
  favoriteGenre: 'Sci-Fi',
  location: 'Manila, Philippines',
  email: 'joshad@email.com',
  website: 'linktr.ee/joshuaadante',
  moviesWatched: 247,
  hoursWatched: 482,
  memberSince: 'March 2024',
  isPremium: false,
  notifications: true,
  darkMode: true,
  autoPlay: true,
  downloadQuality: 'High',
  language: 'English',
};

const ProfileContext = createContext<ProfileContextType>({
  profile: defaultProfile,
  updateProfile: async () => {},
});

export const ProfileProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [profile, setProfile] = useState<Profile>(defaultProfile);

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    try {
      const data = await AsyncStorage.getItem('user_profile_v2');
      if (data) setProfile({ ...defaultProfile, ...JSON.parse(data) });
    } catch (e) {
      console.error(e);
    }
  };

  const updateProfile = async (data: Partial<Profile>) => {
    const updated = { ...profile, ...data };
    setProfile(updated);
    await AsyncStorage.setItem('user_profile_v2', JSON.stringify(updated));
  };

  return (
    <ProfileContext.Provider value={{ profile, updateProfile }}>
      {children}
    </ProfileContext.Provider>
  );
};

export const useProfile = () => useContext(ProfileContext);
