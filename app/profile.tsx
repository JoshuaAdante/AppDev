import React, { useState } from 'react';
import {
  View, Text, StyleSheet, TextInput, Image, TouchableOpacity,
  ScrollView, Alert, Switch, Dimensions
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useProfile } from '../context/ProfileContext';
import * as ImagePicker from 'expo-image-picker';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import { useWatchlist } from '../context/WatchlistContext';

const { width } = Dimensions.get('window');

const QUALITY_OPTIONS = ['Low', 'Medium', 'High', 'Ultra'] as const;
const GENRES = ['Action', 'Sci-Fi', 'Horror', 'Romance', 'Comedy', 'Fantasy', 'Thriller', 'Animation', 'Crime', 'Adventure'];

export default function ProfileScreen() {
  const router = useRouter();
  const { profile, updateProfile } = useProfile();
  const { watchlist } = useWatchlist();

  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(profile.name);
  const [username, setUsername] = useState(profile.username);
  const [bio, setBio] = useState(profile.bio);
  const [avatar, setAvatar] = useState(profile.avatar);
  const [location, setLocation] = useState(profile.location);
  const [email, setEmail] = useState(profile.email);
  const [website, setWebsite] = useState(profile.website);

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });
    if (!result.canceled) setAvatar(result.assets[0].uri);
  };

  const handleSave = async () => {
    await updateProfile({ name, username, bio, avatar, location, email, website });
    setEditing(false);
    Alert.alert('✅ Saved', 'Your profile has been updated!');
  };

  const togglePremium = () => {
    Alert.alert(
      profile.isPremium ? 'Cancel Premium?' : '🌟 Upgrade to Premium',
      profile.isPremium
        ? 'Are you sure you want to cancel your premium subscription?'
        : 'Get unlimited access to all movies, ad-free experience, and early releases!',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: profile.isPremium ? 'Yes, Cancel' : 'Upgrade Now',
          onPress: () => updateProfile({ isPremium: !profile.isPremium }),
        },
      ]
    );
  };

  const SectionHeader = ({ title }: { title: string }) => (
    <Text style={styles.sectionHeader}>{title}</Text>
  );

  const SettingRow = ({
    icon, iconColor = '#8A2BE2', label, value, onPress, rightElement
  }: {
    icon: string; iconColor?: string; label: string; value?: string; onPress?: () => void; rightElement?: React.ReactNode;
  }) => (
    <TouchableOpacity style={styles.settingRow} onPress={onPress} activeOpacity={onPress ? 0.7 : 1}>
      <View style={[styles.settingIconWrapper, { backgroundColor: iconColor + '22' }]}>
        <Ionicons name={icon as any} size={20} color={iconColor} />
      </View>
      <View style={styles.settingLabel}>
        <Text style={styles.settingLabelText}>{label}</Text>
        {value && <Text style={styles.settingValueText}>{value}</Text>}
      </View>
      {rightElement ?? (onPress && <Ionicons name="chevron-forward" size={18} color="#555" />)}
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>

      <SafeAreaView style={styles.safeArea}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
            <Ionicons name="arrow-back" size={24} color="#FFF" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Profile</Text>
          <TouchableOpacity onPress={() => editing ? handleSave() : setEditing(true)} style={styles.editBtn}>
            <LinearGradient colors={['#8A2BE2', '#00BFFF']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={styles.editBtnGradient}>
              <Text style={styles.editBtnText}>{editing ? 'Save' : 'Edit'}</Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>

        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
          
          {/* Avatar + Stats */}
          <View style={styles.profileHero}>
            <TouchableOpacity onPress={editing ? pickImage : undefined} style={styles.avatarWrapper}>
              <Image source={{ uri: avatar }} style={styles.avatarPic} />
              {editing && (
                <View style={styles.editIconBadge}>
                  <Ionicons name="camera" size={16} color="#FFF" />
                </View>
              )}
              {profile.isPremium && (
                <View style={styles.premiumBadge}>
                  <MaterialCommunityIcons name="crown" size={12} color="#FFD700" />
                </View>
              )}
            </TouchableOpacity>

            <Text style={styles.profileName}>{profile.name}</Text>
            <Text style={styles.profileUsername}>{profile.username}</Text>
            <Text style={styles.profileBio}>{profile.bio}</Text>

            <View style={styles.statsRow}>
              <View style={styles.statItem}>
                <Text style={styles.statNumber}>{watchlist.length}</Text>
                <Text style={styles.statLabel}>Watchlist</Text>
              </View>
              <View style={styles.statDivider} />
              <View style={styles.statItem}>
                <Text style={styles.statNumber}>{profile.moviesWatched}</Text>
                <Text style={styles.statLabel}>Watched</Text>
              </View>
              <View style={styles.statDivider} />
              <View style={styles.statItem}>
                <Text style={styles.statNumber}>{profile.hoursWatched}h</Text>
                <Text style={styles.statLabel}>Hours</Text>
              </View>
            </View>

            {/* Premium Banner */}
            <TouchableOpacity onPress={togglePremium} style={styles.premiumBanner} activeOpacity={0.85}>
              <LinearGradient colors={profile.isPremium ? ['#FFD700', '#FF8C00'] : ['#8A2BE2', '#00BFFF']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={styles.premiumGradient}>
                <MaterialCommunityIcons name="crown" size={20} color="#FFF" />
                <Text style={styles.premiumText}>
                  {profile.isPremium ? '⭐ Premium Active — Tap to Manage' : 'Upgrade to Premium — Unlock Everything'}
                </Text>
                <Ionicons name="chevron-forward" size={18} color="#FFF" />
              </LinearGradient>
            </TouchableOpacity>
          </View>

          {/* Edit Fields (visible only when editing) */}
          {editing && (
            <View style={styles.editForm}>
              <SectionHeader title="Edit Info" />

              {[
                { label: 'Display Name', value: name, setter: setName, placeholder: 'Your name' },
                { label: 'Username', value: username, setter: setUsername, placeholder: '@username' },
                { label: 'Location', value: location, setter: setLocation, placeholder: 'City, Country' },
                { label: 'Email', value: email, setter: setEmail, placeholder: 'email@example.com' },
                { label: 'Website', value: website, setter: setWebsite, placeholder: 'yourlink.com' },
              ].map((field) => (
                <View key={field.label} style={styles.fieldGroup}>
                  <Text style={styles.label}>{field.label}</Text>
                  <TextInput
                    style={styles.input}
                    value={field.value}
                    onChangeText={field.setter}
                    placeholder={field.placeholder}
                    placeholderTextColor="#555"
                  />
                </View>
              ))}

              <Text style={styles.label}>Bio</Text>
              <TextInput
                style={[styles.input, styles.bioInput]}
                value={bio}
                onChangeText={setBio}
                placeholder="Tell us about yourself..."
                placeholderTextColor="#555"
                multiline
                numberOfLines={4}
              />
            </View>
          )}

          {/* Account Info (read-only) */}
          {!editing && (
            <>
              <SectionHeader title="My Info" />
              <View style={styles.card}>
                <SettingRow icon="person-outline" label="Name" value={profile.name} />
                <SettingRow icon="at-circle-outline" iconColor="#00BFFF" label="Username" value={profile.username} />
                <SettingRow icon="location-outline" iconColor="#FF6B6B" label="Location" value={profile.location} />
                <SettingRow icon="mail-outline" iconColor="#FFD700" label="Email" value={profile.email} />
                <SettingRow icon="link-outline" iconColor="#4CD964" label="Website" value={profile.website} />
                <SettingRow icon="star-outline" iconColor="#FF9500" label="Favorite Genre" value={profile.favoriteGenre} />
                <SettingRow icon="calendar-outline" iconColor="#8A2BE2" label="Member Since" value={profile.memberSince} />
              </View>
            </>
          )}

          {/* Preferences */}
          <SectionHeader title="Preferences" />
          <View style={styles.card}>
            <SettingRow
              icon="heart-outline" iconColor="#FF375F"
              label="Favorite Genre"
              value={profile.favoriteGenre}
              onPress={() =>
                Alert.alert('Pick Genre', '', GENRES.map(g => ({ text: g, onPress: () => updateProfile({ favoriteGenre: g }) })))
              }
            />
            <SettingRow
              icon="download-outline" iconColor="#32ADE6"
              label="Download Quality"
              value={profile.downloadQuality}
              onPress={() =>
                Alert.alert('Quality', '', QUALITY_OPTIONS.map(q => ({ text: q, onPress: () => updateProfile({ downloadQuality: q }) })))
              }
            />
            <SettingRow
              icon="language-outline" iconColor="#5AC8FA"
              label="Language"
              value={profile.language}
            />
          </View>

          {/* App Settings Toggles */}
          <SectionHeader title="App Settings" />
          <View style={styles.card}>
            <SettingRow
              icon="notifications-outline" iconColor="#FF9F0A"
              label="Notifications"
              rightElement={
                <Switch
                  value={profile.notifications}
                  onValueChange={(v) => updateProfile({ notifications: v })}
                  trackColor={{ false: '#333', true: '#8A2BE2' }}
                  thumbColor="#FFF"
                />
              }
            />
            <SettingRow
              icon="play-circle-outline" iconColor="#4CD964"
              label="Auto-Play Next"
              rightElement={
                <Switch
                  value={profile.autoPlay}
                  onValueChange={(v) => updateProfile({ autoPlay: v })}
                  trackColor={{ false: '#333', true: '#8A2BE2' }}
                  thumbColor="#FFF"
                />
              }
            />
            <SettingRow
              icon="moon-outline" iconColor="#BF5AF2"
              label="Dark Mode"
              rightElement={
                <Switch
                  value={profile.darkMode}
                  onValueChange={(v) => updateProfile({ darkMode: v })}
                  trackColor={{ false: '#333', true: '#8A2BE2' }}
                  thumbColor="#FFF"
                />
              }
            />
          </View>

          {/* Support & Legal */}
          <SectionHeader title="Support" />
          <View style={styles.card}>
            <SettingRow icon="help-circle-outline" iconColor="#34C759" label="Help Center" onPress={() => Alert.alert('Help', 'Coming soon!')} />
            <SettingRow icon="star-outline" iconColor="#FFD700" label="Rate the App" onPress={() => Alert.alert('Thanks!', 'Appreciate your support 🙏')} />
            <SettingRow icon="shield-checkmark-outline" iconColor="#5AC8FA" label="Privacy Policy" onPress={() => Alert.alert('Privacy', 'Your data stays private.')} />
            <SettingRow icon="document-text-outline" iconColor="#FF9500" label="Terms of Service" onPress={() => Alert.alert('Terms', 'Please read our terms.')} />
            <SettingRow icon="share-social-outline" iconColor="#00BFFF" label="Share App" onPress={() => Alert.alert('Share', 'Share with movie lovers!')} />
          </View>

          {/* Danger Zone */}
          <SectionHeader title="Account" />
          <View style={styles.card}>
            <TouchableOpacity style={styles.dangerRow} onPress={() => Alert.alert('Log Out', 'Are you sure?', [{ text: 'Cancel', style: 'cancel' }, { text: 'Log Out', style: 'destructive', onPress: () => {} }])}>
              <Ionicons name="log-out-outline" size={20} color="#FF3B30" />
              <Text style={styles.dangerText}>Log Out</Text>
            </TouchableOpacity>
          </View>

          <Text style={styles.versionText}>CineVerse v1.0.0 · Made with ❤️</Text>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0B0C10' },
  safeArea: { flex: 1 },
  header: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    paddingHorizontal: 20, paddingBottom: 10, paddingTop: 10,
  },
  backBtn: { padding: 8, borderRadius: 10, backgroundColor: 'rgba(255,255,255,0.08)' },
  headerTitle: { color: '#FFF', fontSize: 20, fontWeight: 'bold' },
  editBtn: { borderRadius: 20, overflow: 'hidden' },
  editBtnGradient: { paddingHorizontal: 20, paddingVertical: 8 },
  editBtnText: { color: '#FFF', fontSize: 14, fontWeight: 'bold' },
  content: { paddingBottom: 60 },
  profileHero: { alignItems: 'center', paddingTop: 20, paddingBottom: 10, paddingHorizontal: 20 },
  avatarWrapper: { position: 'relative', marginBottom: 14 },
  avatarPic: { width: 110, height: 110, borderRadius: 55, borderWidth: 3, borderColor: '#8A2BE2' },
  editIconBadge: { position: 'absolute', bottom: 4, right: 4, backgroundColor: '#00BFFF', width: 32, height: 32, borderRadius: 16, justifyContent: 'center', alignItems: 'center', borderWidth: 2, borderColor: '#0B0C10' },
  premiumBadge: { position: 'absolute', top: 0, right: 0, backgroundColor: '#1a1a1a', borderRadius: 12, padding: 3, borderWidth: 1.5, borderColor: '#FFD700' },
  profileName: { color: '#FFF', fontSize: 22, fontWeight: 'bold', marginBottom: 4 },
  profileUsername: { color: '#8A2BE2', fontSize: 14, marginBottom: 10, fontWeight: '600' },
  profileBio: { color: '#AAA', fontSize: 14, textAlign: 'center', lineHeight: 20, marginBottom: 20, paddingHorizontal: 20 },
  statsRow: { flexDirection: 'row', backgroundColor: 'rgba(255,255,255,0.06)', borderRadius: 20, paddingVertical: 16, paddingHorizontal: 20, marginBottom: 20, width: '100%', justifyContent: 'space-around', borderWidth: 1, borderColor: 'rgba(255,255,255,0.08)' },
  statItem: { alignItems: 'center' },
  statNumber: { color: '#FFF', fontSize: 20, fontWeight: 'bold' },
  statLabel: { color: '#888', fontSize: 12, marginTop: 2 },
  statDivider: { width: 1, backgroundColor: 'rgba(255,255,255,0.1)' },
  premiumBanner: { width: '100%', borderRadius: 16, overflow: 'hidden', marginBottom: 10 },
  premiumGradient: { flexDirection: 'row', alignItems: 'center', paddingVertical: 14, paddingHorizontal: 18, gap: 10 },
  premiumText: { flex: 1, color: '#FFF', fontSize: 13, fontWeight: '600' },
  sectionHeader: { color: '#888', fontSize: 12, fontWeight: '700', textTransform: 'uppercase', letterSpacing: 1.2, marginHorizontal: 20, marginTop: 25, marginBottom: 10 },
  card: { backgroundColor: 'rgba(255,255,255,0.05)', marginHorizontal: 20, borderRadius: 20, borderWidth: 1, borderColor: 'rgba(255,255,255,0.07)', overflow: 'hidden' },
  settingRow: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 14, borderBottomWidth: 1, borderBottomColor: 'rgba(255,255,255,0.05)' },
  settingIconWrapper: { width: 36, height: 36, borderRadius: 10, justifyContent: 'center', alignItems: 'center', marginRight: 14 },
  settingLabel: { flex: 1 },
  settingLabelText: { color: '#EEE', fontSize: 15, fontWeight: '500' },
  settingValueText: { color: '#666', fontSize: 12, marginTop: 2 },
  dangerRow: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 16, gap: 14 },
  dangerText: { color: '#FF3B30', fontSize: 15, fontWeight: '600' },
  editForm: { paddingHorizontal: 20, marginTop: 10 },
  fieldGroup: { marginBottom: 4 },
  label: { color: '#AAA', fontSize: 13, fontWeight: '500', marginBottom: 6, marginLeft: 4, marginTop: 10 },
  input: { backgroundColor: 'rgba(255,255,255,0.07)', borderRadius: 14, borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)', color: '#FFF', paddingHorizontal: 18, paddingVertical: 13, fontSize: 15, marginBottom: 4 },
  bioInput: { height: 100, textAlignVertical: 'top' },
  versionText: { color: '#444', fontSize: 12, textAlign: 'center', marginTop: 30, marginBottom: 10 },
});
