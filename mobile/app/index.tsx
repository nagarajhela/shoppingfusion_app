import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image } from 'react-native';
import { BlurView } from 'expo-blur';
import Animated, { FadeInDown, FadeInUp, SlideInRight } from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';

export default function MobileHome() {
  return (
    <View style={styles.container}>
      {/* Background with Dark Luxury UI */}
      <View style={styles.absoluteFill}>
        <View style={styles.gradientGlowTop} />
        <View style={styles.gradientGlowBottom} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        
        {/* Header / Navbar */}
        <Animated.View entering={FadeInDown.delay(100).duration(800)} style={styles.header}>
          <View>
            <Text style={styles.greeting}>Good Morning,</Text>
            <Text style={styles.name}>Alex ✨</Text>
          </View>
          <TouchableOpacity style={styles.profileBtn}>
            <Image source={{ uri: 'https://api.dicebear.com/7.x/avataaars/png?seed=Alex' }} style={styles.profileImg} />
          </TouchableOpacity>
        </Animated.View>

        {/* AI Smart Search */}
        <Animated.View entering={FadeInDown.delay(200).duration(800)} style={styles.searchContainer}>
          <BlurView intensity={20} tint="dark" style={styles.searchBlur}>
            <Ionicons name="sparkles" size={20} color="#00D9FF" />
            <Text style={styles.searchText}>Ask AI for products or food...</Text>
          </BlurView>
        </Animated.View>

        {/* Unified Cart Banner */}
        <Animated.View entering={SlideInRight.delay(300).springify()} style={styles.unifiedBanner}>
          <BlurView intensity={40} tint="dark" style={styles.bannerBlur}>
            <View style={styles.bannerBadge}>
              <Text style={styles.bannerBadgeText}>UNIFIED CART</Text>
            </View>
            <Text style={styles.bannerTitle}>Order Everything.{"\n"}One Delivery.</Text>
            <Text style={styles.bannerSub}>Groceries, electronics, and dinner — arriving together.</Text>
          </BlurView>
        </Animated.View>

        {/* Categories (Horizontal Scroll) */}
        <Animated.View entering={FadeInUp.delay(400).duration(800)} style={styles.categoriesSection}>
          <Text style={styles.sectionTitle}>Explore</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.catScroll}>
            {[
              { id: 1, name: 'Food', icon: 'pizza' },
              { id: 2, name: 'Grocery', icon: 'basket' },
              { id: 3, name: 'Tech', icon: 'laptop' },
              { id: 4, name: 'Fashion', icon: 'shirt' },
            ].map((cat, i) => (
              <TouchableOpacity key={cat.id} style={styles.catItem}>
                <BlurView intensity={30} tint="dark" style={styles.catBlur}>
                  <Ionicons name={cat.icon as any} size={24} color="#A855F7" />
                </BlurView>
                <Text style={styles.catText}>{cat.name}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </Animated.View>

        {/* AI Recommended Product Card */}
        <Animated.View entering={FadeInUp.delay(500).duration(800)} style={styles.aiCardSection}>
          <Text style={styles.sectionTitle}>AI Top Pick For You</Text>
          <TouchableOpacity style={styles.aiCard}>
            <BlurView intensity={30} tint="dark" style={styles.aiCardBlur}>
              <View style={styles.aiBadge}>
                <Ionicons name="flash" size={12} color="#000" />
                <Text style={styles.aiBadgeText}>98% MATCH</Text>
              </View>
              <View style={styles.aiImagePlaceholder}>
                <Text style={{ fontSize: 50 }}>🎧</Text>
              </View>
              <View style={styles.aiCardInfo}>
                <Text style={styles.aiCardTitle}>Sony WH-1000XM5</Text>
                <Text style={styles.aiCardPrice}>$348.00</Text>
              </View>
            </BlurView>
          </TouchableOpacity>
        </Animated.View>

        <View style={{ height: 100 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#050816' },
  absoluteFill: { ...StyleSheet.absoluteFillObject },
  gradientGlowTop: { position: 'absolute', top: -100, left: -50, width: 300, height: 300, borderRadius: 150, backgroundColor: 'rgba(124, 58, 237, 0.15)', transform: [{ scale: 2 }] },
  gradientGlowBottom: { position: 'absolute', bottom: -100, right: -50, width: 300, height: 300, borderRadius: 150, backgroundColor: 'rgba(0, 217, 255, 0.1)', transform: [{ scale: 2 }] },
  scrollContent: { padding: 24, paddingTop: 60 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 30 },
  greeting: { color: 'rgba(255,255,255,0.6)', fontSize: 14, fontFamily: 'System' },
  name: { color: '#fff', fontSize: 24, fontWeight: 'bold' },
  profileBtn: { width: 44, height: 44, borderRadius: 22, overflow: 'hidden', borderWidth: 1, borderColor: 'rgba(255,255,255,0.2)' },
  profileImg: { width: '100%', height: '100%', backgroundColor: '#222' },
  searchContainer: { marginBottom: 30, borderRadius: 20, overflow: 'hidden' },
  searchBlur: { flexDirection: 'row', alignItems: 'center', padding: 16, backgroundColor: 'rgba(255,255,255,0.05)', borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)' },
  searchText: { color: 'rgba(255,255,255,0.5)', marginLeft: 12, fontSize: 15 },
  unifiedBanner: { borderRadius: 24, overflow: 'hidden', marginBottom: 30, borderWidth: 1, borderColor: 'rgba(124, 58, 237, 0.3)' },
  bannerBlur: { padding: 24, backgroundColor: 'rgba(124, 58, 237, 0.1)' },
  bannerBadge: { backgroundColor: '#A855F7', alignSelf: 'flex-start', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8, marginBottom: 12 },
  bannerBadgeText: { color: '#fff', fontSize: 10, fontWeight: 'bold' },
  bannerTitle: { color: '#fff', fontSize: 28, fontWeight: '900', marginBottom: 8 },
  bannerSub: { color: 'rgba(255,255,255,0.7)', fontSize: 14, lineHeight: 20 },
  categoriesSection: { marginBottom: 30 },
  sectionTitle: { color: '#fff', fontSize: 18, fontWeight: 'bold', marginBottom: 16 },
  catScroll: { gap: 16 },
  catItem: { alignItems: 'center', width: 70 },
  catBlur: { width: 64, height: 64, borderRadius: 20, alignItems: 'center', justifyContent: 'center', backgroundColor: 'rgba(255,255,255,0.05)', borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)', marginBottom: 8 },
  catText: { color: 'rgba(255,255,255,0.6)', fontSize: 12, fontWeight: '500' },
  aiCardSection: { marginBottom: 20 },
  aiCard: { borderRadius: 24, overflow: 'hidden', borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)' },
  aiCardBlur: { backgroundColor: 'rgba(255,255,255,0.05)' },
  aiBadge: { position: 'absolute', top: 16, left: 16, backgroundColor: '#00D9FF', flexDirection: 'row', alignItems: 'center', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 8, zIndex: 10 },
  aiBadgeText: { color: '#000', fontSize: 10, fontWeight: 'bold', marginLeft: 4 },
  aiImagePlaceholder: { height: 200, alignItems: 'center', justifyContent: 'center', backgroundColor: 'rgba(255,255,255,0.02)' },
  aiCardInfo: { padding: 20, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', borderTopWidth: 1, borderTopColor: 'rgba(255,255,255,0.05)' },
  aiCardTitle: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
  aiCardPrice: { color: '#A855F7', fontSize: 18, fontWeight: '900' },
});
