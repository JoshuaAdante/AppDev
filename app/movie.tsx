import { Ionicons } from '@expo/vector-icons';
import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React from 'react';
import { Dimensions, Image, ScrollView, StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { MOVIES_DATA } from '../constants/Movies';
import { useWatchlist } from '../context/WatchlistContext';

const { width, height } = Dimensions.get('window');

export default function MovieScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const { isInWatchlist, addToWatchlist, removeFromWatchlist } = useWatchlist();

  const allMovies = MOVIES_DATA.all;
  const movie = allMovies.find(m => m.id === id) || allMovies[0];
  const inWatchlist = isInWatchlist(movie.id);

  const toggleWatchlist = () => {
    if (inWatchlist) removeFromWatchlist(movie.id);
    else addToWatchlist(movie);
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      <ScrollView showsVerticalScrollIndicator={false} bounces={false}>

        {/* Hero Image — explicit pixel width & height so image always renders */}
        <View style={styles.heroContainer}>
          <Image
            source={{ uri: movie.image }}
            style={styles.coverImage}
            resizeMode="cover"
          />
          <LinearGradient
            colors={['rgba(0,0,0,0.55)', 'transparent', 'rgba(11,12,16,1)']}
            locations={[0, 0.45, 1]}
            style={StyleSheet.absoluteFill}
          />

          {/* Back / Bookmark buttons */}
          <View style={styles.topActions}>
            <TouchableOpacity onPress={() => router.back()} style={styles.actionBtn}>
              <BlurView intensity={60} tint="dark" style={styles.actionBtnBlur}>
                <Ionicons name="arrow-back" size={22} color="#FFF" />
              </BlurView>
            </TouchableOpacity>
            <TouchableOpacity onPress={toggleWatchlist} style={styles.actionBtn}>
              <BlurView intensity={60} tint="dark" style={styles.actionBtnBlur}>
                <Ionicons
                  name={inWatchlist ? 'bookmark' : 'bookmark-outline'}
                  size={22}
                  color={inWatchlist ? '#00BFFF' : '#FFF'}
                />
              </BlurView>
            </TouchableOpacity>
          </View>

          {/* Centered Play Button */}
          <View style={styles.playCenterWrapper}>
            <BlurView intensity={30} tint="light" style={styles.playCircle}>
              <Ionicons name="play" size={36} color="#FFF" style={{ marginLeft: 4 }} />
            </BlurView>
            <Text style={styles.playLabel}>Play trailer</Text>
          </View>
        </View>

        {/* Details Card */}
        <View style={styles.detailsCard}>
          <View style={styles.dragPill} />

          <Text style={styles.title}>{movie.title}</Text>

          <View style={styles.metaRow}>
            <View style={styles.ratingPill}>
              <Text style={styles.ratingPillText}>{movie.rating}</Text>
            </View>
            <Text style={styles.metaText}>{movie.duration}</Text>
            <View style={styles.dot} />
            <Text style={styles.metaText}>{movie.genre}</Text>
            <View style={styles.dot} />
            <Text style={styles.metaText}>{movie.year}</Text>
          </View>

          {/* Action Buttons */}
          <View style={styles.actionRow}>
            <TouchableOpacity style={styles.downloadBtn}>
              <Ionicons name="download-outline" size={24} color="#FFF" />
              <Text style={styles.downloadLabel}>Download</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.playNowBtn}>
              <LinearGradient
                colors={['#8A2BE2', '#00BFFF']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.playNowGrad}
              >
                <Ionicons name="play" size={18} color="#FFF" />
                <Text style={styles.playNowText}>Play Now</Text>
              </LinearGradient>
            </TouchableOpacity>
          </View>

          <Text style={styles.description}>{movie.description}</Text>

          {/* Cast */}
          {(movie.cast?.length ?? 0) > 0 && (
            <>
              <Text style={styles.castTitle}>Cast</Text>
              <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.castScroll}>
                {movie.cast?.map((actor, i) => (
                  <View key={i} style={styles.castCard}>
                    <Image
                      source={{ uri: actor.image }}
                      style={styles.castImg}
                      resizeMode="cover"
                    />
                    <Text style={styles.actorName} numberOfLines={2}>{actor.name}</Text>
                    <Text style={styles.charName} numberOfLines={1}>{actor.character}</Text>
                  </View>
                ))}
              </ScrollView>
            </>
          )}

          {/* Genre Tags */}
          <View style={styles.genreRow}>
            <View style={styles.genreTag}>
              <Text style={styles.genreTagText}>{movie.genre}</Text>
            </View>
            <View style={styles.genreTag}>
              <Text style={styles.genreTagText}>{movie.type}</Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0B0C10' },

  heroContainer: {
    width: width,
    height: height * 0.52,
    backgroundColor: '#1a1a2e', // dark placeholder while image loads
    position: 'relative',
  },
  coverImage: {
    width: width,
    height: height * 0.52,
  },
  topActions: {
    position: 'absolute',
    top: 50,
    left: 20,
    right: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    zIndex: 10,
  },
  actionBtn: { borderRadius: 22, overflow: 'hidden' },
  actionBtnBlur: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  playCenterWrapper: {
    position: 'absolute',
    bottom: '30%',
    alignSelf: 'center',
    alignItems: 'center',
  },
  playCircle: {
    width: 70,
    height: 70,
    borderRadius: 35,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    backgroundColor: 'rgba(255,255,255,0.15)',
    marginBottom: 10,
  },
  playLabel: { color: '#FFF', fontSize: 14, fontWeight: '700' },

  detailsCard: {
    backgroundColor: '#0B0C10',
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    marginTop: -30,
    padding: 24,
    paddingBottom: 60,
  },
  dragPill: {
    width: 40, height: 4, backgroundColor: '#333',
    borderRadius: 2, alignSelf: 'center', marginBottom: 20,
  },
  title: { color: '#FFF', fontSize: 24, fontWeight: 'bold', marginBottom: 14 },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 22,
    flexWrap: 'wrap',
    gap: 8,
  },
  ratingPill: {
    borderWidth: 1,
    borderColor: '#555',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  ratingPillText: { color: '#AAA', fontSize: 12 },
  metaText: { color: '#AAA', fontSize: 14 },
  dot: { width: 4, height: 4, borderRadius: 2, backgroundColor: '#555' },

  actionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
    gap: 16,
  },
  downloadBtn: { alignItems: 'center', gap: 4 },
  downloadLabel: { color: '#FFF', fontSize: 11 },
  playNowBtn: { flex: 1, borderRadius: 25, overflow: 'hidden' },
  playNowGrad: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    gap: 8,
  },
  playNowText: { color: '#FFF', fontSize: 16, fontWeight: 'bold' },
  description: { color: '#AAA', fontSize: 14, lineHeight: 22, marginBottom: 28 },

  castTitle: { color: '#FFF', fontSize: 18, fontWeight: 'bold', marginBottom: 14 },
  castScroll: { marginBottom: 30 },
  castCard: { width: 80, marginRight: 16, alignItems: 'center' },
  castImg: {
    width: 80,
    height: 80,
    borderRadius: 40,
    marginBottom: 8,
    backgroundColor: '#1a1a2e',
  },
  actorName: { color: '#FFF', fontSize: 11, fontWeight: '600', textAlign: 'center', marginBottom: 2 },
  charName: { color: '#888', fontSize: 10, textAlign: 'center' },

  genreRow: { flexDirection: 'row', gap: 10, marginTop: 10 },
  genreTag: {
    backgroundColor: 'rgba(138,43,226,0.2)',
    borderWidth: 1,
    borderColor: 'rgba(138,43,226,0.5)',
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 20,
  },
  genreTagText: { color: '#8A2BE2', fontSize: 13, fontWeight: '600' },
});
