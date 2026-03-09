import React from 'react';
import { View, Text, StyleSheet, FlatList, Image, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useWatchlist } from '../context/WatchlistContext';
import { BlurView } from 'expo-blur';

export default function WatchlistScreen() {
  const router = useRouter();
  const { watchlist, removeFromWatchlist } = useWatchlist();

  const renderItem = ({ item }: { item: any }) => (
    <TouchableOpacity 
      style={styles.card}
      onPress={() => router.push({ pathname: '/movie', params: { id: item.id } })}
      activeOpacity={0.8}
    >
      <Image source={{ uri: item.image }} style={styles.image} />
      <View style={styles.details}>
        <Text style={styles.title} numberOfLines={2}>{item.title}</Text>
        <Text style={styles.meta}>{item.year} • {item.rating}</Text>
        <Text style={styles.meta}>{item.genre}</Text>
        
        <TouchableOpacity 
          style={styles.removeBtn}
          onPress={() => removeFromWatchlist(item.id)}
        >
          <Ionicons name="trash-outline" size={18} color="#FF3B30" />
          <Text style={styles.removeText}>Remove</Text>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <View style={[styles.bgCircle, { top: -100, left: -50, backgroundColor: 'rgba(56, 96, 255, 0.5)' }]} />
      <BlurView intensity={100} tint="dark" style={StyleSheet.absoluteFill} />

      <SafeAreaView style={styles.safeArea}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
            <Ionicons name="arrow-back" size={24} color="#FFF" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>My Watchlist</Text>
          <View style={{ width: 24 }} />
        </View>

        {watchlist.length === 0 ? (
          <View style={styles.emptyState}>
            <Ionicons name="bookmark-outline" size={80} color="#333" />
            <Text style={styles.emptyTitle}>Your watchlist is empty</Text>
            <Text style={styles.emptyDesc}>Save movies and series you want to watch later so you don't lose track of them.</Text>
            <TouchableOpacity style={styles.exploreBtn} onPress={() => router.back()}>
              <Text style={styles.exploreText}>Explore Movies</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <FlatList
            data={watchlist}
            renderItem={renderItem}
            keyExtractor={item => item.id}
            contentContainerStyle={styles.listContent}
            showsVerticalScrollIndicator={false}
          />
        )}
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#12141D',
  },
  bgCircle: {
    position: 'absolute',
    width: 300,
    height: 300,
    borderRadius: 150,
  },
  safeArea: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingBottom: 20,
    paddingTop: 10,
  },
  backBtn: {
    padding: 5,
  },
  headerTitle: {
    color: '#FFF',
    fontSize: 20,
    fontWeight: 'bold',
  },
  listContent: {
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  card: {
    flexDirection: 'row',
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderRadius: 16,
    marginBottom: 15,
    overflow: 'hidden',
  },
  image: {
    width: 100,
    height: 140,
  },
  details: {
    flex: 1,
    padding: 15,
    justifyContent: 'center',
  },
  title: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  meta: {
    color: '#AAA',
    fontSize: 12,
    marginBottom: 4,
  },
  removeBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 15,
  },
  removeText: {
    color: '#FF3B30',
    fontSize: 12,
    marginLeft: 5,
    fontWeight: 'bold',
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
  },
  emptyTitle: {
    color: '#FFF',
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 20,
    marginBottom: 10,
  },
  emptyDesc: {
    color: '#888',
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 30,
  },
  exploreBtn: {
    backgroundColor: '#1C8AF0',
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 25,
  },
  exploreText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
