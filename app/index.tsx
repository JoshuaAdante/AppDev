import React, { useState, useMemo, useRef } from 'react';
import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity, FlatList, TextInput, Animated, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import { useRouter } from 'expo-router';
import { MOVIES_DATA } from '../constants/Movies';

import { useProfile } from '../context/ProfileContext';

const { width } = Dimensions.get('window');

export default function HomeScreen() {
  const router = useRouter();
  const { profile } = useProfile();
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('All');
  const filters = ['All', 'Action', 'Sci-Fi', 'Horror', 'Family', 'Comedy', 'Animation', 'Romance', 'Kids', '18+'];

  const scaleValue = useRef(new Animated.Value(1)).current;

  const filteredMovies = useMemo(() => {
    return MOVIES_DATA.all.filter((movie) => {
      // Filter by text search
      if (searchQuery && !movie.title.toLowerCase().includes(searchQuery.toLowerCase())) {
        return false;
      }
      // Exact Age rating
      if (activeFilter === 'Kids' && movie.rating !== 'Kids') return false;
      if (activeFilter === '18+' && movie.rating !== '18+') return false;
      // Exact Genre rating
      if (activeFilter !== 'All' && activeFilter !== 'Kids' && activeFilter !== '18+' && movie.genre !== activeFilter) {
        return false;
      }
      return true;
    });
  }, [searchQuery, activeFilter]);

  const latestMovies = MOVIES_DATA.all.slice(0, 10);
  const topRatedMovies = MOVIES_DATA.all.slice(10, 20);
  const actionMovies = MOVIES_DATA.all.filter(m => m.genre === 'Action');
  const animationMovies = MOVIES_DATA.all.filter(m => m.genre === 'Animation');
  const horrorMovies = MOVIES_DATA.all.filter(m => m.genre === 'Horror');
  const scifiMovies = MOVIES_DATA.all.filter(m => m.genre === 'Sci-Fi');
  const crimeMovies = MOVIES_DATA.all.filter(m => m.genre === 'Crime');
  const dramaMovies = MOVIES_DATA.all.filter(m => m.genre === 'Drama');

  // Unique Feature: Surprise Me Roulette Engine
  const handleRandomSurprise = () => {
    // Pulse animation
    Animated.sequence([
      Animated.timing(scaleValue, { toValue: 0.8, duration: 150, useNativeDriver: true }),
      Animated.timing(scaleValue, { toValue: 1.2, duration: 150, useNativeDriver: true }),
      Animated.timing(scaleValue, { toValue: 1, duration: 150, useNativeDriver: true })
    ]).start(() => {
      const allMovies = MOVIES_DATA.all;
      const randomMovie = allMovies[Math.floor(Math.random() * allMovies.length)];
      router.push({ pathname: '/movie', params: { id: randomMovie.id } });
    });
  };

  const renderFilterItem = ({ item }: { item: string }) => (
    <TouchableOpacity 
      style={[styles.filterBtn, activeFilter === item && styles.activeFilterBtn]}
      onPress={() => setActiveFilter(item)}
    >
      <Text style={[styles.filterText, activeFilter === item && styles.activeFilterText]}>
        {item}
      </Text>
    </TouchableOpacity>
  );

  const renderMovieCard = ({ item, isGrid = false }: { item: any, isGrid?: boolean }) => (
    <TouchableOpacity 
      style={[styles.movieCard, isGrid && styles.gridCard]}
      onPress={() => router.push({ pathname: '/movie', params: { id: item.id } })}
      activeOpacity={0.8}
    >
      <View style={[styles.imageContainer, isGrid && styles.gridImageContainer]}>
        <Image
          source={{ uri: item.image }}
          style={[styles.movieImage, isGrid && styles.gridMovieImage]}
          resizeMode="cover"
          defaultSource={require('../assets/images/react-logo.png')}
        />
        <View style={styles.badgeContainer}>
          <Text style={styles.badgeText}>{item.rating}</Text>
        </View>
      </View>
      <Text style={styles.movieTitle} numberOfLines={2}>{item.title}</Text>
      <Text style={styles.movieDuration}>{item.duration} • {item.genre}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      {/* Background Gradients: Deep Purple & Neon Blue for the new aesthetic */}
      <View style={[styles.bgCircle, { top: -80, left: -60, backgroundColor: 'rgba(138, 43, 226, 0.4)' }]} />
      <View style={[styles.bgCircle, { top: 250, right: -100, backgroundColor: 'rgba(0, 191, 255, 0.25)' }]} />
      <View style={[styles.bgCircle, { bottom: -100, left: 100, backgroundColor: 'rgba(255, 0, 128, 0.2)' }]} />
      <BlurView intensity={120} tint="dark" style={StyleSheet.absoluteFill} />
      
      <SafeAreaView style={styles.safeArea}>
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent} stickyHeaderIndices={[]}>
          {/* Header */}
          <View style={styles.header}>
            <TouchableOpacity style={styles.profileSection} onPress={() => router.push('/profile')} activeOpacity={0.7}>
              <Image source={{ uri: profile.avatar }} style={styles.profilePic} />
              <View>
                <Text style={styles.welcomeText}>Welcome back,</Text>
                <Text style={styles.userName}>{profile.name}</Text>
              </View>
            </TouchableOpacity>
            <View style={styles.headerIcons}>
              <TouchableOpacity style={styles.iconButton} onPress={() => router.push('/watchlist')}>
                <Ionicons name="bookmark-outline" size={26} color="#FFF" />
              </TouchableOpacity>
              <TouchableOpacity style={styles.iconButton}>
                <Ionicons name="notifications-outline" size={26} color="#FFF" />
              </TouchableOpacity>
            </View>
          </View>

          {/* Search Bar */}
          <View style={styles.searchContainer}>
            <Ionicons name="search-outline" size={20} color="#888" style={styles.searchIcon} />
            <TextInput
              style={styles.searchInput}
              placeholder="Search movies, genre, age..."
              placeholderTextColor="#888"
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
            {searchQuery.length > 0 && (
              <TouchableOpacity onPress={() => setSearchQuery('')}>
                <Ionicons name="close-circle" size={20} color="#888" />
              </TouchableOpacity>
            )}
          </View>

          {/* Filters List */}
          <View>
            <FlatList
              data={filters}
              horizontal
              showsHorizontalScrollIndicator={false}
              renderItem={renderFilterItem}
              keyExtractor={item => item}
              contentContainerStyle={styles.filtersList}
            />
          </View>

          {/* Content Container based on Search/Filter state */}
          {searchQuery || activeFilter !== 'All' ? (
             <View style={{ marginTop: 10, paddingHorizontal: 20 }}>
               <Text style={[styles.sectionTitle, { marginBottom: 20 }]}>Search Results</Text>
               <View style={styles.gridContainer}>
                 {filteredMovies.map((movie) => (
                    <View key={movie.id} style={{ width: '48%', marginBottom: 0 }}>
                      {renderMovieCard({ item: movie, isGrid: true })}
                    </View>
                 ))}
                 {filteredMovies.length === 0 && (
                    <Text style={{ color: '#888', textAlign: 'center', width: '100%', marginTop: 20 }}>No movies found matching your criteria.</Text>
                 )}
               </View>
             </View>
          ) : (
            <>
              {/* Featured Banner */}
              <View style={styles.featuredContainer}>
                <LinearGradient
                  colors={['rgba(255,255,255,0.1)', 'rgba(0,0,0,0.5)']}
                  style={styles.featuredCard}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                >
                  <View style={styles.featuredContent}>
                    <View style={styles.liveBadge}>
                      <View style={styles.liveDot} />
                      <Text style={styles.liveText}>Trending #1</Text>
                    </View>
                    <Text style={styles.featuredTitle}>{MOVIES_DATA.hero.title}</Text>
                    <Text style={styles.featuredDesc}>{MOVIES_DATA.hero.description}</Text>
                    <TouchableOpacity style={styles.clickHereButton}>
                      <Text style={styles.clickHereText}>Watch Now</Text>
                    </TouchableOpacity>
                  </View>
                  <Image source={{ uri: MOVIES_DATA.hero.image }} style={styles.featuredImage} />
                </LinearGradient>
              </View>

              {/* Latest Releases */}
              <View style={styles.sectionHeader}>
                <Text style={styles.sectionTitle}>🔥 Latest Releases</Text>
                <TouchableOpacity onPress={() => setActiveFilter('All')}><Text style={styles.seeAllText}>See all</Text></TouchableOpacity>
              </View>
              <FlatList data={latestMovies} renderItem={({ item }) => renderMovieCard({ item })} keyExtractor={item => item.id} horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.listContent} />

              {/* Action */}
              <View style={styles.sectionHeader}>
                <Text style={styles.sectionTitle}>💥 Action</Text>
                <TouchableOpacity onPress={() => setActiveFilter('Action')}><Text style={styles.seeAllText}>See all</Text></TouchableOpacity>
              </View>
              <FlatList data={actionMovies} renderItem={({ item }) => renderMovieCard({ item })} keyExtractor={item => item.id} horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.listContent} />

              {/* Sci-Fi */}
              <View style={styles.sectionHeader}>
                <Text style={styles.sectionTitle}>🚀 Sci-Fi</Text>
                <TouchableOpacity onPress={() => setActiveFilter('Sci-Fi')}><Text style={styles.seeAllText}>See all</Text></TouchableOpacity>
              </View>
              <FlatList data={scifiMovies} renderItem={({ item }) => renderMovieCard({ item })} keyExtractor={item => item.id} horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.listContent} />

              {/* Kids & Animation */}
              <View style={styles.sectionHeader}>
                <Text style={styles.sectionTitle}>🎠 Kids & Animation</Text>
                <TouchableOpacity onPress={() => setActiveFilter('Kids')}><Text style={styles.seeAllText}>See all</Text></TouchableOpacity>
              </View>
              <FlatList data={animationMovies} renderItem={({ item }) => renderMovieCard({ item })} keyExtractor={item => item.id} horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.listContent} />

              {/* Horror */}
              <View style={styles.sectionHeader}>
                <Text style={styles.sectionTitle}>👻 Horror</Text>
                <TouchableOpacity onPress={() => setActiveFilter('Horror')}><Text style={styles.seeAllText}>See all</Text></TouchableOpacity>
              </View>
              <FlatList data={horrorMovies} renderItem={({ item }) => renderMovieCard({ item })} keyExtractor={item => item.id} horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.listContent} />

              {/* Crime */}
              <View style={styles.sectionHeader}>
                <Text style={styles.sectionTitle}>🕵️ Crime</Text>
                <TouchableOpacity onPress={() => setActiveFilter('Crime')}><Text style={styles.seeAllText}>See all</Text></TouchableOpacity>
              </View>
              <FlatList data={crimeMovies} renderItem={({ item }) => renderMovieCard({ item })} keyExtractor={item => item.id} horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.listContent} />

              {/* Drama */}
              <View style={styles.sectionHeader}>
                <Text style={styles.sectionTitle}>🎭 Drama</Text>
                <TouchableOpacity onPress={() => setActiveFilter('Drama')}><Text style={styles.seeAllText}>See all</Text></TouchableOpacity>
              </View>
              <FlatList data={dramaMovies} renderItem={({ item }) => renderMovieCard({ item })} keyExtractor={item => item.id} horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={[styles.listContent, { paddingBottom: 120 }]} />
            </>
          )}

        </ScrollView>
      </SafeAreaView>

      {/* Unique Feature: Surprise Me Floating Button */}
      <Animated.View style={[styles.fabContainer, { transform: [{ scale: scaleValue }] }]}>
        <TouchableOpacity style={styles.fab} onPress={handleRandomSurprise} activeOpacity={0.9}>
          <LinearGradient
            colors={['#8A2BE2', '#00BFFF']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.fabGradient}
          >
            <MaterialCommunityIcons name="dice-5" size={28} color="#FFF" />
          </LinearGradient>
        </TouchableOpacity>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0B0C10',
  },
  bgCircle: {
    position: 'absolute',
    width: 350,
    height: 350,
    borderRadius: 175,
  },
  safeArea: {
    flex: 1,
  },
  scrollContent: {
    paddingTop: 10,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  profileSection: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  profilePic: {
    width: 46,
    height: 46,
    borderRadius: 23,
    marginRight: 12,
    borderWidth: 2,
    borderColor: '#8A2BE2',
  },
  welcomeText: {
    color: '#A0A0A0',
    fontSize: 13,
    marginBottom: 2,
  },
  userName: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: 'bold',
  },
  headerIcons: {
    flexDirection: 'row',
  },
  iconButton: {
    marginLeft: 18,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.08)',
    marginHorizontal: 20,
    paddingHorizontal: 15,
    height: 50,
    borderRadius: 16,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.05)',
  },
  searchIcon: {
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    color: '#FFFFFF',
    fontSize: 15,
  },
  filtersList: {
    paddingHorizontal: 20,
    marginBottom: 20,
    gap: 10,
  },
  filterBtn: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.15)',
    backgroundColor: 'rgba(255,255,255,0.05)',
  },
  activeFilterBtn: {
    backgroundColor: '#8A2BE2',
    borderColor: '#8A2BE2',
  },
  filterText: {
    color: '#CCC',
    fontSize: 14,
    fontWeight: '600',
  },
  activeFilterText: {
    color: '#FFF',
    fontWeight: 'bold',
  },
  featuredContainer: {
    paddingHorizontal: 20,
    marginBottom: 25,
  },
  featuredCard: {
    flexDirection: 'row',
    borderRadius: 20,
    overflow: 'hidden',
    height: 180,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  featuredContent: {
    flex: 1,
    padding: 15,
    justifyContent: 'space-between',
  },
  liveBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 30, 86, 0.2)',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
    alignSelf: 'flex-start',
    marginBottom: 5,
    borderWidth: 1,
    borderColor: 'rgba(255, 30, 86, 0.5)',
  },
  liveDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#FF1E56',
    marginRight: 6,
  },
  liveText: {
    color: '#FF1E56',
    fontSize: 10,
    fontWeight: 'bold',
    textTransform: 'uppercase',
  },
  featuredTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  featuredDesc: {
    color: '#CCC',
    fontSize: 12,
    marginBottom: 10,
    lineHeight: 16,
  },
  clickHereButton: {
    backgroundColor: '#00BFFF',
    paddingVertical: 8,
    paddingHorizontal: 20,
    borderRadius: 12,
    alignSelf: 'flex-start',
  },
  clickHereText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: 'bold',
  },
  featuredImage: {
    width: 130,
    height: '100%',
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 15,
  },
  sectionTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  seeAllText: {
    color: '#00BFFF',
    fontSize: 14,
    fontWeight: '600',
  },
  listContent: {
    paddingHorizontal: 20,
    gap: 15,
    marginBottom: 25,
  },
  movieCard: {
    width: 140,
    marginRight: 15,
  },
  gridCard: {
    width: '100%',
    marginRight: 0,
  },
  gridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 20,
  },
  imageContainer: {
    position: 'relative',
    marginBottom: 10,
    width: 140,
    height: 210,
    borderRadius: 16,
    overflow: 'hidden',
    backgroundColor: '#1a1a2e',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 6,
    elevation: 6,
  },
  gridImageContainer: {
    width: '100%',
    height: 220,
    borderRadius: 16,
    overflow: 'hidden',
    backgroundColor: '#1a1a2e',
  },
  movieImage: {
    width: 140,
    height: 210,
  },
  gridMovieImage: {
    width: '100%',
    height: 220,
  },
  badgeContainer: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  badgeText: {
    color: '#00BFFF',
    fontSize: 10,
    fontWeight: 'bold',
  },
  movieTitle: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '600',
    marginBottom: 4,
    lineHeight: 20,
  },
  movieDuration: {
    color: '#888',
    fontSize: 12,
  },
  fabContainer: {
    position: 'absolute',
    bottom: 30,
    right: 30,
    elevation: 10,
    shadowColor: '#8A2BE2',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.6,
    shadowRadius: 12,
  },
  fab: {
    width: 65,
    height: 65,
    borderRadius: 32.5,
    overflow: 'hidden',
  },
  fabGradient: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  }
});
