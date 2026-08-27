import { Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function WelcomeScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.glowOne} />
      <View style={styles.glowTwo} />

      <View style={styles.content}>
        <View style={styles.logo}>
          <Text style={styles.logoHeart}>♥</Text>
        </View>

        <Text style={styles.title}>Rumah Galau</Text>

        <Text style={styles.tagline}>
          Cerita dulu. Cari jalan keluarnya bareng.
        </Text>

        <Text style={styles.description}>
          Tempat aman untuk cerita, dimengerti, dan menemukan langkah kecil
          untuk merasa lebih lega.
        </Text>

        <View style={styles.spacer} />

        <Pressable style={styles.primaryButton}>
          <Text style={styles.primaryButtonText}>Masuk</Text>
        </Pressable>

        <Pressable style={styles.secondaryButton}>
          <Text style={styles.secondaryButtonText}>Daftar</Text>
        </Pressable>

        <Text style={styles.footer}>
          Cerita kamu aman dan milikmu. ♥
        </Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FBF7F4',
  },

  content: {
    flex: 1,
    alignItems: 'center',
    paddingHorizontal: 28,
    paddingTop: 80,
    paddingBottom: 28,
  },

  glowOne: {
    position: 'absolute',
    width: 280,
    height: 280,
    borderRadius: 140,
    backgroundColor: '#E5D8FF',
    top: -90,
    right: -80,
    opacity: 0.65,
  },

  glowTwo: {
    position: 'absolute',
    width: 250,
    height: 250,
    borderRadius: 125,
    backgroundColor: '#FFD9E4',
    bottom: -80,
    left: -80,
    opacity: 0.55,
  },

  logo: {
    width: 108,
    height: 108,
    borderRadius: 34,
    backgroundColor: '#DCCBFF',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 28,
  },

  logoHeart: {
    fontSize: 48,
    color: '#F27FA5',
  },

  title: {
    fontSize: 42,
    fontWeight: '700',
    color: '#201447',
    marginBottom: 14,
  },

  tagline: {
    fontSize: 18,
    fontWeight: '600',
    color: '#604B8C',
    textAlign: 'center',
    marginBottom: 18,
  },

  description: {
    fontSize: 15,
    lineHeight: 23,
    color: '#766F80',
    textAlign: 'center',
    maxWidth: 330,
  },

  spacer: {
    flex: 1,
  },

  primaryButton: {
    width: '100%',
    height: 56,
    borderRadius: 18,
    backgroundColor: '#6F4BD8',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },

  primaryButtonText: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '700',
  },

  secondaryButton: {
    width: '100%',
    height: 56,
    borderRadius: 18,
    borderWidth: 1.5,
    borderColor: '#8063D7',
    alignItems: 'center',
    justifyContent: 'center',
  },

  secondaryButtonText: {
    color: '#6043B4',
    fontSize: 17,
    fontWeight: '700',
  },

  footer: {
    marginTop: 22,
    fontSize: 12,
    color: '#92899D',
  },
});