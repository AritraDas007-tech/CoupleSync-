import React from 'react';
import { Text, View, StyleSheet, Pressable, SafeAreaView, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import WaveformAnimation from '../components/WaveformAnimation';

export default function HomeScreen() {
  const router = useRouter();

  const handleStartHost = () => {
    router.push('/host');
  };

  const handleJoinSession = () => {
    console.log('Join Session pressed');
    // TODO: Navigate to join screen
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.container}>
          {/* Top Icon with Glow */}
          <View style={styles.iconContainer}>
            <View style={styles.iconGlow}>
              <View style={styles.iconCircle}>
                <Ionicons name="radio" size={48} color="#6366F1" />
              </View>
            </View>
          </View>

          {/* Title */}
          <View style={styles.header}>
            <Text style={styles.title}>
              <Text style={styles.titleWhite}>Audio</Text>
              <Text style={styles.titlePurple}>Share</Text>
            </Text>
            <Text style={styles.subtitle}>Live Audio Sharing via Wi-Fi</Text>
          </View>

          {/* Waveform Animation */}
          <View style={styles.waveformContainer}>
            <WaveformAnimation color="#22D3EE" />
          </View>

          {/* Action Buttons */}
          <View style={styles.buttonContainer}>
            <Pressable 
              style={({ pressed }) => [
                styles.primaryButton,
                pressed && styles.buttonPressed
              ]}
              onPress={handleStartHost}
            >
              <Text style={styles.primaryButtonText}>START AS HOST</Text>
            </Pressable>

            <Pressable 
              style={({ pressed }) => [
                styles.secondaryButton,
                pressed && styles.buttonPressed
              ]}
              onPress={handleJoinSession}
            >
              <Text style={styles.secondaryButtonText}>JOIN SESSION</Text>
            </Pressable>
          </View>

          {/* Info Cards */}
          <View style={styles.infoCardsContainer}>
            <View style={styles.infoCard}>
              <View style={styles.infoIconContainer}>
                <Ionicons name="wifi" size={28} color="#22D3EE" />
              </View>
              <View style={styles.infoTextContainer}>
                <Text style={styles.infoTitle}>No internet required</Text>
                <Text style={styles.infoDescription}>Works completely offline</Text>
              </View>
            </View>

            <View style={styles.infoCard}>
              <View style={styles.infoIconContainer}>
                <Ionicons name="flash" size={28} color="#22D3EE" />
              </View>
              <View style={styles.infoTextContainer}>
                <Text style={styles.infoTitle}>Low latency</Text>
                <Text style={styles.infoDescription}>Real-time audio streaming</Text>
              </View>
            </View>

            <View style={styles.infoCard}>
              <View style={styles.infoIconContainer}>
                <MaterialCommunityIcons name="shield-lock" size={28} color="#22D3EE" />
              </View>
              <View style={styles.infoTextContainer}>
                <Text style={styles.infoTitle}>Private & secure</Text>
                <Text style={styles.infoDescription}>End-to-end encryption</Text>
              </View>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#0F172A',
  },
  scrollContent: {
    flexGrow: 1,
  },
  container: {
    flex: 1,
    backgroundColor: '#0F172A',
    paddingHorizontal: 24,
    paddingVertical: 32,
  },
  iconContainer: {
    alignItems: 'center',
    marginTop: 40,
    marginBottom: 24,
  },
  iconGlow: {
    shadowColor: '#6366F1',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.6,
    shadowRadius: 40,
    elevation: 8,
  },
  iconCircle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#1E293B',
    alignItems: 'center',
    justifyContent: 'center',
  },
  header: {
    alignItems: 'center',
    marginBottom: 32,
  },
  title: {
    fontSize: 48,
    fontWeight: 'bold',
    marginBottom: 8,
    letterSpacing: 0.5,
  },
  titleWhite: {
    color: '#E5E7EB',
  },
  titlePurple: {
    color: '#6366F1',
  },
  subtitle: {
    fontSize: 16,
    color: '#94A3B8',
    textAlign: 'center',
    lineHeight: 24,
  },
  waveformContainer: {
    alignItems: 'center',
    marginVertical: 32,
  },
  buttonContainer: {
    gap: 16,
    marginBottom: 32,
  },
  primaryButton: {
    backgroundColor: '#6366F1',
    paddingVertical: 18,
    paddingHorizontal: 32,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#6366F1',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 12,
    elevation: 8,
  },
  secondaryButton: {
    backgroundColor: 'transparent',
    paddingVertical: 18,
    paddingHorizontal: 32,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#22D3EE',
  },
  buttonPressed: {
    opacity: 0.7,
    transform: [{ scale: 0.98 }],
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 1.2,
  },
  secondaryButtonText: {
    color: '#22D3EE',
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 1.2,
  },
  infoCardsContainer: {
    backgroundColor: '#1E293B',
    borderRadius: 16,
    padding: 20,
    gap: 20,
  },
  infoCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  infoIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#0F172A',
    alignItems: 'center',
    justifyContent: 'center',
  },
  infoTextContainer: {
    flex: 1,
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#E5E7EB',
    marginBottom: 4,
  },
  infoDescription: {
    fontSize: 13,
    color: '#94A3B8',
    lineHeight: 18,
  },
});