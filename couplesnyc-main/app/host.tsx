import React, { useState, useEffect } from 'react';
import { Text, View, StyleSheet, Pressable, SafeAreaView, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import * as Clipboard from 'expo-clipboard';
import WaveformAnimation from '../components/WaveformAnimation';

export default function HostScreen() {
  const router = useRouter();
  const [sessionCode, setSessionCode] = useState('');
  const [isWaiting, setIsWaiting] = useState(true);

  useEffect(() => {
    // Generate random session code
    const code = generateSessionCode();
    setSessionCode(code);
  }, []);

  const generateSessionCode = () => {
    const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let result = '';
    for (let i = 0; i < 6; i++) {
      result += characters.charAt(Math.floor(Math.random() * characters.length));
    }
    return result;
  };

  const handleCopyCode = async () => {
    await Clipboard.setStringAsync(sessionCode);
    Alert.alert('Copied!', 'Session code copied to clipboard');
  };

  const handleStopSession = () => {
    Alert.alert(
      'Stop Session',
      'Are you sure you want to stop the session?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Stop', 
          style: 'destructive',
          onPress: () => router.back()
        }
      ]
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        {/* Header with Back Button */}
        <View style={styles.header}>
          <Pressable 
            style={({ pressed }) => [
              styles.backButton,
              pressed && styles.backButtonPressed
            ]}
            onPress={() => router.back()}
          >
            <Ionicons name="chevron-back" size={28} color="#E5E7EB" />
          </Pressable>
          <Text style={styles.title}>HOST MODE</Text>
          <View style={styles.backButton} />
        </View>

        {/* Main Content */}
        <View style={styles.content}>
          {/* Session Code Card */}
          <View style={styles.codeCard}>
            <Text style={styles.codeText}>{sessionCode}</Text>
            <Pressable 
              style={({ pressed }) => [
                styles.copyButton,
                pressed && styles.copyButtonPressed
              ]}
              onPress={handleCopyCode}
            >
              <Ionicons name="copy-outline" size={24} color="#94A3B8" />
            </Pressable>
          </View>

          <Text style={styles.instructionText}>Share this code with your listener</Text>

          {/* Waveform Animation */}
          <View style={styles.waveformContainer}>
            <WaveformAnimation color="#64748B" />
          </View>

          {/* Status Indicator */}
          <View style={styles.statusContainer}>
            <View style={styles.statusDot} />
            <Text style={styles.statusText}>
              {isWaiting ? 'Waiting for client...' : 'Connected'}
            </Text>
          </View>
        </View>

        {/* Stop Button */}
        <View style={styles.bottomContainer}>
          <Pressable 
            style={({ pressed }) => [
              styles.stopButton,
              pressed && styles.stopButtonPressed
            ]}
            onPress={handleStopSession}
          >
            <Text style={styles.stopButtonText}>STOP SESSION</Text>
          </Pressable>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#0F172A',
  },
  container: {
    flex: 1,
    backgroundColor: '#0F172A',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  backButton: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backButtonPressed: {
    opacity: 0.5,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: '#E5E7EB',
    letterSpacing: 1.5,
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  codeCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1E293B',
    paddingVertical: 24,
    paddingHorizontal: 32,
    borderRadius: 16,
    gap: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  codeText: {
    fontSize: 36,
    fontWeight: '700',
    color: '#E5E7EB',
    letterSpacing: 8,
  },
  copyButton: {
    padding: 8,
  },
  copyButtonPressed: {
    opacity: 0.5,
  },
  instructionText: {
    fontSize: 14,
    color: '#94A3B8',
    marginTop: 16,
    textAlign: 'center',
  },
  waveformContainer: {
    marginVertical: 48,
  },
  statusContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1E293B',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 24,
    gap: 10,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#94A3B8',
  },
  statusText: {
    fontSize: 14,
    color: '#E5E7EB',
  },
  bottomContainer: {
    paddingHorizontal: 24,
    paddingBottom: 32,
  },
  stopButton: {
    backgroundColor: '#EF4444',
    paddingVertical: 18,
    paddingHorizontal: 32,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#EF4444',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 12,
    elevation: 8,
  },
  stopButtonPressed: {
    opacity: 0.7,
    transform: [{ scale: 0.98 }],
  },
  stopButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 1.2,
  },
});